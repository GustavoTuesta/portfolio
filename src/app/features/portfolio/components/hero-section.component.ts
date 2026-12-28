import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeroContent, SocialLink } from '../../../core/data/portfolio.models';

@Component({
  selector: 'app-hero-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative flex min-h-[calc(100svh-4rem)] flex-col justify-start gap-6 overflow-hidden pt-2 pb-12 sm:gap-8 md:justify-center md:py-24"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none w-full select-none md:absolute md:inset-x-0 md:top-2 md:h-[calc(100svh-5rem)]"
      >
        <div class="relative h-[34svh] w-full px-3 sm:h-[48svh] sm:px-5 md:h-full lg:px-8 xl:px-10 2xl:px-12">
          <svg
            viewBox="0 0 1000 186"
            class="animate-hero-bg-enter h-full w-full"
            preserveAspectRatio="none"
          >
            <text
              x="0"
              y="179"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="var(--color-lavender)"
              class="font-display font-medium uppercase"
              style="font-size: 275px; letter-spacing: -0.04em"
            >
              GUSTAVO
            </text>
          </svg>

          <div class="absolute inset-x-0 bottom-[3.76%] z-[5] flex justify-center">
            <img
              src="/images/gustavo-hero.png"
              alt=""
              class="h-[30svh] w-auto max-w-none object-contain object-bottom sm:h-[42svh] md:h-[64svh] lg:h-[70svh]"
            />
          </div>
        </div>
      </div>

      <h1
        class="animate-hero-enter relative z-10 w-full px-3 text-ink-secondary sm:px-5 lg:px-8 xl:px-10 2xl:px-12"
      >
        <svg viewBox="0 0 1000 72" class="block h-auto w-full">
          <text
            x="0"
            y="60"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            class="font-sans font-semibold uppercase"
            style="font-size: 68px; letter-spacing: 0.02em"
          >
            {{ hero().headline }}
          </text>
        </svg>
      </h1>

      <div class="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <p
          class="animate-hero-enter-delay-1 mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-ink-muted"
        >
          {{ hero().summary }}
        </p>

        <div class="max-w-3xl">

          <div
            class="animate-hero-enter-delay-2 mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start"
          >
            <a
              [href]="hero().primaryCtaHref"
              class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-lavender px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-all duration-200 ease-out hover:bg-lavender-hover active:scale-[0.98]"
            >
              <span>{{ hero().primaryCtaLabel }}</span>
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>

            @if (hero().cvUrl; as cvUrl) {
              <a
                [href]="cvUrl"
                download
                class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.24] hover:bg-surface-hover active:scale-[0.98]"
              >
                <span>{{ hero().cvDownloadLabel }}</span>
              </a>
            } @else {
              <a
                [href]="hero().cvRequestMailto"
                class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.24] hover:bg-surface-hover active:scale-[0.98]"
              >
                <span>{{ hero().cvRequestLabel }}</span>
              </a>
            }

            <div class="flex items-center gap-2 sm:ml-2">
              @for (social of socialLinks(); track social.id) {
                <a
                  [href]="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="
                    social.label + ' de Gustavo Tuesta (se abre en una nueva pestaña)'
                  "
                  class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.08] bg-transparent px-3.5 py-2.5 text-sm text-ink-muted transition-all duration-200 ease-out hover:border-white/[0.18] hover:bg-surface hover:text-ink active:scale-[0.98]"
                >
                  <span>{{ social.label }}</span>
                  <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M5 11L11 5M11 5H6.5M11 5V9.5"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </a>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  readonly hero = input.required<HeroContent>();
  readonly socialLinks = input.required<readonly SocialLink[]>();
}
