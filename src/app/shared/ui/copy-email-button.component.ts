import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-copy-email-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        (click)="copyEmail()"
        [attr.aria-label]="
          copied() ? 'Correo electrónico copiado al portapapeles' : 'Copiar correo ' + email()
        "
        [class]="buttonClasses()"
      >
        @if (copied()) {
          <svg
            class="h-4 w-4 shrink-0 text-accent-400"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4.5 10.5L8.25 14.25L15.5 6.5"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Copiado</span>
        } @else {
          <svg
            class="h-4 w-4 shrink-0 text-ink-muted"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="7"
              y="7"
              width="9"
              height="9"
              rx="1.75"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M4.5 12.5V5.75C4.5 5.05964 5.05964 4.5 5.75 4.5H12.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <span class="font-mono text-xs sm:text-sm">{{ email() }}</span>
        }
      </button>
      <span class="sr-only" role="status" aria-live="polite">
        {{ statusMessage() }}
      </span>
    </div>
  `,
})
export class CopyEmailButtonComponent {
  readonly email = input.required<string>();

  protected readonly copied = signal(false);
  protected readonly statusMessage = signal('');

  protected readonly buttonClasses = computed(() => {
    const base =
      'inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.98]';

    if (this.copied()) {
      return `${base} border-accent-500/40 bg-accent-500/10 text-accent-300`;
    }

    return `${base} border-white/[0.12] bg-surface-hover text-ink hover:border-white/[0.24] hover:bg-surface-active`;
  });

  private readonly destroyRef = inject(DestroyRef);
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.resetTimer !== null) {
        clearTimeout(this.resetTimer);
      }
    });
  }

  protected async copyEmail(): Promise<void> {
    const targetEmail = this.email();
    let didCopy = false;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(targetEmail);
        didCopy = true;
      } else {
        didCopy = this.copyWithFallback(targetEmail);
      }
    } catch {
      didCopy = this.copyWithFallback(targetEmail);
    }

    if (didCopy) {
      this.copied.set(true);
      this.statusMessage.set('Correo electrónico copiado al portapapeles.');
      if (this.resetTimer !== null) {
        clearTimeout(this.resetTimer);
      }
      this.resetTimer = setTimeout(() => {
        this.copied.set(false);
        this.statusMessage.set('');
      }, 2200);
    } else {
      this.statusMessage.set('No se pudo copiar automáticamente el correo electrónico.');
    }
  }

  private copyWithFallback(value: string): boolean {
    if (typeof document === 'undefined') {
      return false;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }

    return copied;
  }
}
