import { apiRequest } from './apiClient';
import { INITIAL_HERO_SLIDES } from '@/data/enterprise';
import type { HeroSlide } from '@/types';

interface BackendHeroSlide {
  _id?: string;
  id?: string;
  slideKey?: string;
  eyebrow?: string;
  title?: string;
  heading?: string;
  subtitle?: string;
  subheading?: string;
  description?: string;
  featureHighlights?: string[];
  highlights?: string[];
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
  primaryCta?: HeroSlide['primaryCta'];
  secondaryCta?: HeroSlide['secondaryCta'];
  desktopImage?: string;
  mobileImage?: string;
  imageAlt?: string;
  themeVariant?: HeroSlide['themeVariant'];
  accentColor?: string;
  productSlug?: string;
  productWebsiteUrl?: string;
  showDashboardOverlay?: boolean;
  displayOrder?: number;
  isActive?: boolean;
  status?: HeroSlide['publicationStatus'];
}

function mapSlide(s: BackendHeroSlide, idx: number): HeroSlide {
  return {
    id: String(s.slideKey || s._id || s.id || `slide-${idx}`),
    eyebrow: s.eyebrow || '',
    heading: s.title || s.heading || '',
    subheading: s.subtitle || s.subheading || undefined,
    description: s.description || '',
    highlights: Array.isArray(s.featureHighlights)
      ? s.featureHighlights
      : Array.isArray(s.highlights)
        ? s.highlights
        : undefined,
    primaryCta: s.primaryCta || {
      label: s.primaryButtonText || 'Explore Our Products',
      href: s.primaryButtonUrl || '/products',
      variant: 'primary',
    },
    secondaryCta:
      s.secondaryCta ||
      (s.secondaryButtonText
        ? {
            label: s.secondaryButtonText,
            href: s.secondaryButtonUrl || '/book-demo',
            variant: 'secondary',
          }
        : undefined),
    desktopImage: s.desktopImage || '/images/hero-ecosystem.jpg',
    mobileImage: s.mobileImage || s.desktopImage || '/images/hero-ecosystem.jpg',
    imageAlt: s.imageAlt || s.title || 'AVERIQO presentation',
    themeVariant: s.themeVariant || 'lavender',
    accentColor: s.accentColor || '#5846E8',
    productSlug: s.productSlug || undefined,
    productWebsiteUrl: s.productWebsiteUrl || undefined,
    showDashboardOverlay: Boolean(s.showDashboardOverlay),
    displayOrder: typeof s.displayOrder === 'number' ? s.displayOrder : idx + 1,
    isVisible: s.isActive !== false,
    publicationStatus: s.status || 'published',
  };
}

export const sliderService = {
  async getHeroSlides(): Promise<HeroSlide[]> {
    const res = await apiRequest<BackendHeroSlide[] | { slides?: BackendHeroSlide[] }>(
      '/hero-slides'
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.slides ?? [];
    const mapped = raw
      .map(mapSlide)
      .filter((slide) => slide.isVisible && slide.publicationStatus === 'published' && Boolean(slide.heading))
      .sort((a, b) => a.displayOrder - b.displayOrder);
    return mapped.length > 0 ? mapped : INITIAL_HERO_SLIDES;
  },
  getDefaultSlides(): HeroSlide[] {
    return INITIAL_HERO_SLIDES;
  },
};
