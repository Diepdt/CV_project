import { Router } from 'express';
import AuthController from './auth.controller';
import protect from '../../common/middlewares/auth.middleware';
import validate from '../../common/middlewares/validate.middleware';
import { registerSchema, loginSchema } from './auth.validation';

const router = Router();

// Public auth endpoints
router.post('/register', validate(registerSchema), AuthController.register);
router.post('/login', validate(loginSchema), AuthController.login);
router.post('/refresh', AuthController.refresh);

// Protected auth endpoints (Requires active Access Token)
router.post('/logout', protect, AuthController.logout);

export default router;
