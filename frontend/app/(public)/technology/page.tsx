import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Cpu, Database, Lock, Smartphone } from 'lucide-react';
import { TechNetwork3D } from '@/components/three/TechNetwork3D';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { IMAGE_ASSETS } from '@/constants/assets';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Technology & Architecture',
  description:
    'Multi-tenant isolation, offline-first Android cryptography, and role-based access governance at AVERIQO TECHNOLOGIES.',
  path: '/technology',
});

const PILLARS = [
  {
    icon: Database,
    title: '01. Multi-Tenant Data Segregation',
    description:
      'Every school trust and corporate tenant operates within strict logical isolation boundaries, supporting custom branding without sacrificing centralized security updates.',
  },
  {
    icon: Smartphone,
    title: '02. Offline-First Mobile Keystore Queuing',
    description:
      'Workventory’s Android field application persists GPS and biometric attendance evidence inside hardware-encrypted local storage for reliable sync in zero-network regions.',
  },
  {
    icon: Lock,
    title: '03. Granular RBAC & Audit Trail',
    description:
      'Fine-grained module-by-action permission matrices ensure sensitive academic, payroll, and candidate records remain accessible strictly to authorized roles.',
  },
  {
    icon: Cpu,
    title: '04. Modular API-First Core',
    description:
      'Versioned REST interfaces, Zod input validation, and structured audit events connect web dashboards, mobile terminals, and public portals cohesively.',
  },
];

export default function TechnologyPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Technology' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            Platform Engineering
          </p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            Reliable Architecture Across Cloud, Web &amp; Field Devices
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            AVERIQO builds software systems engineered to run continuously under real institutional and field constraints—combining multi-tenant governance with offline mobile resilience.
          </p>
          <div className="pt-2">
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
            >
              <span>Speak With Our Architects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <TechNetwork3D />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-3"
            >
              <Icon className="h-5 w-5 text-[#635BFF] dark:text-[#00D4FF]" />
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                {p.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {p.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="relative aspect-[16/7] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <Image
          src={IMAGE_ASSETS.technologyCloud}
          alt="AVERIQO multi-tenant infrastructure topology"
          fill
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>
    </section>
  );
}
