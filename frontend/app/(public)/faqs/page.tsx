import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about AVERIQO TECHNOLOGIES, Scholastica ERP, Workventory, onboarding, and security.',
  path: '/faqs',
});

export default async function FaqsPage() {
  const [globalFaqs, products] = await Promise.all([
    pageService.getFaqs(),
    productService.getProducts(),
  ]);

  const combinedFaqs = [
    ...globalFaqs.map((f) => ({ category: f.category, question: f.question, answer: f.answer })),
    ...products.flatMap((p) =>
      (p.faqs || []).map((pf) => ({ category: p.name, question: pf.question, answer: pf.answer }))
    ),
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: combinedFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]} />

        <header>
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            Knowledge Base
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-[#A1ABC3]">
            Clarity on our platforms, deployment model, offline resilience, and access controls.
          </p>
        </header>

        <Accordion type="single" collapsible className="mt-10">
          {combinedFaqs.map((faq, idx) => (
            <AccordionItem key={`${faq.question}-${idx}`} value={`faq-${idx}`}>
              <AccordionTrigger>
                <span>
                  <span className="mr-2.5 font-tech text-xs text-[#635BFF] dark:text-[#00D4FF]">
                    {faq.category}
                  </span>
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-2xl border border-slate-200/80 bg-white p-7 dark:border-white/10 dark:bg-[#151A2E]">
          <h2 className="font-heading text-xl font-semibold text-slate-950 dark:text-white">
            Need Additional Details?
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-[#A1ABC3]">
            Contact our product team or schedule a tailored walkthrough.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/book-demo">Book a Demo</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/support">Contact Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
