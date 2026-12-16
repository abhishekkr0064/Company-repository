import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import { getPublicBootstrap, getPublicPage, getPublicTeam } from '@/lib/server/public-data';
import { ASSETS } from '@/lib/assets';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About AVERIQO TECHNOLOGIES',
  description: 'Learn how AVERIQO TECHNOLOGIES engineers long-term SaaS products for education and workforce management.',
};

export default async function AboutPage() {
  const [{ settings }, aboutPage, team] = await Promise.all([
    getPublicBootstrap(),
    getPublicPage('about'),
    getPublicTeam(),
  ]);
  const intro = aboutPage?.sections?.[0];

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">
              {intro?.subheading || 'Company Mission'}
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
              {intro?.heading || 'Engineering Focused Software Products That Scale With Institutions'}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {intro?.description || settings?.companyDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
              >
                <span>Explore Our Platforms</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Join Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <Image
                src={ASSETS.editorialInsights}
                alt="AVERIQO engineering leadership collaborating"
                fill
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {team.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Product & Engineering Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={String(member._id)}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-2.5"
                >
                  <p className="text-xs font-medium text-[#635BFF] dark:text-[#00D4FF]">
                    {member.department}
                  </p>
                  <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {member.role}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </PublicShell>
  );
}
