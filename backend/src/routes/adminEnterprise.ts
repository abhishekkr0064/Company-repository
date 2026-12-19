import { Router } from 'express';
import { enterpriseController } from '../controllers/enterpriseController';
import { requireAdminAuth, requirePermission } from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

// Hero Slider
router.get('/hero-slides', requirePermission('sliders', 'read'), enterpriseController.listAdminHeroSlides);
router.post('/hero-slides/reorder', requirePermission('sliders', 'reorder'), enterpriseController.reorderHeroSlides);
router.post('/hero-slides', requirePermission('sliders', 'write'), enterpriseController.createHeroSlide);
router.post('/hero-slides/:id/duplicate', requirePermission('sliders', 'write'), enterpriseController.duplicateHeroSlide);
router.put('/hero-slides/:id', requirePermission('sliders', 'write'), enterpriseController.updateHeroSlide);
router.patch('/hero-slides/:id', requirePermission('sliders', 'write'), enterpriseController.updateHeroSlide);
router.delete('/hero-slides/:id', requirePermission('sliders', 'delete'), enterpriseController.deleteHeroSlide);

// Customers
router.get('/customers', requirePermission('customers', 'read'), enterpriseController.listAdminCustomers);
router.post('/customers/reorder', requirePermission('customers', 'reorder'), enterpriseController.reorderCustomers);
router.post('/customers', requirePermission('customers', 'write'), enterpriseController.createCustomer);
router.put('/customers/:id', requirePermission('customers', 'write'), enterpriseController.updateCustomer);
router.patch('/customers/:id', requirePermission('customers', 'write'), enterpriseController.updateCustomer);
router.delete('/customers/:id', requirePermission('customers', 'delete'), enterpriseController.deleteCustomer);

// Services
router.get('/services', requirePermission('services', 'read'), enterpriseController.listAdminServices);
router.post('/services/reorder', requirePermission('services', 'reorder'), enterpriseController.reorderServices);
router.post('/services', requirePermission('services', 'write'), enterpriseController.createService);
router.put('/services/:id', requirePermission('services', 'write'), enterpriseController.updateService);
router.patch('/services/:id', requirePermission('services', 'write'), enterpriseController.updateService);
router.delete('/services/:id', requirePermission('services', 'delete'), enterpriseController.deleteService);

// Industries
router.get('/industries', requirePermission('industries', 'read'), enterpriseController.listAdminIndustries);
router.post('/industries/reorder', requirePermission('industries', 'reorder'), enterpriseController.reorderIndustries);
router.post('/industries', requirePermission('industries', 'write'), enterpriseController.createIndustry);
router.put('/industries/:id', requirePermission('industries', 'write'), enterpriseController.updateIndustry);
router.patch('/industries/:id', requirePermission('industries', 'write'), enterpriseController.updateIndustry);
router.delete('/industries/:id', requirePermission('industries', 'delete'), enterpriseController.deleteIndustry);

// Reviews & Moderation
router.get('/reviews', requirePermission('reviews', 'read'), enterpriseController.listAdminReviews);
router.post('/reviews', requirePermission('reviews', 'write'), enterpriseController.createAdminReview);
router.post('/reviews/:id/approve', requirePermission('reviews', 'approve'), enterpriseController.approveReview);
router.post('/reviews/:id/reject', requirePermission('reviews', 'approve'), enterpriseController.rejectReview);
router.put('/reviews/:id', requirePermission('reviews', 'write'), enterpriseController.updateAdminReview);
router.patch('/reviews/:id', requirePermission('reviews', 'write'), enterpriseController.updateAdminReview);
router.delete('/reviews/:id', requirePermission('reviews', 'delete'), enterpriseController.deleteAdminReview);

// Partner Categories
router.get('/partner-categories', requirePermission('partners', 'read'), enterpriseController.listAdminPartnerCategories);
router.post('/partner-categories', requirePermission('partners', 'write'), enterpriseController.createPartnerCategory);
router.put('/partner-categories/:id', requirePermission('partners', 'write'), enterpriseController.updatePartnerCategory);
router.delete('/partner-categories/:id', requirePermission('partners', 'delete'), enterpriseController.deletePartnerCategory);

// Partners
router.get('/partners', requirePermission('partners', 'read'), enterpriseController.listAdminPartners);
router.post('/partners/reorder', requirePermission('partners', 'reorder'), enterpriseController.reorderPartners);
router.post('/partners', requirePermission('partners', 'write'), enterpriseController.createPartner);
router.put('/partners/:id', requirePermission('partners', 'write'), enterpriseController.updatePartner);
router.patch('/partners/:id', requirePermission('partners', 'write'), enterpriseController.updatePartner);
router.delete('/partners/:id', requirePermission('partners', 'delete'), enterpriseController.deletePartner);

// Partnership Enquiries
router.get('/partnership-enquiries', requirePermission('partners', 'read'), enterpriseController.listAdminPartnershipEnquiries);
router.put('/partnership-enquiries/:id', requirePermission('partners', 'write'), enterpriseController.updatePartnershipEnquiry);
router.patch('/partnership-enquiries/:id', requirePermission('partners', 'write'), enterpriseController.updatePartnershipEnquiry);
router.delete('/partnership-enquiries/:id', requirePermission('partners', 'delete'), enterpriseController.deletePartnershipEnquiry);

// Why Choose Us
router.get('/why-choose-us', requirePermission('homepage', 'read'), enterpriseController.listAdminWhyChoose);
router.post('/why-choose-us/reorder', requirePermission('homepage', 'reorder'), enterpriseController.reorderWhyChoose);
router.post('/why-choose-us', requirePermission('homepage', 'write'), enterpriseController.createWhyChoose);
router.put('/why-choose-us/:id', requirePermission('homepage', 'write'), enterpriseController.updateWhyChoose);
router.patch('/why-choose-us/:id', requirePermission('homepage', 'write'), enterpriseController.updateWhyChoose);
router.delete('/why-choose-us/:id', requirePermission('homepage', 'delete'), enterpriseController.deleteWhyChoose);

// Implementation Process
router.get('/implementation-process', requirePermission('services', 'read'), enterpriseController.listAdminImplementationSteps);
router.post('/implementation-process/reorder', requirePermission('services', 'reorder'), enterpriseController.reorderImplementationSteps);
router.post('/implementation-process', requirePermission('services', 'write'), enterpriseController.createImplementationStep);
router.put('/implementation-process/:id', requirePermission('services', 'write'), enterpriseController.updateImplementationStep);
router.patch('/implementation-process/:id', requirePermission('services', 'write'), enterpriseController.updateImplementationStep);
router.delete('/implementation-process/:id', requirePermission('services', 'delete'), enterpriseController.deleteImplementationStep);

// Product Media
router.get('/product-media', requirePermission('products', 'read'), enterpriseController.listAdminProductMedia);
router.post('/product-media/reorder', requirePermission('products', 'reorder'), enterpriseController.reorderProductMedia);
router.post('/product-media', requirePermission('products', 'write'), enterpriseController.createProductMedia);
router.put('/product-media/:id', requirePermission('products', 'write'), enterpriseController.updateProductMedia);
router.patch('/product-media/:id', requirePermission('products', 'write'), enterpriseController.updateProductMedia);
router.delete('/product-media/:id', requirePermission('products', 'delete'), enterpriseController.deleteProductMedia);

// Statistics updates & reorder (GET/POST/DELETE already in adminCms)
router.post('/statistics/reorder', requirePermission('statistics', 'reorder'), enterpriseController.reorderStatistics);
router.put('/statistics/:id', requirePermission('statistics', 'write'), enterpriseController.updateStatistic);
router.patch('/statistics/:id', requirePermission('statistics', 'write'), enterpriseController.updateStatistic);

// Homepage Publish & Restore
router.post('/homepage/publish', requirePermission('homepage', 'publish'), enterpriseController.publishHomepage);
router.post('/homepage/restore', requirePermission('homepage', 'write'), enterpriseController.restoreHomepageRevision);

// Animation Settings
router.get('/animation-settings', requirePermission('animations', 'read'), enterpriseController.getAdminAnimationSettings);
router.put('/animation-settings', requirePermission('animations', 'write'), enterpriseController.updateAnimationSettings);
router.patch('/animation-settings', requirePermission('animations', 'write'), enterpriseController.updateAnimationSettings);

// Newsletter Subscribers
router.get('/newsletter/export', requirePermission('settings', 'export'), enterpriseController.exportNewsletterCsv);
router.get('/newsletter', requirePermission('settings', 'read'), enterpriseController.listNewsletterSubscribers);
router.delete('/newsletter/:id', requirePermission('settings', 'delete'), enterpriseController.deleteNewsletterSubscriber);

// Redirects
router.get('/redirects', requirePermission('settings', 'read'), enterpriseController.listAdminRedirects);
router.post('/redirects', requirePermission('settings', 'write'), enterpriseController.createRedirect);
router.put('/redirects/:id', requirePermission('settings', 'write'), enterpriseController.updateRedirect);
router.patch('/redirects/:id', requirePermission('settings', 'write'), enterpriseController.updateRedirect);
router.delete('/redirects/:id', requirePermission('settings', 'delete'), enterpriseController.deleteRedirect);

export default router;
