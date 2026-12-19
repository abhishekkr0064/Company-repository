import { HomeSections } from '@/components/home/HomeSections';
import { buildPageMetadata } from '@/lib/seo';
import { blogService } from '@/services/blogService';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';
import { settingsService } from '@/services/settingsService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'AVERIQO TECHNOLOGIES — Smarter Software. Simpler Operations.',
  description:
    'From school administration to workforce management, AVERIQO brings people, processes and everyday operations together through Scholastica ERP and Workventory.',
  path: '/',
});

export default async function HomePage() {
  const [products, blogs, faqs, statistics, caseStudies, testimonials, siteConfig] =
    await Promise.all([
      productService.getProducts(),
      blogService.getBlogs(),
      pageService.getFaqs(),
      pageService.getStatistics(),
      pageService.getCaseStudies(),
      pageService.getTestimonials(),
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
        homepage={siteConfig?.homepage}
      />
    </>
  );
}
