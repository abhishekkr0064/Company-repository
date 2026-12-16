import { Router } from 'express';
import { adminCmsController } from '../controllers/adminCmsController';
import { requireAdminAuth, requirePermission } from '../middleware/auth';
import { mediaUpload } from '../middleware/upload';

const router = Router();
router.use(requireAdminAuth);

router.get('/pages', requirePermission('pages', 'read'), adminCmsController.listPages);
router.post('/pages', requirePermission('pages', 'write'), adminCmsController.createPage);
router.put('/pages/:id', requirePermission('pages', 'write'), adminCmsController.updatePage);
router.post('/pages/:id/duplicate', requirePermission('pages', 'write'), adminCmsController.duplicatePage);
router.delete('/pages/:id', requirePermission('pages', 'write'), adminCmsController.deletePage);

router.get('/homepage', requirePermission('pages', 'read'), adminCmsController.getHomepage);
router.put('/homepage', requirePermission('pages', 'write'), adminCmsController.updateHomepage);

router.get('/products', requirePermission('products', 'read'), adminCmsController.listProducts);
router.post('/products', requirePermission('products', 'write'), adminCmsController.createProduct);
router.put('/products/:id', requirePermission('products', 'write'), adminCmsController.updateProduct);
router.delete('/products/:id', requirePermission('products', 'write'), adminCmsController.archiveProduct);

router.get('/product-features', requirePermission('products', 'read'), adminCmsController.listProductFeatures);
router.post('/product-features', requirePermission('products', 'write'), adminCmsController.createProductFeature);
router.put('/product-features/:id', requirePermission('products', 'write'), adminCmsController.updateProductFeature);
router.delete('/product-features/:id', requirePermission('products', 'write'), adminCmsController.deleteProductFeature);

router.get('/pricing', requirePermission('products', 'read'), adminCmsController.listPricing);
router.post('/pricing', requirePermission('products', 'write'), adminCmsController.createPricing);
router.put('/pricing/:id', requirePermission('products', 'write'), adminCmsController.updatePricing);
router.delete('/pricing/:id', requirePermission('products', 'write'), adminCmsController.deletePricing);

router.get('/solutions', requirePermission('solutions', 'read'), adminCmsController.listSolutions);
router.post('/solutions', requirePermission('solutions', 'write'), adminCmsController.createSolution);
router.put('/solutions/:id', requirePermission('solutions', 'write'), adminCmsController.updateSolution);
router.delete('/solutions/:id', requirePermission('solutions', 'write'), adminCmsController.deleteSolution);

router.get('/blog', requirePermission('content', 'read'), adminCmsController.listBlogs);
router.post('/blog', requirePermission('content', 'write'), adminCmsController.createBlog);
router.put('/blog/:id', requirePermission('content', 'write'), adminCmsController.updateBlog);
router.delete('/blog/:id', requirePermission('content', 'write'), adminCmsController.archiveBlog);

router.get('/taxonomy', requirePermission('content', 'read'), adminCmsController.listTaxonomy);
router.post('/taxonomy', requirePermission('content', 'write'), adminCmsController.createTaxonomy);
router.delete('/taxonomy/:id', requirePermission('content', 'write'), adminCmsController.deleteTaxonomy);

router.get('/case-studies', requirePermission('content', 'read'), adminCmsController.listCaseStudies);
router.post('/case-studies', requirePermission('content', 'write'), adminCmsController.createCaseStudy);
router.put('/case-studies/:id', requirePermission('content', 'write'), adminCmsController.updateCaseStudy);
router.delete('/case-studies/:id', requirePermission('content', 'write'), adminCmsController.deleteCaseStudy);

router.get('/testimonials', requirePermission('content', 'read'), adminCmsController.listTestimonials);
router.post('/testimonials', requirePermission('content', 'write'), adminCmsController.createTestimonial);
router.put('/testimonials/:id', requirePermission('content', 'write'), adminCmsController.updateTestimonial);
router.delete('/testimonials/:id', requirePermission('content', 'write'), adminCmsController.deleteTestimonial);

router.get('/faqs', requirePermission('content', 'read'), adminCmsController.listFaqs);
router.post('/faqs', requirePermission('content', 'write'), adminCmsController.createFaq);
router.put('/faqs/:id', requirePermission('content', 'write'), adminCmsController.updateFaq);
router.delete('/faqs/:id', requirePermission('content', 'write'), adminCmsController.deleteFaq);

router.get('/updates', requirePermission('content', 'read'), adminCmsController.listUpdates);
router.post('/updates', requirePermission('content', 'write'), adminCmsController.createUpdate);
router.put('/updates/:id', requirePermission('content', 'write'), adminCmsController.updateUpdate);
router.delete('/updates/:id', requirePermission('content', 'write'), adminCmsController.deleteUpdate);

router.get('/statistics', requirePermission('content', 'read'), adminCmsController.listStatistics);
router.post('/statistics', requirePermission('content', 'write'), adminCmsController.createStatistic);
router.delete('/statistics/:id', requirePermission('content', 'write'), adminCmsController.deleteStatistic);

router.get('/team', requirePermission('content', 'read'), adminCmsController.listTeam);
router.post('/team', requirePermission('content', 'write'), adminCmsController.createTeamMember);
router.put('/team/:id', requirePermission('content', 'write'), adminCmsController.updateTeamMember);
router.delete('/team/:id', requirePermission('content', 'write'), adminCmsController.deleteTeamMember);

router.get('/navigation', requirePermission('pages', 'read'), adminCmsController.listNavigation);
router.put('/navigation/:location', requirePermission('pages', 'write'), adminCmsController.updateNavigation);

router.get('/media', requirePermission('media', 'read'), adminCmsController.listMedia);
router.post('/media', requirePermission('media', 'write'), mediaUpload.single('file'), adminCmsController.uploadMedia);
router.delete('/media/:id', requirePermission('media', 'write'), adminCmsController.deleteMedia);

export default router;
