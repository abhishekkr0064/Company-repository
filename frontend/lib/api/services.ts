import { blogService } from '@/services/blogService';
import { demoService } from '@/services/demoService';
import { leadService, type SubmissionResponse } from '@/services/leadService';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';

export type { SubmissionResponse };

export const contentService = {
  getProducts: productService.getProducts,
  getProductBySlug: productService.getProductBySlug,
  getSolutions: productService.getSolutions,
  getSolutionBySlug: productService.getSolutionBySlug,
  getBlogs: blogService.getBlogs,
  getBlogBySlug: blogService.getBlogBySlug,
  getProductUpdates: pageService.getProductUpdates,
  getCaseStudies: pageService.getCaseStudies,
  getCaseStudyBySlug: pageService.getCaseStudyBySlug,
  getStatistics: pageService.getStatistics,
  getTestimonials: pageService.getTestimonials,
  getJobs: pageService.getJobs,
  getJobBySlug: pageService.getJobBySlug,
  getFaqs: pageService.getFaqs,
  getTeamMembers: pageService.getTeamMembers,
  getDynamicPage: pageService.getDynamicPage,
  listPublishedPages: pageService.listPublishedPages,
};

export const formService = {
  submitDemoRequest: demoService.submitDemoRequest,
  submitContactForm: leadService.submitContactForm,
  submitSupportTicket: leadService.submitSupportTicket,
  submitJobApplication: leadService.submitJobApplication,
};
