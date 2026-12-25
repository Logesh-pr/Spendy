import express from 'express';
import userRoutes from './user.route.js';
import onboardingRoutes from './onboarding.route.js';

//controllers
import {
  createUser,
  getAllUsers,
  getUserById,
} from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/create-user', createUser);
router.get('/get-all-users', getAllUsers);
router.get('/get-user-by-id', getUserById);

router.use('/auth', userRoutes);
router.use('/onboarding', onboardingRoutes);

export default router;
