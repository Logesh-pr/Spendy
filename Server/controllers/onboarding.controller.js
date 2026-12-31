import prisma from '../config/prisma.js';

import {
  stepOneSchema,
  stepTwoSchema,
} from '../validations/onboarding.validation.js';

const findUser = async (clerkUserId) => {
  return prisma.user.findUnique({
    where: {
      clerkUserId,
    },
    select: {
      id: true,
      onboardingStatus: true,
      onboardingStep: true,
    },
  });
};

export const getOnboarding = async (req, res, next) => {
  try {
    const user = await findUser(req.authUserId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User profile not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: {
        userId: user.id,
      },
    });

    res.status(200).json({
      success: true,
      data: {
        onboardingStatus: user.onboardingStatus,
        onboardingStep: user.onboardingStep,
        financialProfile: profile,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const saveStepOne = async (req, res, next) => {
  try {
    const validation = stepOneSchema.safeParse(req.body);

    if (!validation.success) {
      return res
        .status(422)
        .json({ status: false, errors: validation.error.flatten() });
    }

    const user = await findUser(req.authUserId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'user not found' });
    }

    if (user.onboardingStatus === 'COMPLETED') {
      return res.status(409).json({ code: 'ONBOARDING_ALREADY_COMPLETED' });
    }

    const { monthlyTakeHomeSalary, usualSalaryDay } = validation.data;

    const profile = await prisma.$transaction(async (tx) => {
      const savedProfile = await tx.financialProfile.upsert({
        where: {
          userId: user.id,
        },

        create: {
          userId: user.id,
          monthlyTakeHomeSalary,
          usualSalaryDay,
        },

        update: {
          monthlyTakeHomeSalary,
          usualSalaryDay,
        },
      });

      await tx.user.update({
        where: {
          id: user.id,
        },
        data: {
          onboardingStatus: 'IN_PROGRESS',
          onboardingStep: Math.max(user.onboardingStep, 2),
        },
      });

      return savedProfile;
    });

    res.json({
      success: true,
      message: 'Salary details saved',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const saveStepTwo = async (req, res, next) => {
  try {
    const validation = stepTwoSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(422).json({
        success: false,
        errors: validation.error.flatten(),
      });
    }

    const user = await findUser(req.authUserId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    if (user.onboardingStatus === 'COMPLETED') {
      return res.status(409).json({
        code: 'ONBOARDING_ALREADY_COMPLETED',
      });
    }
    const existingProfile = await prisma.financialProfile.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (
      !existingProfile ||
      existingProfile.monthlyTakeHomeSalary === null ||
      existingProfile.usualSalaryDay === null
    ) {
      return res.status(409).json({
        success: false,
        code: 'PREVIOUS_STEP_INCOMPLETE',
        message: 'Please complete salary details first',
      });
    }
    const {
      hasReceivedLatestSalary,
      lastSalaryCreditDate,
      currentAvailableBalance,
    } = validation.data;
    console.log(validation.data);
    const profile = await prisma.$transaction(async (tx) => {
      const savedProfile = await tx.financialProfile.update({
        where: {
          userId: user.id,
        },

        data: {
          hasReceivedLatestSalary,

          lastSalaryCreditDate: hasReceivedLatestSalary
            ? new Date(lastSalaryCreditDate)
            : null,

          currentAvailableBalance: currentAvailableBalance ?? null,
        },
      });

      await tx.user.update({
        where: {
          id: user.id,
        },
        data: {
          onboardingStep: Math.max(user.onboardingStep, 3),
        },
      });

      return savedProfile;
    });

    res.json({
      success: true,
      message: 'Financial details saved',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const completeOnboarding = async (req, res, next) => {
  try {
    const user = await findUser(req.authUserId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    if (user.onboardingStatus === 'COMPLETED') {
      return res.json({
        success: true,
        message: 'Onboarding already completed',
      });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (
      !profile ||
      profile.monthlyTakeHomeSalary === null ||
      profile.usualSalaryDay === null ||
      profile.hasReceivedLatestSalary === null ||
      (profile.hasReceivedLatestSalary && !profile.lastSalaryCreditDate)
    ) {
      return res.status(422).json({
        success: false,
        code: 'ONBOARDING_INCOMPLETE',
        message: 'Please complete all required questions',
      });
    }

    await prisma.user.update({
      where: {
        id: user.id,
      },

      data: {
        onboardingStatus: 'COMPLETED',
        onboardingStep: 3,
        onboardingCompletedAt: new Date(),
      },
    });

    res.json({
      success: true,
      message: 'Financial onboarding completed',
    });
  } catch (error) {
    next(error);
  }
};
