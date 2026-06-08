import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';
import { submitRegistration } from '../controllers/registrationController.js';

const router = express.Router();

router.post('/', verifyToken, validateRequest('registrationForm'), submitRegistration);

export default router;
