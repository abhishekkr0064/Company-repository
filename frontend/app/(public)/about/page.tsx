import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { IMAGE_ASSETS } from '@/constants/assets';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';
import { settingsService } from '@/services/settingsService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'About AVERIQO TECHNOLOGIES',
  description:
    'Learn how AVERIQO TECHNOLOGIES engineers long-term SaaS products for education and workforce management.',
  path: '/about',
});

export default async function AboutPage() {
  const [bootstrap, aboutPage, team] = await Promise.all([
    settingsService.getSiteConfig().catch(() => null),
    pageService.getDynamicPage('about'),
    pageService.getTeamMembers(),
  ]);

  const intro = (aboutPage?.sections?.[0]?.data || {}) as Record<string, unknown>;
  const settings = bootstrap?.settings;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            {typeof intro.subheading === 'string' && intro.subheading ? intro.subheading : 'Company Mission'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            {typeof intro.heading === 'string' && intro.heading
              ? intro.heading
              : 'Engineering Focused Software Products That Scale With Institutions'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {typeof intro.description === 'string' && intro.description
              ? intro.description
              : settings?.companyDescription ||
                'AVERIQO TECHNOLOGIES is an international software product company focused on building cohesive SaaS platforms for education and workforce operations.'}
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
              src={IMAGE_ASSETS.editorialInsights}
              alt="AVERIQO engineering leadership collaborating"
              fill
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div id="vision" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-2">
          <p className="font-tech text-xs text-[#635BFF] dark:text-[#00D4FF]">01 · Product Focus</p>
          <h2 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">
            Own IP & Long-Term Stewardship
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            We build, maintain, and continuously evolve our own platforms—Scholastica ERP and Workventory—rather than one-off agency projects.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-2">
          <p className="font-tech text-xs text-[#3B82F6]">02 · Education Infrastructure</p>
          <h2 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">
            Multi-Campus Governance
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Engineered to give educational institutions unified academics, billing, proctored assessments, and transparent parent-student portals.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-2">
          <p className="font-tech text-xs text-[#10B981]">03 · Field Resilience</p>
          <h2 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">
            Offline-Capable Workforce Ops
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Designed for reliable corporate operations across headquarters and low-connectivity field sites with hardware-backed security.
          </p>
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
                key={String(member._id || member.name)}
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
  );
}
