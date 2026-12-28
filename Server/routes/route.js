import express from 'express';
import userRoutes from './user.route.js';
import onboardingRoutes from './onboarding.route.js';

const router = express.Router();

router.use('/auth', userRoutes);
router.use('/onboarding', onboardingRoutes);

export default router;
