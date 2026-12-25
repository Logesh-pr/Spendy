import prisma from '../config/prisma.js';

export const requireOnboardingComplete = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        clerkUserId: req.authUserId,
      },

      select: {
        id: true,
        onboardingStatus: true,
        onboardingStep: true,
      },
    });

    if (!user) {
      return res.status(409).json({
        success: false,
        code: 'PROFILE_NOT_INITIALIZED',
        message: 'User profile is not initialized',
      });
    }

    if (user.onboardingStatus !== 'COMPLETED') {
      return res.status(403).json({
        success: false,
        code: 'ONBOARDING_REQUIRED',
        message: 'Complete financial onboarding first',
        onboardingStep: user.onboardingStep,
      });
    }

    req.localUser = user;

    next();
  } catch (error) {
    next(error);
  }
};
