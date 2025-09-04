import { Router } from 'express';
import { signup, login, getProfile, getOrders, requestPasswordReset, resetPassword, verifyEmail, resendVerificationCode  } from '../controllers/userControllers';
import { authMiddleware } from '../../middlewares/authenticate';


const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/verify', verifyEmail);
router.post('/resend-verification-code', resendVerificationCode);
router.get('/profile', authMiddleware, getProfile);
router.get('/orders', authMiddleware, getOrders);
router.post('/request-password-reset', requestPasswordReset);
router.post('/reset-password', resetPassword);

export default router;