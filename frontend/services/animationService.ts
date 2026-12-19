import { apiRequest } from './apiClient';
import { DEFAULT_SLIDER_ANIMATION_SETTINGS } from '@/data/enterprise';
import type { SliderAnimationSettings } from '@/types';

interface BackendAnimationSettings {
  enabled?: boolean;
  heroAutoplay?: boolean;
  autoplayEnabled?: boolean;
  heroSlideDuration?: number;
  heroAutoplayMs?: number;
  heroTransitionDuration?: number;
  transitionDurationMs?: number;
  logoSliderSpeed?: number;
  logoMarqueeSpeedSec?: number;
  pauseOnHover?: boolean;
  respectReducedMotion?: boolean;
}

export const animationService = {
  async getSettings(): Promise<SliderAnimationSettings> {
    const res = await apiRequest<BackendAnimationSettings>('/animation-settings').catch(() => null);
    if (!res) return DEFAULT_SLIDER_ANIMATION_SETTINGS;

    const enabled = res.enabled !== false;
    return {
      autoplayEnabled:
        enabled && (res.heroAutoplay ?? res.autoplayEnabled ?? DEFAULT_SLIDER_ANIMATION_SETTINGS.autoplayEnabled),
      heroAutoplayMs:
        Number(res.heroSlideDuration ?? res.heroAutoplayMs) ||
        DEFAULT_SLIDER_ANIMATION_SETTINGS.heroAutoplayMs,
      logoMarqueeSpeedSec:
        Number(res.logoSliderSpeed ?? res.logoMarqueeSpeedSec) ||
        DEFAULT_SLIDER_ANIMATION_SETTINGS.logoMarqueeSpeedSec,
      transitionDurationMs:
        Number(res.heroTransitionDuration ?? res.transitionDurationMs) ||
        DEFAULT_SLIDER_ANIMATION_SETTINGS.transitionDurationMs,
      respectReducedMotion: true,
      pauseOnHover: res.pauseOnHover ?? DEFAULT_SLIDER_ANIMATION_SETTINGS.pauseOnHover,
    };
  },
  getDefaults(): SliderAnimationSettings {
    return DEFAULT_SLIDER_ANIMATION_SETTINGS;
  },
};
