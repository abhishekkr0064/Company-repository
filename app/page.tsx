import { HomeSections } from '@/components/home/HomeSections';
import { contentService } from '@/lib/api/server-content';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'AVERIQO TECHNOLOGIES — Intelligent Products. Limitless Possibilities.',
  description:
    'Product-driven technology company developing Scholastica ERP for schools and Workventory for workforce management.',
  path: '/',
});

export default async function HomePage() {
  const [products, blogs, faqs, statistics, caseStudies, testimonials] = await Promise.all([
    contentService.getProducts(),
    contentService.getBlogs(),
    contentService.getFaqs(),
    contentService.getStatistics(),
    contentService.getCaseStudies(),
    contentService.getTestimonials(),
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
      />
    </>
  );
}
