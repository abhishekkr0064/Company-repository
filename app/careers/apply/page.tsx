import { JobApplicationForm } from '@/components/forms/JobApplicationForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Apply for a Role — Careers',
  description: 'Submit your application to join the engineering and design team at AVERIQO TECHNOLOGIES.',
  path: '/careers/apply',
});

export default async function JobApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Careers', href: '/careers' },
            { label: 'Apply' },
          ]}
        />

        <header>
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            Candidate Application
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
            Apply to AVERIQO TECHNOLOGIES
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
            Share your background and relevant product work.
          </p>
        </header>

        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E] sm:p-8">
          <JobApplicationForm defaultRoleSlug={role} />
        </div>
      </div>
    </div>
  );
}
