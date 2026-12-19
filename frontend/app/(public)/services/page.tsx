import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ImplementationTimeline } from '@/components/home/ImplementationTimeline';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { implementationService } from '@/services/implementationService';
import { serviceManagementService } from '@/services/serviceManagementService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Services — Implementation, Migration & Support',
  description:
    'Structured software implementation, customisation, data migration, API integration, training and ongoing technical support from AVERIQO TECHNOLOGIES.',
  path: '/services',
});

export default async function ServicesPage() {
  const [services, stages] = await Promise.all([
    serviceManagementService.listServices(),
    implementationService.getStages(),
  ]);

  return (
    <div className="bg-white dark:bg-[#0B1120]">
      <section className="container-editorial py-12 sm:py-16 space-y-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Services &amp; Delivery
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">
            Guided Support From Rollout to Everyday Adoption
          </h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
            Software creates lasting value when teams feel confident using it. Our delivery specialists
            partner with administrators, educators and HR leaders across eight structured service
            areas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#F7F9FC] dark:bg-[#0B1120]">
                <Image
                  src={service.imageUrl}
                  alt={service.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 space-y-3">
                <p className="text-xs font-semibold tabular-nums text-[#5846E8] dark:text-[#8979FF]">
                  {service.indexLabel}
                </p>
                <h2 className="text-lg font-semibold leading-snug text-[#101828] dark:text-[#F8FAFC]">
                  {service.name}
                </h2>
                <p className="flex-1 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E4E7EC] bg-[#F7F9FC] py-16 dark:border-[#1F2937] dark:bg-[#0E1525]">
        <div className="container-editorial space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
              How We Work
            </p>
            <h2 className="section-title mt-2 text-[#101828] dark:text-[#F8FAFC]">
              Our six-stage implementation roadmap.
            </h2>
          </div>
          <ImplementationTimeline stages={stages} />
        </div>
      </section>
    </div>
  );
}
