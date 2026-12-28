import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  async function renderPortfolio(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    return fixture.nativeElement as HTMLElement;
  }

  it('should render hero heading and Backend & Cloud positioning', async () => {
    const compiled = await renderPortfolio();
    const heading = compiled.querySelector('h1');

    expect(heading?.textContent?.trim()).toBe('Desarrollador Full Stack');
    expect(compiled.textContent).toContain('Gustavo Tuesta');
    expect(compiled.textContent).toContain('Lima, Perú');
  });

  it('should render both anonymized internship experiences with exact periods', async () => {
    const compiled = await renderPortfolio();
    const experienceSection = compiled.querySelector('#experiencia');
    const experienceText = experienceSection?.textContent ?? '';

    expect(experienceSection).toBeTruthy();
    expect(experienceText).toContain('Líder Técnico y Desarrollador Full-Stack (Prácticas)');
    expect(experienceText).toContain('Feb 2026 — Dic 2026');
    expect(experienceText).toContain('Sistema interno en producción · SOFI');
    expect(experienceText).toContain('Desarrollador de Automatización (Prácticas)');
    expect(experienceText).toContain('Jul 2025 — Dic 2025');
    expect(experienceText).toContain('Automatización operativa · Monitoreo CCTV');
    expect(experienceSection?.querySelectorAll('ol > li').length).toBe(2);
  });

  it('should render SOFI case study with 4 interactive architecture nodes and update detail panel on click', async () => {
    const compiled = await renderPortfolio();
    const projectsSection = compiled.querySelector('#proyectos');
    const nodes = projectsSection?.querySelectorAll<HTMLButtonElement>('[data-architecture-node]');
    const detailPanel = projectsSection?.querySelector('[data-architecture-detail]');

    expect(projectsSection?.textContent).toContain('SOFI');
    expect(nodes?.length).toBe(4);
    expect(detailPanel?.textContent).toContain('API Backend');

    const botButton = projectsSection?.querySelector<HTMLButtonElement>(
      '[data-architecture-node="bot"]',
    );
    expect(botButton?.getAttribute('aria-pressed')).toBe('false');

    botButton?.click();
    TestBed.tick();

    expect(botButton?.getAttribute('aria-pressed')).toBe('true');
    expect(detailPanel?.textContent).toContain('Bot de Discord');
    expect(detailPanel?.textContent).toContain('pair programming');

    const webButton = projectsSection?.querySelector<HTMLButtonElement>(
      '[data-architecture-node="web"]',
    );
    webButton?.click();
    TestBed.tick();

    expect(webButton?.getAttribute('aria-pressed')).toBe('true');
    expect(detailPanel?.textContent).toContain('Web Administrativa');
    expect(detailPanel?.textContent).toContain('Next.js');
  });

  it('should render all 5 technical stack and workflow categories', async () => {
    const compiled = await renderPortfolio();
    const stackSection = compiled.querySelector('#stack');
    const stackText = stackSection?.textContent ?? '';

    expect(stackSection?.querySelectorAll('article').length).toBe(5);
    expect(stackText).toContain('Backend');
    expect(stackText).toContain('Frontend');
    expect(stackText).toContain('Bases de Datos y ORM');
    expect(stackText).toContain('Cloud e IA');
    expect(stackText).toContain('Metodología y Flujo de Trabajo');

    for (const expectedTech of [
      'NestJS',
      'Angular',
      'PostgreSQL',
      'Prisma',
      'AWS VPC',
      'AWS EC2',
      'AWS ECS',
      'Security Groups',
      'AWS IAM',
      'AWS S3',
      'Azure (Agentes conversacionales)',
      'Azure (Entrenamiento de modelos de IA)',
      'Scrum',
      'Claude',
      'OpenCode',
      'Antigravity',
    ]) {
      expect(stackText).toContain(expectedTech);
    }
  });

  it('should render contact email and external LinkedIn and GitHub links with safe attributes', async () => {
    const compiled = await renderPortfolio();
    const contactSection = compiled.querySelector('#contacto');

    expect(contactSection?.textContent).toContain('gustavo.tuesta.puse@gmail.com');

    const linkedinLink = contactSection?.querySelector<HTMLAnchorElement>(
      'a[href="https://www.linkedin.com/in/gustavo-tuesta"]',
    );
    const githubLink = contactSection?.querySelector<HTMLAnchorElement>(
      'a[href="https://github.com/GustavoTuesta"]',
    );
    const instagramLink = contactSection?.querySelector<HTMLAnchorElement>(
      'a[href="https://www.instagram.com/gustavo_tuesta/"]',
    );

    expect(linkedinLink).toBeTruthy();
    expect(linkedinLink?.getAttribute('target')).toBe('_blank');
    expect(linkedinLink?.getAttribute('rel')).toBe('noopener noreferrer');

    expect(githubLink).toBeTruthy();
    expect(githubLink?.getAttribute('target')).toBe('_blank');
    expect(githubLink?.getAttribute('rel')).toBe('noopener noreferrer');

    expect(instagramLink).toBeTruthy();
    expect(instagramLink?.getAttribute('target')).toBe('_blank');
    expect(instagramLink?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should toggle mobile reversible project card on press', async () => {
    const compiled = await renderPortfolio();
    const projectsSection = compiled.querySelector('#proyectos');
    const flipButton = projectsSection?.querySelector<HTMLButtonElement>(
      '[data-project-flip-toggle]',
    );
    const backArticle = projectsSection?.querySelector<HTMLElement>('[data-project-flip-back]');
    const closeButton = projectsSection?.querySelector<HTMLButtonElement>(
      '[data-project-flip-close]',
    );

    expect(flipButton).toBeTruthy();
    expect(flipButton?.getAttribute('aria-expanded')).toBe('false');
    expect(backArticle?.getAttribute('aria-hidden')).toBe('true');

    flipButton?.click();
    TestBed.tick();

    expect(flipButton?.getAttribute('aria-expanded')).toBe('true');
    expect(backArticle?.getAttribute('aria-hidden')).toBe('false');

    closeButton?.click();
    TestBed.tick();

    expect(flipButton?.getAttribute('aria-expanded')).toBe('false');
    expect(backArticle?.getAttribute('aria-hidden')).toBe('true');
  });
});
