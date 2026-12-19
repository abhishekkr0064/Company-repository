export type PublicationStatus = 'draft' | 'published' | 'archived';

export interface SectionCta {
  label: string;
  href: string;
  external?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export interface SectionAnimationConfig {
  enabled: boolean;
  durationMs: number;
  autoplayMs?: number;
  respectReducedMotion: boolean;
  transitionStyle: 'fade' | 'slide' | 'scale';
}

export interface DynamicSectionBase {
  id: string;
  heading: string;
  eyebrow?: string;
  description?: string;
  background?: string;
  displayOrder: number;
  isVisible: boolean;
  mobileVisible: boolean;
  publicationStatus: PublicationStatus;
  animation?: SectionAnimationConfig;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  subheading?: string;
  description: string;
  highlights?: string[];
  primaryCta: SectionCta;
  secondaryCta?: SectionCta;
  desktopImage: string;
  mobileImage?: string;
  imageAlt: string;
  themeVariant: 'lavender' | 'blue' | 'emerald' | 'slate';
  accentColor: string;
  productSlug?: string;
  productWebsiteUrl?: string;
  showDashboardOverlay?: boolean;
  displayOrder: number;
  isVisible: boolean;
  publicationStatus: PublicationStatus;
}

export interface CustomerLogoItem {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  industry: string;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

export interface ExtendedTestimonial {
  _id?: string;
  id?: string;
  authorName: string;
  authorRole: string;
  organization: string;
  companyLogoUrl?: string;
  avatarUrl?: string;
  productName: string;
  quote: string;
  rating?: number;
  reviewSource?: string;
  videoUrl?: string;
  verified: boolean;
  publicationStatus?: PublicationStatus;
}

export interface CustomerReviewSubmissionPayload {
  fullName: string;
  email: string;
  company: string;
  designation: string;
  productUsed: string;
  rating: number;
  review: string;
  profileImageUrl?: string;
  publicationConsent: boolean;
}

export type PartnerCategory =
  | 'Technology Partners'
  | 'Implementation Partners'
  | 'Channel Partners'
  | 'Reseller Partners'
  | 'Business Consultants'
  | 'Integration Partners';

export interface PartnerItem {
  id: string;
  name: string;
  logoUrl: string;
  category: PartnerCategory;
  websiteUrl?: string;
  description?: string;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

export interface PartnerApplicationPayload {
  fullName: string;
  organizationName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  website?: string;
  partnershipType: PartnerCategory;
  industryExperience: string;
  interestedProducts: string[];
  proposal: string;
}

export interface ServiceOffering {
  slug: string;
  indexLabel: string;
  name: string;
  iconName: string;
  imageUrl: string;
  shortDescription: string;
  detailedDescription: string;
  keyBenefits: string[];
  deliverables: string[];
  relatedProductSlugs: string[];
  ctaLabel: string;
  ctaHref: string;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

export interface IndustryProfile {
  slug: string;
  name: string;
  imageUrl: string;
  summary: string;
  businessChallenges: string[];
  applicableProductSlug: string;
  applicableProductName: string;
  recommendedFeatures: string[];
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

export interface ImplementationStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
  timeframeLabel: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  accentColor: string;
}

export interface SecurityCapability {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface SliderAnimationSettings {
  autoplayEnabled: boolean;
  heroAutoplayMs: number;
  logoMarqueeSpeedSec: number;
  transitionDurationMs: number;
  respectReducedMotion: boolean;
  pauseOnHover: boolean;
}
