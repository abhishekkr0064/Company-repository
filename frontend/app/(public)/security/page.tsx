import { FileCheck2, Lock, Server, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Security & Governance',
  description:
    'Application security, Argon2id cryptography, RBAC isolation, and privacy safeguards at AVERIQO TECHNOLOGIES.',
  path: '/security',
});

const CONTROLS = [
  {
    icon: Lock,
    title: 'Multi-Tenant Isolation & RBAC',
    description:
      'Strict role-based access control across administrative consoles, school portals, and workforce tiers.',
  },
  {
    icon: ShieldCheck,
    title: 'Hardware-Backed Offline Cryptography',
    description:
      'Workventory protects queued offline attendance data using Android hardware keystore security.',
  },
  {
    icon: FileCheck2,
    title: 'Immutable Audit Trails',
    description:
      'Sensitive mutations across fee billing, 5-stage payroll, and CMS administration carry timestamped actor logs.',
  },
  {
    icon: Server,
    title: 'HTTPS & HTTP-Only Session Security',
    description:
      'Argon2id credential hashing, HTTP-only session cookies, CSRF origin validation, and rate limiting across APIs.',
  },
];

export default function SecurityPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Security' }]} />

      <div className="space-y-3 max-w-3xl">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          Trust &amp; Security
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Security Architecture Built Into Every Layer
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          Institutional academic records and enterprise workforce data require verifiable access controls and privacy discipline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CONTROLS.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-2.5"
            >
              <Icon className="h-5 w-5 text-[#635BFF] dark:text-[#00D4FF]" />
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                {c.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {c.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
