import { Router } from 'express';
import { enterpriseController } from '../controllers/enterpriseController';
import { publicController } from '../controllers/publicController';
import { publicSubmissionLimiter } from '../middleware/rateLimiter';
import { optionalResumeUpload } from '../middleware/upload';

const router = Router();

router.get('/health', publicController.health);
router.get('/site-config', publicController.getSiteConfig);
router.get('/products', publicController.listProducts);
router.get('/products/:slug/media', enterpriseController.listPublicProductMedia);
router.get('/products/:slug', publicController.getProductBySlug);
router.get('/solutions', publicController.listSolutions);
router.get('/solutions/:slug', publicController.getSolutionBySlug);
router.get('/pages', publicController.listPages);
router.get('/pages/:slug', publicController.getPageBySlug);
router.get('/blog', publicController.listBlogs);
router.get('/blog/:slug', publicController.getBlogBySlug);
router.get('/case-studies', publicController.listCaseStudies);
router.get('/case-studies/:slug', publicController.getCaseStudyBySlug);
router.get('/testimonials', publicController.listTestimonials);
router.get('/faqs', publicController.listFaqs);
router.get('/product-updates', publicController.listProductUpdates);
router.get('/statistics', publicController.listStatistics);
router.get('/careers', publicController.listCareers);
router.get('/careers/:slug', publicController.getCareerBySlug);
router.get('/team', publicController.listTeam);
router.get('/seo', publicController.getSeo);
router.get('/public/media/:filename', publicController.getPublicMedia);

// Enterprise public CMS reads + Part 1 compatibility aliases
router.get('/hero-slides', enterpriseController.listPublicHeroSlides);
router.get('/sliders/hero', enterpriseController.listPublicHeroSlides);
router.get('/customers', enterpriseController.listPublicCustomers);
router.get('/services', enterpriseController.listPublicServices);
router.get('/services/:slug', enterpriseController.getPublicServiceBySlug);
router.get('/industries', enterpriseController.listPublicIndustries);
router.get('/industries/:slug', enterpriseController.getPublicIndustryBySlug);
router.get('/reviews', enterpriseController.listPublicReviews);
router.get('/partners', enterpriseController.listPublicPartners);
router.get('/why-choose-us', enterpriseController.listPublicWhyChoose);
router.get('/implementation-process', enterpriseController.listPublicImplementationSteps);
router.get('/animation-settings', enterpriseController.getPublicAnimationSettings);
router.get('/animations/settings', enterpriseController.getPublicAnimationSettings);
router.get('/redirects', enterpriseController.listPublicRedirects);

// Public submissions (rate limited)
router.post('/analytics/event', publicController.trackAnalyticsEvent);
router.post('/leads/demo', publicController.submitDemo);
router.post('/leads/contact', publicController.submitContact);
router.post('/support/tickets', publicController.submitSupportTicket);
router.post('/careers/applications', optionalResumeUpload, publicController.submitJobApplication);
router.post('/reviews', publicSubmissionLimiter, enterpriseController.submitPublicReview);
router.post('/testimonials/submit', publicSubmissionLimiter, enterpriseController.submitPublicReview);
router.post('/partnership-enquiries', publicSubmissionLimiter, enterpriseController.submitPartnershipEnquiry);
router.post('/partners/apply', publicSubmissionLimiter, enterpriseController.submitPartnershipEnquiry);
router.post('/newsletter', publicSubmissionLimiter, enterpriseController.subscribeNewsletter);

export default router;
