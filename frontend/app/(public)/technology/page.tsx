import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Cpu, Database, Lock, Smartphone } from 'lucide-react';
import { TechnologyArchitectureVisual } from '@/components/technology/TechnologyArchitectureVisual';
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
    <section className="container-editorial py-12 sm:py-16 space-y-16">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Technology' }]} />

      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
          Platform Engineering
        </p>
        <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">
          Reliable Architecture Across Cloud, Web &amp; Field Devices
        </h1>
        <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
          AVERIQO builds software systems engineered to run continuously under real institutional
          and field constraints—combining multi-tenant governance with offline mobile resilience.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/book-demo"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#5846E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4736D6]"
          >
            <span>Speak With Our Architects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/security"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D0D5DD] px-5 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F7F9FC] dark:border-[#334155] dark:text-[#F8FAFC]"
          >
            Security Overview
          </Link>
        </div>
      </div>

      <TechnologyArchitectureVisual />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="rounded-xl border border-[#E4E7EC] bg-white p-6 space-y-3 dark:border-[#1F2937] dark:bg-[#111827]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#5846E8]/10 text-[#5846E8] dark:bg-[#8979FF]/15 dark:text-[#8979FF]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold text-[#101828] dark:text-[#F8FAFC]">
                {p.title}
              </h2>
              <p className="text-sm text-[#475467] dark:text-[#CBD5E1] leading-relaxed">
                {p.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="relative aspect-[16/7] rounded-2xl overflow-hidden border border-[#E4E7EC] dark:border-[#1F2937]">
        <Image
          src={IMAGE_ASSETS.technologyCloud}
          alt="AVERIQO multi-tenant infrastructure topology"
          fill
          sizes="(max-width: 1360px) 100vw, 1360px"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>
    </section>
  );
}
