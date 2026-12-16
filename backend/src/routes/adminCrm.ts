import { Router } from 'express';
import { adminCrmController } from '../controllers/adminCrmController';
import { requireAdminAuth, requirePermission } from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

router.get('/dashboard', requirePermission('dashboard', 'read'), adminCrmController.getDashboard);

router.get('/demos', requirePermission('crm', 'read'), adminCrmController.listDemos);
router.put('/demos/:id', requirePermission('crm', 'write'), adminCrmController.updateDemo);

router.get('/enquiries', requirePermission('crm', 'read'), adminCrmController.listEnquiries);

router.get('/leads', requirePermission('crm', 'read'), adminCrmController.listLeads);
router.post('/leads', requirePermission('crm', 'write'), adminCrmController.createLead);
router.put('/leads/:id', requirePermission('crm', 'write'), adminCrmController.updateLead);
router.post('/leads/:id/notes', requirePermission('crm', 'write'), adminCrmController.addLeadNote);
router.delete('/leads/:id', requirePermission('crm', 'write'), adminCrmController.archiveLead);
router.get('/leads/export', requirePermission('crm', 'read'), adminCrmController.exportLeads);

router.get('/careers', requirePermission('careers', 'read'), adminCrmController.listCareers);
router.post('/careers', requirePermission('careers', 'write'), adminCrmController.createCareer);
router.put('/careers/:id', requirePermission('careers', 'write'), adminCrmController.updateCareer);
router.delete('/careers/:id', requirePermission('careers', 'write'), adminCrmController.deleteCareer);

router.get('/applications', requirePermission('careers', 'read'), adminCrmController.listApplications);
router.put('/applications/:id', requirePermission('careers', 'write'), adminCrmController.updateApplication);
router.get('/applications/:id/resume', requirePermission('careers', 'read'), adminCrmController.downloadApplicationResume);

export default router;
