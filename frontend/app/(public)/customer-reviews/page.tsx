import { CustomerReviewForm } from '@/components/forms/CustomerReviewForm';
import { CustomerReviewsExplorer } from '@/components/reviews/CustomerReviewsExplorer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { testimonialService } from '@/services/testimonialService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Customer Reviews',
  description:
    'Read verified customer reviews of Scholastica ERP and Workventory, or submit your own feedback for moderation.',
  path: '/customer-reviews',
});

export default async function CustomerReviewsPage() {
  const reviews = await testimonialService.listPublishedTestimonials();

  return (
    <div className="bg-white dark:bg-[#0B1120]">
      <section className="container-editorial py-12 sm:py-16 space-y-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Customer Reviews' }]} />

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Verified Customer Feedback
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">Customer Reviews</h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
            Every review displayed here is reviewed and verified before publication. Share how your
            school or organisation uses Scholastica ERP or Workventory.
          </p>
        </div>

        <CustomerReviewsExplorer reviews={reviews} />
      </section>

      <section
        id="submit-review"
        className="border-t border-[#E4E7EC] bg-[#F7F9FC] py-16 dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial max-w-3xl space-y-6">
          <div>
            <h2 className="section-title text-[#101828] dark:text-[#F8FAFC]">
              Share Your Experience
            </h2>
            <p className="mt-2 text-sm text-[#475467] dark:text-[#CBD5E1]">
              Submissions enter a moderation queue and appear publicly only after verification.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 dark:border-[#1F2937] dark:bg-[#111827]">
            <CustomerReviewForm />
          </div>
        </div>
      </section>
    </div>
  );
}
