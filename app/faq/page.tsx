import React from 'react';
import Link from 'next/link';
import PublicShell from '@/components/layout/PublicShell';
import { getPublicFaqs } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about AVERIQO TECHNOLOGIES, Scholastica ERP, Workventory, security, and onboarding.',
};

export default async function FaqPage() {
  const faqs = await getPublicFaqs();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Knowledge Base</p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426]">
          {faqs.map((f) => (
            <div key={String(f._id)} className="p-6 space-y-2">
              <p className="text-xs font-medium text-[#635BFF] dark:text-[#00D4FF]">{f.category}</p>
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                {f.question}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-400">
          Need direct assistance?{' '}
          <Link href="/contact" className="font-semibold text-[#635BFF] dark:text-[#00D4FF] hover:underline">
            Contact our team
          </Link>{' '}
          or{' '}
          <Link href="/book-demo" className="font-semibold text-[#635BFF] dark:text-[#00D4FF] hover:underline">
            book a product demo
          </Link>
          .
        </div>
      </section>
    </PublicShell>
  );
}
