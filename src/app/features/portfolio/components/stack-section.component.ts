import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkillCategory } from '../../../core/data/portfolio.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header.component';

@Component({
  selector: 'app-stack-section',
  imports: [SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="stack" class="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-24">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <app-section-header
          index="03"
          title="Stack Técnico y Flujo de Trabajo"
          subtitle="Tecnologías aplicadas en desarrollo backend, frontend, datos, infraestructura cloud e ingeniería asistida por IA."
        />

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          @for (category of categories(); track category.id; let idx = $index) {
            <article [class]="cardSpanClass(idx)">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-base font-semibold tracking-tight text-ink">
                  {{ category.title }}
                </h3>
                <span class="font-mono text-xs text-ink-muted tabular-nums" aria-hidden="true">
                  {{ category.index }}
                </span>
              </div>

              <ul class="mt-4 flex flex-wrap gap-2">
                @for (item of category.items; track item) {
                  <li
                    class="rounded-md border border-white/[0.08] bg-surface-hover px-3 py-1.5 font-mono text-xs text-ink-soft"
                  >
                    {{ item }}
                  </li>
                }
              </ul>

              @if (category.note; as noteText) {
                <p
                  class="mt-4 border-t border-white/[0.06] pt-3.5 text-xs leading-relaxed text-ink-muted"
                >
                  {{ noteText }}
                </p>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class StackSectionComponent {
  readonly categories = input.required<readonly SkillCategory[]>();

  protected cardSpanClass(index: number): string {
    const base =
      'flex flex-col rounded-xl border border-white/[0.08] bg-surface p-5 transition-colors duration-200 hover:border-white/[0.16] sm:p-6';

    if (index < 3) {
      return `${base} lg:col-span-2`;
    }

    return `${base} lg:col-span-3`;
  }
}
