import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ExperienceItem } from '../../../core/data/portfolio.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header.component';

@Component({
  selector: 'app-experience-section',
  imports: [SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experiencia" class="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-24">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <app-section-header
          index="02"
          title="Experiencia"
          subtitle="Más de un año de prácticas construyendo software interno en producción y automatizando procesos operativos."
        />

        <ol class="space-y-6">
          @for (experience of experiences(); track experience.id) {
            <li
              class="rounded-xl border border-white/[0.08] bg-surface p-5 transition-colors duration-200 hover:border-white/[0.15] sm:p-7"
            >
              <div class="grid grid-cols-1 gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
                <div class="flex flex-col gap-1.5">
                  <p class="font-mono text-xs font-medium text-accent-400 tabular-nums">
                    {{ experience.period }}
                  </p>
                  <p class="text-xs leading-relaxed text-ink-muted">
                    {{ experience.context }}
                  </p>
                </div>

                <div>
                  <h3 class="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    {{ experience.role }}
                  </h3>

                  <ul class="mt-4 space-y-2.5">
                    @for (highlight of experience.highlights; track highlight) {
                      <li class="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                        <span
                          class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400/80"
                          aria-hidden="true"
                        ></span>
                        <span>{{ highlight }}</span>
                      </li>
                    }
                  </ul>

                  <ul
                    class="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4"
                    aria-label="Tecnologías utilizadas"
                  >
                    @for (tech of experience.stack; track tech) {
                      <li
                        class="rounded-md border border-white/[0.08] bg-surface-hover px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {{ tech }}
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class ExperienceSectionComponent {
  readonly experiences = input.required<readonly ExperienceItem[]>();
}
