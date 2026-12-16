import { Router } from 'express';
import { adminSystemController } from '../controllers/adminSystemController';
import { requireAdminAuth, requirePermission } from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

router.get('/seo', requirePermission('seo', 'read'), adminSystemController.listSeo);
router.post('/seo', requirePermission('seo', 'write'), adminSystemController.upsertSeo);
router.delete('/seo/:id', requirePermission('seo', 'write'), adminSystemController.deleteSeo);

router.get('/analytics', requirePermission('analytics', 'read'), adminSystemController.getAnalytics);

router.get('/email-templates', requirePermission('settings', 'read'), adminSystemController.listEmailTemplates);
router.post('/email-templates', requirePermission('settings', 'write'), adminSystemController.upsertEmailTemplate);

router.get('/roles', requirePermission('users', 'read'), adminSystemController.listRoles);
router.put('/roles/:id', requirePermission('users', 'write'), adminSystemController.updateRole);

router.get('/users', requirePermission('users', 'read'), adminSystemController.listUsers);
router.post('/users', requirePermission('users', 'write'), adminSystemController.createUser);
router.put('/users/:id', requirePermission('users', 'write'), adminSystemController.updateUser);

router.get('/audit-logs', requirePermission('dashboard', 'read'), adminSystemController.listAuditLogs);

router.get('/settings', requirePermission('settings', 'read'), adminSystemController.getSettings);
router.put('/settings', requirePermission('settings', 'write'), adminSystemController.updateSettings);

export default router;
