import { apiRequest } from './apiClient';
import type { CustomerReviewSubmissionPayload, ExtendedTestimonial } from '@/types';

interface BackendReview {
  _id?: string;
  id?: string;
  authorName?: string;
  authorRole?: string;
  organization?: string;
  companyLogo?: string;
  profileImage?: string;
  productName?: string;
  quote?: string;
  rating?: number;
  reviewSource?: string;
  videoUrl?: string;
  verified?: boolean;
}

export interface PublicReviewsSummary {
  items: ExtendedTestimonial[];
  averageRating: number;
  ratingCount: number;
  ratingDistribution: Array<{ rating: number; count: number }>;
}

function mapReview(r: BackendReview): ExtendedTestimonial {
  return {
    _id: r._id,
    id: String(r._id || r.id || ''),
    authorName: r.authorName || '',
    authorRole: r.authorRole || '',
    organization: r.organization || '',
    companyLogoUrl: r.companyLogo || undefined,
    avatarUrl: r.profileImage || undefined,
    productName: r.productName || '',
    quote: r.quote || '',
    rating: r.rating,
    reviewSource: r.reviewSource || 'website',
    videoUrl: r.videoUrl || undefined,
    verified: Boolean(r.verified),
    publicationStatus: 'published',
  };
}

export const testimonialService = {
  async listPublishedTestimonials(): Promise<ExtendedTestimonial[]> {
    const res = await apiRequest<
      { items?: BackendReview[]; testimonials?: BackendReview[] } | BackendReview[]
    >('/reviews').catch(() => null);
    const raw = Array.isArray(res) ? res : res?.items ?? res?.testimonials ?? [];
    return raw.map(mapReview);
  },
  async getPublicReviewsSummary(): Promise<PublicReviewsSummary> {
    const res = await apiRequest<{
      items?: BackendReview[];
      averageRating?: number;
      ratingCount?: number;
      ratingDistribution?: Array<{ rating: number; count: number }>;
    }>('/reviews').catch(() => null);
    const items = (res?.items ?? []).map(mapReview);
    return {
      items,
      averageRating: res?.averageRating ?? 0,
      ratingCount: res?.ratingCount ?? items.length,
      ratingDistribution: res?.ratingDistribution ?? [],
    };
  },
  async submitCustomerReview(payload: CustomerReviewSubmissionPayload & { website_hp?: string }): Promise<{
    id?: string;
    status?: string;
    submitted?: boolean;
    message: string;
  }> {
    return apiRequest('/reviews', {
      method: 'POST',
      body: payload,
    });
  },
};
