import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContactContent } from '../../../core/data/portfolio.models';
import { CopyEmailButtonComponent } from '../../../shared/ui/copy-email-button.component';
import { SectionHeaderComponent } from '../../../shared/ui/section-header.component';

@Component({
  selector: 'app-contact-section',
  imports: [SectionHeaderComponent, CopyEmailButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-24">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <app-section-header
          index="05"
          title="Contacto"
          subtitle="Comunicación directa por correo electrónico o perfiles profesionales."
        />

        <div class="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8 lg:p-10">
          <div
            class="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:items-center"
          >
            <div>
              <h3 class="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {{ contact().title }}
              </h3>
              <p class="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {{ contact().description }}
              </p>

              <div class="mt-6 flex flex-wrap items-center gap-3">
                <app-copy-email-button [email]="contact().email" />

                <a
                  [href]="'mailto:' + contact().email"
                  class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-accent-contrast transition-all duration-200 ease-out hover:bg-accent-400 active:scale-[0.98]"
                >
                  <span>Enviar correo</span>
                </a>

                @if (contact().cvUrl; as cvUrl) {
                  <a
                    [href]="cvUrl"
                    download
                    class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface-hover px-4 py-2.5 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.24] hover:bg-surface-active active:scale-[0.98]"
                  >
                    <span>{{ contact().cvDownloadLabel }}</span>
                  </a>
                } @else {
                  <a
                    [href]="contact().cvRequestMailto"
                    class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface-hover px-4 py-2.5 text-sm font-medium text-ink transition-all duration-200 ease-out hover:border-white/[0.24] hover:bg-surface-active active:scale-[0.98]"
                  >
                    <span>{{ contact().cvRequestLabel }}</span>
                  </a>
                }
              </div>
            </div>

            <div class="space-y-3">
              @for (social of contact().socialLinks; track social.id) {
                <a
                  [href]="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="
                    social.label + ' de Gustavo Tuesta (se abre en una nueva pestaña)'
                  "
                  class="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-surface-hover/70 px-4 py-3.5 transition-all duration-200 ease-out hover:border-white/[0.18] hover:bg-surface-hover active:scale-[0.98]"
                >
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-ink">{{ social.label }}</p>
                    <p class="truncate font-mono text-xs text-ink-muted">{{ social.handle }}</p>
                  </div>
                  <svg
                    class="h-4 w-4 shrink-0 text-ink-muted"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 11L11 5M11 5H6.5M11 5V9.5"
                      stroke="currentColor"
                      stroke-width="1.5"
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
export class ContactSectionComponent {
  readonly contact = input.required<ContactContent>();
}
