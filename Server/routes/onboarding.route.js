import express from 'express';

import { requireAuth } from '../middleware/auth.middleware.js';

import {
  getOnboarding,
  saveStepOne,
  saveStepTwo,
  completeOnboarding,
} from '../controllers/onboarding.controller.js';

const router = express.Router();

router.use(requireAuth);

router.get('/', getOnboarding);

router.patch('/step-1', saveStepOne);

router.patch('/step-2', saveStepTwo);

router.post('/complete', completeOnboarding);

export default router;
