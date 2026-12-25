import { syncUser } from '../utils/user.js';

export const getMe = async (req, res, next) => {
  try {
    const user = await syncUser(req.authUserId);

    res.status(200).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        OnboardingStatus: user.onboardingStatus,
        onboardingStep: user.onboardingStep,
        financialProfile: user.financialProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};
