import { Router } from 'express';
import { authController } from '../controllers/authController';
import { requireAdminAuth } from '../middleware/auth';

const router = Router();

router.get('/setup-status', authController.getSetupStatus);
router.post('/setup', authController.setup);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.get('/me', requireAdminAuth, authController.me);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.post('/2fa/setup', requireAdminAuth, authController.setup2FA);
router.post('/2fa/enable', requireAdminAuth, authController.enable2FA);
router.post('/2fa/disable', requireAdminAuth, authController.disable2FA);
router.get('/sessions', requireAdminAuth, authController.listSessions);
router.delete('/sessions/:id', requireAdminAuth, authController.revokeSession);

export default router;
