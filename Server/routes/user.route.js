import express from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { getMe } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/me', requireAuth, getMe);

export default router;
