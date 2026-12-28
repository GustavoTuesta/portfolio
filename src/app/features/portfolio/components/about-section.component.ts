import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AboutContent } from '../../../core/data/portfolio.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header.component';

@Component({
  selector: 'app-about-section',
  imports: [SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sobre-mi" class="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-24">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <app-section-header
          index="04"
          title="Sobre mí"
          subtitle="Formación técnica, criterio arquitectónico y enfoque en software mantenible."
        />

        <div
          class="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-10"
        >
          <div class="max-w-prose space-y-5 text-base leading-relaxed text-ink-secondary">
            @for (paragraph of about().paragraphs; track paragraph) {
              <p>{{ paragraph }}</p>
            }
          </div>

          <div class="space-y-4">
            <article class="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <p
                class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
              >
                Formación académica
              </p>
              <h3 class="mt-2.5 text-lg font-semibold tracking-tight text-ink">
                {{ about().education.degree }}
              </h3>
              <p class="mt-1.5 text-sm text-ink-muted">
                {{ about().education.institution }} · {{ about().education.location }}
              </p>
            </article>

            <article class="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <h3 class="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                {{ about().principlesTitle }}
              </h3>
              <ul class="mt-3.5 space-y-2.5">
                @for (principle of about().principles; track principle) {
                  <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                    <span
                      class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                      aria-hidden="true"
                    ></span>
                    <span>{{ principle }}</span>
                  </li>
                }
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
  readonly about = input.required<AboutContent>();
}
