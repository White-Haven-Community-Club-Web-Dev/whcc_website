import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

import { CampaignBannerComponent } from '../campaign-banner/campaign-banner.component';
import type { CampaignBannerData } from '../campaign-banner/campaign-banner.component';

interface AnnouncementCarouselData {
  slides?: CampaignBannerData[];
}

@Component({
  selector: 'announcement-carousel',
  standalone: true,
  imports: [CampaignBannerComponent],
  templateUrl: './announcement-carousel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnouncementCarouselComponent {
  readonly blok = input<AnnouncementCarouselData>();

  readonly slides = computed(
    () => this.blok()?.slides ?? [],
  );

  protected readonly activeIndex = signal(0);
  protected readonly isPlaying = signal(false);

  readonly hasMultipleSlides = computed(
    () => this.slides().length > 1,
  );

  private readonly intervalMs = 4000;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // Keep the active index valid when Storyblok content changes.
    effect(() => {
      const count = this.slides().length;

      if (this.activeIndex() >= count) {
        this.activeIndex.set(0);
      }
    });

    // Initialize autoplay in the browser.
    afterNextRender(() => {
      const media = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      );

      this.isPlaying.set(!media.matches);

      const onMotionPreferenceChange = (
        event: MediaQueryListEvent,
      ): void => {
        if (event.matches) {
          this.pause();
        }
      };

      media.addEventListener(
        'change',
        onMotionPreferenceChange,
      );

      this.destroyRef.onDestroy(() => {
        media.removeEventListener(
          'change',
          onMotionPreferenceChange,
        );
      });
    });

    // Maintain a single autoplay timer.
    effect((onCleanup) => {
      const count = this.slides().length;
      const index = this.activeIndex();

      if (count < 2 || !this.isPlaying()) {
        return;
      }

      const timer = setTimeout(() => {
        this.activeIndex.set((index + 1) % count);
      }, this.intervalMs);

      onCleanup(() => clearTimeout(timer));
    });
  }

  goToSlide(index: number): void {
    if (index < 0 || index >= this.slides().length) {
      return;
    }

    // Let visitors read their selected announcement.
    this.pause();
    this.activeIndex.set(index);
  }

  pause(): void {
    this.isPlaying.set(false);
  }

  onFocusIn(event: FocusEvent): void {
    const carousel = event.currentTarget as HTMLElement;
    const previousTarget = event.relatedTarget as Node | null;

    // Stop autoplay when focus enters from outside the carousel.
    if (
      !previousTarget ||
      !carousel.contains(previousTarget)
    ) {
      this.pause();
    }
  }
}