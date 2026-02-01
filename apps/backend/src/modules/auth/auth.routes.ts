import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { validate } from '../../shared/middleware/validation.middleware.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { loginLimiter, registerLimiter, refreshTokenLimiter } from '../../shared/middleware/rate-limit.middleware.js';
import { LoginSchema, RegisterSchema } from './auth.types.js';

const router = Router();
const authController = new AuthController();

router.post('/login', loginLimiter, validate(LoginSchema), authController.login);
router.post('/register', registerLimiter, validate(RegisterSchema), authController.register);
router.post('/refresh', refreshTokenLimiter, authController.refresh);
router.post('/logout', authenticate, authController.logout);

export default router;
