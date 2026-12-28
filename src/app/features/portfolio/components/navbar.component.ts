import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { NavItem } from '../../../core/data/portfolio.models';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
  template: `
    <header class="sticky top-0 z-40 border-b border-white/[0.07] bg-bg">
      <div
        class="flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20"
      >
        <a
          href="#inicio"
          (click)="closeMenu()"
          class="inline-flex min-h-11 items-center text-base font-normal text-ink transition-colors duration-200 hover:text-accent-300 sm:text-lg"
          aria-label="Gustavo Tuesta, volver al inicio"
        >
          <span class="uppercase tracking-tight">{{ brandName() }}</span>
        </a>

        <nav class="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          @for (item of navItems(); track item.href) {
            <a
              [href]="item.href"
              class="inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm text-ink-muted transition-colors duration-200 hover:bg-white/[0.04] hover:text-ink"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <button
          type="button"
          (click)="toggleMenu()"
          [attr.aria-expanded]="mobileMenuOpen()"
          aria-controls="mobile-navigation"
          [attr.aria-label]="
            mobileMenuOpen() ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
          "
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg bg-transparent text-ink transition-all duration-200 active:scale-[0.98] md:hidden"
        >
          @if (mobileMenuOpen()) {
            <svg class="h-6 w-6" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          } @else {
            <svg class="h-6 w-6" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          }
        </button>
      </div>

      @if (mobileMenuOpen()) {
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          class="absolute inset-x-0 top-full z-50 border-y border-white/[0.07] bg-bg shadow-xl shadow-black/40 md:hidden"
        >
          <div class="flex w-full flex-col gap-1 px-5 py-3 sm:px-8">
            @for (item of navItems(); track item.href) {
              <a
                [href]="item.href"
                (click)="closeMenu()"
                class="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:bg-white/[0.05] hover:text-ink"
              >
                {{ item.label }}
              </a>
            }
          </div>
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly brandName = input.required<string>();
  readonly navItems = input.required<readonly NavItem[]>();

  protected readonly mobileMenuOpen = signal(false);

  protected toggleMenu(): void {
    this.mobileMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
