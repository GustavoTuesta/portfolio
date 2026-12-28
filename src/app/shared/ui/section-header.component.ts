import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="mb-10 sm:mb-12">
      <div class="flex items-center gap-3">
        <span
          class="font-mono text-xs font-medium tracking-widest text-accent-400 tabular-nums"
          aria-hidden="true"
        >
          {{ index() }}
        </span>
        <div class="h-px flex-1 bg-white/[0.08]" aria-hidden="true"></div>
      </div>
      <div class="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 class="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {{ title() }}
        </h2>
        @if (subtitle(); as subtitleText) {
          <p class="max-w-xl text-sm leading-relaxed text-ink-muted">
            {{ subtitleText }}
          </p>
        }
      </div>
    </header>
  `,
})
export class SectionHeaderComponent {
  readonly index = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
