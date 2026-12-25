import { getAuth } from '@clerk/express';

export const requireAuth = async (req, res, next) => {
  const { isAuthenticated, userId } = getAuth(req);

  if (!isAuthenticated || !userId) {
    res
      .status(401)
      .json({ success: false, message: 'Please login to continue' });
  }

  req.authUserId = userId;

  next();
};
