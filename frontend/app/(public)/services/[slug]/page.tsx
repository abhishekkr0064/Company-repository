import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { serviceManagementService } from '@/services/serviceManagementService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await serviceManagementService.getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'The requested service page could not be found.',
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${service.name} — AVERIQO Services`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    serviceManagementService.getServiceBySlug(slug),
    serviceManagementService.listServices(),
  ]);

  if (!service) notFound();
  const others = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <section className="container-editorial py-12 sm:py-16 space-y-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Service {service.indexLabel}
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">{service.name}</h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
            {service.detailedDescription}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={service.ctaHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#5846E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4736D6]"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/book-demo"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#D0D5DD] px-5 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F7F9FC] dark:border-[#334155] dark:text-[#F8FAFC]"
            >
              Book a Consultation
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-[#1F2937]">
            <Image
              src={service.imageUrl}
              alt={service.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 space-y-4 dark:border-[#1F2937] dark:bg-[#111827]">
          <h2 className="text-lg font-semibold text-[#101828] dark:text-[#F8FAFC]">Key Benefits</h2>
          <ul className="space-y-3">
            {service.keyBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 text-sm text-[#344054] dark:text-[#CBD5E1]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 space-y-4 dark:border-[#1F2937] dark:bg-[#111827]">
          <h2 className="text-lg font-semibold text-[#101828] dark:text-[#F8FAFC]">
            Included Deliverables
          </h2>
          <ul className="space-y-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#344054] dark:text-[#CBD5E1]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5846E8] dark:bg-[#8979FF]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {others.length > 0 && (
        <div className="border-t border-[#E4E7EC] pt-10 dark:border-[#1F2937] space-y-6">
          <h2 className="text-xl font-semibold text-[#101828] dark:text-[#F8FAFC]">
            Related Services
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-5 transition-colors hover:border-[#5846E8] dark:border-[#1F2937] dark:bg-[#111827]"
              >
                <p className="text-xs font-semibold tabular-nums text-[#5846E8] dark:text-[#8979FF]">
                  {item.indexLabel}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#101828] dark:text-[#F8FAFC]">
                  {item.name}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475467] dark:text-[#94A3B8]">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
