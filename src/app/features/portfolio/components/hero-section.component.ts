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

        <div class="animate-hero-enter-delay-2 mx-auto mt-8 flex max-w-2xl flex-col gap-3">
          <a
            [href]="hero().primaryCtaHref"
            class="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-accent-contrast transition-all duration-200 ease-out hover:bg-accent-400 active:scale-[0.98]"
          >
            <span>{{ hero().primaryCtaLabel }}</span>
            <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M5 11L11 5M11 5H6.5M11 5V9.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>

          @if (hero().cvUrl; as cvUrl) {
            <a
              [href]="cvUrl"
              download
              class="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-transparent px-5 py-3 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.28] hover:bg-surface active:scale-[0.98]"
            >
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M6 2.5h5.5L15 6v11.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 8.5v5m0 0-2-2m2 2 2-2"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>{{ hero().cvDownloadLabel }}</span>
            </a>
          } @else {
            <a
              [href]="hero().cvRequestMailto"
              class="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-transparent px-5 py-3 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.28] hover:bg-surface active:scale-[0.98]"
            >
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M6 2.5h5.5L15 6v11.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 8.5v5m0 0-2-2m2 2 2-2"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>{{ hero().cvRequestLabel }}</span>
            </a>
          }

          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-1">
            @for (social of socialLinks(); track social.id) {
              <a
                [href]="social.url"
                target="_blank"
                rel="noopener noreferrer"
                [attr.aria-label]="
                  social.label + ' de Gustavo Tuesta (se abre en una nueva pestaña)'
                "
                class="inline-flex min-h-11 items-center gap-1.5 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
              >
                @if (social.id === 'linkedin') {
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect
                      x="2.5"
                      y="2.5"
                      width="15"
                      height="15"
                      rx="3"
                      stroke="currentColor"
                      stroke-width="1.4"
                    />
                    <path
                      d="M6.5 9v5M6.5 6.5v.01M9.5 14V9m0 1.8c0-1 .8-1.8 1.8-1.8s1.7.8 1.7 1.8V14"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                } @else if (social.id === 'instagram') {
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect
                      x="2.5"
                      y="2.5"
                      width="15"
                      height="15"
                      rx="4"
                      stroke="currentColor"
                      stroke-width="1.4"
                    />
                    <circle cx="10" cy="10" r="3.2" stroke="currentColor" stroke-width="1.4" />
                    <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
                  </svg>
                } @else {
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M10 2.5a7.5 7.5 0 0 0-2.37 14.61c.38.07.52-.16.52-.36v-1.27c-2.1.46-2.54-1.01-2.54-1.01-.34-.87-.84-1.1-.84-1.1-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.77.82 2.2.63.07-.49.26-.82.48-1.01-1.68-.19-3.44-.84-3.44-3.73 0-.82.3-1.5.78-2.02-.08-.19-.34-.96.07-2 0 0 .64-.2 2.08.77a7.2 7.2 0 0 1 3.78 0c1.44-.97 2.08-.77 2.08-.77.41 1.04.15 1.81.07 2 .49.52.78 1.2.78 2.02 0 2.9-1.77 3.54-3.45 3.72.27.24.51.7.51 1.42v2.1c0 .2.14.44.52.36A7.5 7.5 0 0 0 10 2.5Z"
                    />
                  </svg>
                }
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
              @if (!$last) {
                <span class="h-4 w-px bg-white/[0.14]" aria-hidden="true"></span>
              }
            }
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
