import { HomeSections } from '@/components/home/HomeSections';
import { buildPageMetadata } from '@/lib/seo';
import { animationService } from '@/services/animationService';
import { blogService } from '@/services/blogService';
import { caseStudyService } from '@/services/caseStudyService';
import { customerService } from '@/services/customerService';
import { implementationService } from '@/services/implementationService';
import { industryService } from '@/services/industryService';
import { pageService } from '@/services/pageService';
import { partnerService } from '@/services/partnerService';
import { productService } from '@/services/productService';
import { serviceManagementService } from '@/services/serviceManagementService';
import { settingsService } from '@/services/settingsService';
import { sliderService } from '@/services/sliderService';
import { statisticsService } from '@/services/statisticsService';
import { testimonialService } from '@/services/testimonialService';
import { whyChooseService } from '@/services/whyChooseService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'AVERIQO TECHNOLOGIES — Smarter Software. Simpler Operations.',
  description:
    'From school administration to workforce management, AVERIQO brings people, processes and everyday operations together through Scholastica ERP and Workventory.',
  path: '/',
});

export default async function HomePage() {
  const [
    products,
    blogs,
    faqs,
    statistics,
    caseStudies,
    testimonials,
    customers,
    partners,
    heroSlides,
    services,
    industries,
    whyChooseItems,
    implementationStages,
    animationSettings,
    siteConfig,
  ] = await Promise.all([
    productService.getProducts(),
    blogService.getBlogs(),
    pageService.getFaqs(),
    statisticsService.listVerifiedStatistics(),
    caseStudyService.listApprovedCaseStudies(),
    testimonialService.listPublishedTestimonials(),
    customerService.listApprovedCustomers(),
    partnerService.listApprovedPartners(),
    sliderService.getHeroSlides(),
    serviceManagementService.listServices(),
    industryService.listIndustries(),
    whyChooseService.listItems(),
    implementationService.getStages(),
    animationService.getSettings(),
    settingsService.getSiteConfig(),
  ]);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeSections
        products={products}
        blogs={blogs}
        faqs={faqs}
        statistics={statistics}
        caseStudies={caseStudies}
        testimonials={testimonials}
        customers={customers}
        partners={partners}
        heroSlides={heroSlides}
        services={services}
        industries={industries}
        whyChooseItems={whyChooseItems}
        implementationStages={implementationStages}
        animationSettings={animationSettings}
        homepage={siteConfig?.homepage}
      />
    </>
  );
}
