import { getAuth } from '@clerk/express';

export const requireAuth = async (req, res, next) => {
  try {
    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        success: false,
        message: 'Please login to continue',
      });
    }

    req.authUserId = userId;

    next();
  } catch (error) {
    next(error);
  }
};
