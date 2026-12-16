import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';

export const metadata = {
  title: 'Thank You',
  description: 'Your submission has been received by AVERIQO TECHNOLOGIES.',
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; product?: string; role?: string }>;
}) {
  const { type, product, role } = await searchParams;

  const heading =
    type === 'demo'
      ? 'Your Product Demo Request Is Logged'
      : type === 'career'
        ? 'Your Application Has Been Received'
        : type === 'support'
          ? 'Support Ticket Logged'
          : 'Thank You for Contacting AVERIQO';

  const subtitle =
    type === 'demo'
      ? `Our product specialist team is confirming your walkthrough${product ? ` for ${product}` : ''} and will send calendar details shortly.`
      : type === 'career'
        ? `Our hiring team has received your submission${role ? ` for ${role}` : ''}.`
        : type === 'support'
          ? 'Our product support engineers have logged your request and will respond via email.'
          : 'Our team has received your enquiry and routed it to the right specialist.';

  return (
    <PublicShell>
      <section className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-6">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{heading}</h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{subtitle}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Explore Products
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
