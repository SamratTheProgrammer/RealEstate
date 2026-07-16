import express from 'express';
import {
  registerClient, loginClient,
  registerAgent, loginAgent,
  loginAdmin, googleAuth
} from '../controllers/authController';

const router = express.Router();

// Client Auth
router.post('/client/register', registerClient as any);
router.post('/client/login', loginClient as any);

// Agent Auth
router.post('/agent/register', registerAgent as any);
router.post('/agent/login', loginAgent as any);

// Admin Auth
router.post('/admin/login', loginAdmin as any);

// Google Auth
router.post('/google', googleAuth as any);

export default router;
