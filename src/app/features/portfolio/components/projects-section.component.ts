import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ProjectItem } from '../../../core/data/portfolio.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header.component';
import { SofiArchitectureDiagramComponent } from '../../../shared/ui/sofi-architecture-diagram.component';

@Component({
  selector: 'app-projects-section',
  imports: [SectionHeaderComponent, SofiArchitectureDiagramComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="proyectos" class="scroll-mt-20 py-20 sm:py-24">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <app-section-header
          index="01"
          title="Proyectos"
          subtitle="Arquitectura real diseñada y puesta en operación, con foco en confiabilidad y automatización."
        />

        <div class="space-y-8">
          @for (project of projects(); track project.id) {
            <!-- Mobile: reversible flip card -->
            <div class="md:hidden perspective-1000">
              <div
                class="preserve-3d grid transition-transform duration-500 ease-out"
                [class.rotate-y-180]="isProjectFlipped(project.id)"
              >
                <!-- Front face -->
                <button
                  type="button"
                  [attr.data-project-flip-toggle]="project.id"
                  [attr.aria-expanded]="isProjectFlipped(project.id)"
                  [attr.aria-hidden]="isProjectFlipped(project.id)"
                  [attr.tabindex]="isProjectFlipped(project.id) ? -1 : 0"
                  (click)="toggleProjectFlip(project.id)"
                  [class.pointer-events-none]="isProjectFlipped(project.id)"
                  class="backface-hidden col-start-1 row-start-1 flex min-h-[360px] w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface/80 p-5 text-left transition-colors duration-200 active:scale-[0.99]"
                >
                  <div>
                    @if (project.badge; as badge) {
                      <span
                        class="mb-3 inline-flex items-center rounded-md border border-accent-500/25 bg-accent-500/10 px-2.5 py-1 font-mono text-xs text-accent-300"
                      >
                        {{ badge }}
                      </span>
                    }
                    <h3 class="text-2xl font-semibold tracking-tight text-ink">
                      {{ project.name }}
                      <span class="mt-1 block text-sm font-normal text-ink-muted">
                        {{ project.subtitle }}
                      </span>
                    </h3>
                  </div>

                  <div
                    class="my-5 overflow-hidden rounded-xl border border-white/[0.08] bg-bg/70"
                  >
                    @if (project.imageUrl; as imageUrl) {
                      <img
                        [src]="imageUrl"
                        [alt]="project.imageAlt ?? 'Vista referencial de ' + project.name"
                        class="h-44 w-full object-cover"
                      />
                    } @else {
                      <svg
                        viewBox="0 0 360 156"
                        class="block h-40 w-full"
                        role="img"
                        [attr.aria-label]="'Vista referencial de ' + project.name"
                      >
                        <rect width="360" height="156" fill="#09090b" />
                        <path
                          d="M64 52 H148 M180 52 H296 M180 52 V104 M104 104 H256"
                          stroke="var(--color-accent-500)"
                          stroke-opacity="0.35"
                          stroke-width="1.5"
                          stroke-dasharray="4 6"
                        />
                        <rect
                          x="20"
                          y="30"
                          width="92"
                          height="44"
                          rx="8"
                          fill="#111113"
                          stroke="var(--color-accent-500)"
                          stroke-opacity="0.35"
                        />
                        <text
                          x="66"
                          y="50"
                          text-anchor="middle"
                          fill="#f4f4f5"
                          font-size="10"
                          font-family="monospace"
                        >
                          DISCORD
                        </text>
                        <text
                          x="66"
                          y="63"
                          text-anchor="middle"
                          fill="#a1a1aa"
                          font-size="8"
                          font-family="monospace"
                        >
                          Python Bot
                        </text>

                        <rect
                          x="134"
                          y="30"
                          width="92"
                          height="44"
                          rx="8"
                          fill="#18181b"
                          stroke="var(--color-accent-500)"
                          stroke-opacity="0.7"
                        />
                        <text
                          x="180"
                          y="50"
                          text-anchor="middle"
                          fill="#f4f4f5"
                          font-size="10"
                          font-family="monospace"
                        >
                          NESTJS API
                        </text>
                        <text
                          x="180"
                          y="63"
                          text-anchor="middle"
                          fill="var(--color-accent-400)"
                          font-size="8"
                          font-family="monospace"
                        >
                          Core Logic
                        </text>

                        <rect
                          x="248"
                          y="30"
                          width="92"
                          height="44"
                          rx="8"
                          fill="#111113"
                          stroke="var(--color-accent-500)"
                          stroke-opacity="0.35"
                        />
                        <text
                          x="294"
                          y="50"
                          text-anchor="middle"
                          fill="#f4f4f5"
                          font-size="10"
                          font-family="monospace"
                        >
                          NEXT.JS
                        </text>
                        <text
                          x="294"
                          y="63"
                          text-anchor="middle"
                          fill="#a1a1aa"
                          font-size="8"
                          font-family="monospace"
                        >
                          Admin Web
                        </text>

                        <rect
                          x="120"
                          y="92"
                          width="120"
                          height="40"
                          rx="8"
                          fill="#111113"
                          stroke="var(--color-accent-500)"
                          stroke-opacity="0.35"
                        />
                        <text
                          x="180"
                          y="110"
                          text-anchor="middle"
                          fill="#f4f4f5"
                          font-size="10"
                          font-family="monospace"
                        >
                          POSTGRESQL
                        </text>
                        <text
                          x="180"
                          y="123"
                          text-anchor="middle"
                          fill="#a1a1aa"
                          font-size="8"
                          font-family="monospace"
                        >
                          Prisma ORM
                        </text>
                      </svg>
                    }
                  </div>

                  <div class="flex items-center justify-between text-xs text-accent-400">
                    <span class="font-mono">Toca para ver detalles</span>
                    <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M4 10a6 6 0 0 1 10.4-4M16 10a6 6 0 0 1-10.4 4M14 4v2.5h-2.5M6 16v-2.5h2.5"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </button>

                <!-- Back face -->
                <article
                  [attr.data-project-flip-back]="project.id"
                  [attr.aria-hidden]="!isProjectFlipped(project.id)"
                  [class.max-h-[360px]]="!isProjectFlipped(project.id)"
                  [class.overflow-hidden]="!isProjectFlipped(project.id)"
                  [class.pointer-events-none]="!isProjectFlipped(project.id)"
                  class="backface-hidden rotate-y-180 col-start-1 row-start-1 rounded-2xl border border-accent-500/30 bg-surface p-5"
                >
                  <div class="flex items-start justify-between gap-3 border-b border-white/[0.07] pb-4">
                    <div>
                      <p class="font-mono text-[11px] tracking-wider text-accent-400 uppercase">
                        Detalle del proyecto
                      </p>
                      <h3 class="mt-1 text-xl font-semibold tracking-tight text-ink">
                        {{ project.name }}
                      </h3>
                    </div>

                    <button
                      type="button"
                      [attr.data-project-flip-close]="project.id"
                      [attr.tabindex]="isProjectFlipped(project.id) ? 0 : -1"
                      (click)="toggleProjectFlip(project.id)"
                      class="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-surface-hover px-3 py-2 font-mono text-xs text-ink transition-colors duration-200 hover:border-white/[0.24]"
                    >
                      <span>Volver</span>
                    </button>
                  </div>

                  <div class="mt-4 space-y-4">
                    <div class="rounded-xl border border-white/[0.07] bg-bg/50 p-4">
                      <p
                        class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                      >
                        Problema
                      </p>
                      <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {{ project.problem }}
                      </p>
                    </div>

                    <div class="rounded-xl border border-white/[0.07] bg-bg/50 p-4">
                      <p
                        class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                      >
                        Solución técnica
                      </p>
                      <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {{ project.solution }}
                      </p>
                    </div>

                    <div class="rounded-xl border border-white/[0.07] bg-bg/50 p-4">
                      <p
                        class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                      >
                        Mi rol
                      </p>
                      <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {{ project.role }}
                      </p>
                    </div>

                    <div class="rounded-xl border border-white/[0.07] bg-bg/50 p-4">
                      <p
                        class="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase"
                      >
                        Capacidades implementadas
                      </p>
                      <ul class="mt-3 space-y-2.5">
                        @for (highlight of project.highlights; track highlight) {
                          <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                            <span
                              class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                              aria-hidden="true"
                            ></span>
                            <span>{{ highlight }}</span>
                          </li>
                        }
                      </ul>
                    </div>

                    @if (project.repositoryUrl || project.liveUrl) {
                      <div class="flex flex-wrap items-center gap-2.5">
                        @if (project.repositoryUrl; as repoUrl) {
                          <a
                            [href]="repoUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.tabindex]="isProjectFlipped(project.id) ? 0 : -1"
                            class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface-hover px-4 py-2 text-sm font-medium text-ink"
                          >
                            Código
                          </a>
                        }
                        @if (project.liveUrl; as liveUrl) {
                          <a
                            [href]="liveUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.tabindex]="isProjectFlipped(project.id) ? 0 : -1"
                            class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-accent-contrast"
                          >
                            Ver despliegue
                          </a>
                        }
                      </div>
                    }

                    <ul class="flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                      @for (tech of project.stack; track tech) {
                        <li
                          class="rounded-md border border-white/[0.08] bg-surface-hover px-2.5 py-1 font-mono text-xs text-ink-secondary"
                        >
                          {{ tech }}
                        </li>
                      }
                    </ul>
                  </div>
                </article>
              </div>
            </div>

            <!-- Desktop: full case study view -->
            <article
              class="hidden rounded-2xl border border-white/[0.08] bg-surface/70 p-5 sm:p-8 md:block"
            >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  @if (project.badge; as badge) {
                    <span
                      class="mb-3 inline-flex items-center rounded-md border border-accent-500/25 bg-accent-500/10 px-2.5 py-1 font-mono text-xs text-accent-300"
                    >
                      {{ badge }}
                    </span>
                  }
                  <h3 class="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {{ project.name }}
                    <span class="block text-base font-normal text-ink-muted sm:mt-1 sm:text-lg">
                      {{ project.subtitle }}
                    </span>
                  </h3>
                </div>

                @if (project.repositoryUrl || project.liveUrl) {
                  <div class="flex flex-wrap items-center gap-2.5">
                    @if (project.repositoryUrl; as repoUrl) {
                      <a
                        [href]="repoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-surface-hover px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-white/[0.24]"
                      >
                        Código
                      </a>
                    }
                    @if (project.liveUrl; as liveUrl) {
                      <a
                        [href]="liveUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-accent-contrast transition-colors duration-200 hover:bg-accent-400"
                      >
                        Ver despliegue
                      </a>
                    }
                  </div>
                }
              </div>

              <div class="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div class="rounded-xl border border-white/[0.07] bg-surface p-5">
                  <p
                    class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                  >
                    Problema
                  </p>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {{ project.problem }}
                  </p>
                </div>

                <div class="rounded-xl border border-white/[0.07] bg-surface p-5">
                  <p
                    class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                  >
                    Solución técnica
                  </p>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {{ project.solution }}
                  </p>
                </div>

                <div class="rounded-xl border border-white/[0.07] bg-surface p-5">
                  <p
                    class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase"
                  >
                    Mi rol
                  </p>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {{ project.role }}
                  </p>
                </div>
              </div>

              <div class="mt-6 rounded-xl border border-white/[0.07] bg-surface p-5 sm:p-6">
                <p
                  class="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase"
                >
                  Capacidades implementadas
                </p>
                <ul class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  @for (highlight of project.highlights; track highlight) {
                    <li
                      class="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-surface-hover/60 p-3.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                        aria-hidden="true"
                      ></span>
                      <span>{{ highlight }}</span>
                    </li>
                  }
                </ul>
              </div>

              @if (project.architectureNodes; as architectureNodes) {
                <div class="mt-6">
                  <app-sofi-architecture-diagram [nodes]="architectureNodes" />
                </div>
              }

              <ul
                class="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5"
                aria-label="Stack del proyecto"
              >
                @for (tech of project.stack; track tech) {
                  <li
                    class="rounded-md border border-white/[0.08] bg-surface-hover px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {{ tech }}
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsSectionComponent {
  readonly projects = input.required<readonly ProjectItem[]>();
  private readonly flippedProjectIds = signal<ReadonlySet<string>>(new Set());

  protected isProjectFlipped(projectId: string): boolean {
    return this.flippedProjectIds().has(projectId);
  }

  protected toggleProjectFlip(projectId: string): void {
    this.flippedProjectIds.update((current) => {
      const next = new Set(current);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  }
}
