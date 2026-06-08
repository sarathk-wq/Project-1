import express from 'express';
import { login, register, logout } from '../controllers/authController.js';
import { validateRequest } from '../middleware/validationMiddleware.js';

const router = express.Router();

// POST /api/auth/login
router.post('/login', validateRequest('login'), login);

// POST /api/auth/register
router.post('/register', validateRequest('register'), register);

// POST /api/auth/logout
router.post('/logout', logout);

export default router;
