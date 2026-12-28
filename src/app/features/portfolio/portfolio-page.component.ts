import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../core/data/portfolio.data';
import { AboutSectionComponent } from './components/about-section.component';
import { ContactSectionComponent } from './components/contact-section.component';
import { ExperienceSectionComponent } from './components/experience-section.component';
import { HeroSectionComponent } from './components/hero-section.component';
import { NavbarComponent } from './components/navbar.component';
import { ProjectsSectionComponent } from './components/projects-section.component';
import { StackSectionComponent } from './components/stack-section.component';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    ExperienceSectionComponent,
    ProjectsSectionComponent,
    StackSectionComponent,
    AboutSectionComponent,
    ContactSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-dvh bg-bg text-ink">
      <a
        href="#contenido-principal"
        class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
      >
        Saltar al contenido principal
      </a>

      <app-navbar
        [brandName]="portfolio.hero.name"
        [navItems]="portfolio.navItems"
      />

      <main id="contenido-principal" tabindex="-1" class="outline-none">
        <app-hero-section [hero]="portfolio.hero" [socialLinks]="portfolio.contact.socialLinks" />
        <app-projects-section [projects]="portfolio.projects" />
        <app-experience-section [experiences]="portfolio.experiences" />
        <app-stack-section [categories]="portfolio.skillCategories" />
        <app-about-section [about]="portfolio.about" />
        <app-contact-section [contact]="portfolio.contact" />
      </main>

      <footer class="border-t border-white/[0.07] py-8">
        <div
          class="flex w-full flex-col items-start justify-between gap-3 px-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8 lg:px-12 xl:px-16 2xl:px-20"
        >
          <p class="tabular-nums">
            © {{ currentYear }} {{ portfolio.hero.name }} · {{ portfolio.hero.location }}
          </p>
          <p class="font-mono text-[11px] text-ink-muted">
            Desarrollado con Angular y Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  `,
})
export class PortfolioPageComponent {
  protected readonly portfolio = PORTFOLIO_DATA;
  protected readonly currentYear = new Date().getFullYear();
}
