import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { ArchitectureNode, ArchitectureNodeId } from '../../core/data/portfolio.models';

@Component({
  selector: 'app-sofi-architecture-diagram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rounded-xl border border-white/[0.08] bg-surface p-4 sm:p-6"
      aria-label="Diagrama interactivo de arquitectura de SOFI"
    >
      <div
        class="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4"
      >
        <div>
          <p class="font-mono text-[11px] font-medium tracking-wider text-accent-400 uppercase">
            Arquitectura del sistema
          </p>
          <p class="mt-0.5 text-xs text-ink-muted">
            Seleccione un componente para inspeccionar sus responsabilidades
          </p>
        </div>
        <span
          class="rounded-md border border-white/[0.08] bg-surface-hover px-2.5 py-1 font-mono text-[11px] text-ink-muted tabular-nums"
        >
          {{ activeNodeIndexLabel() }}
        </span>
      </div>

      <div
        class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_40px_minmax(0,1fr)] md:items-center md:gap-x-0 md:gap-y-0"
      >
        @if (botNode(); as bot) {
          <button
            type="button"
            data-architecture-node="bot"
            [attr.aria-pressed]="selectedNodeId() === 'bot'"
            aria-controls="sofi-node-detail"
            (click)="selectNode('bot')"
            [class]="
              nodeCardClass(
                'bot',
                'col-span-1 sm:col-span-2 md:col-span-1 md:col-start-1 md:row-start-1'
              )
            "
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-ink-muted tabular-nums">01</span>
              <span
                [class]="
                  selectedNodeId() === 'bot'
                    ? 'h-2 w-2 rounded-full bg-accent-400 transition-colors duration-200'
                    : 'h-2 w-2 rounded-full bg-white/20 transition-colors duration-200'
                "
                aria-hidden="true"
              ></span>
            </div>
            <p class="mt-2 text-sm font-semibold text-ink">{{ bot.name }}</p>
            <p class="mt-0.5 font-mono text-xs text-accent-400">{{ bot.stack }}</p>
            <p class="mt-2 text-xs text-ink-muted">{{ bot.roleLabel }}</p>
          </button>
        }

        <!-- Connector: Bot -> API -->
        <div
          class="col-span-1 flex items-center justify-center sm:col-span-2 md:col-span-1 md:col-start-2 md:row-start-1"
          aria-hidden="true"
        >
          <svg class="h-6 w-6 md:hidden" viewBox="0 0 24 24" fill="none">
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M8.5 16.5L12 20.5L15.5 16.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg class="hidden h-6 w-10 md:block" viewBox="0 0 40 24" fill="none">
            <line
              x1="2"
              y1="12"
              x2="34"
              y2="12"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="2"
              y1="12"
              x2="34"
              y2="12"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M30 8.5L34.5 12L30 15.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        @if (apiNode(); as api) {
          <button
            type="button"
            data-architecture-node="api"
            [attr.aria-pressed]="selectedNodeId() === 'api'"
            aria-controls="sofi-node-detail"
            (click)="selectNode('api')"
            [class]="
              nodeCardClass(
                'api',
                'col-span-1 sm:col-span-2 md:col-span-1 md:col-start-3 md:row-start-1'
              )
            "
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-ink-muted tabular-nums">02</span>
              <span
                [class]="
                  selectedNodeId() === 'api'
                    ? 'h-2 w-2 rounded-full bg-accent-400 transition-colors duration-200'
                    : 'h-2 w-2 rounded-full bg-white/20 transition-colors duration-200'
                "
                aria-hidden="true"
              ></span>
            </div>
            <p class="mt-2 text-sm font-semibold text-ink">{{ api.name }}</p>
            <p class="mt-0.5 font-mono text-xs text-accent-400">{{ api.stack }}</p>
            <p class="mt-2 text-xs text-ink-muted">{{ api.roleLabel }}</p>
          </button>
        }

        <!-- Connector (desktop): API -> Web -->
        <div
          class="hidden items-center justify-center md:col-start-4 md:row-start-1 md:flex"
          aria-hidden="true"
        >
          <svg class="h-6 w-10" viewBox="0 0 40 24" fill="none">
            <line
              x1="2"
              y1="12"
              x2="34"
              y2="12"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="2"
              y1="12"
              x2="34"
              y2="12"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M30 8.5L34.5 12L30 15.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Connector (desktop): API <-> DB -->
        <div
          class="hidden flex-col items-center justify-center py-2 md:col-start-3 md:row-start-2 md:flex"
          aria-hidden="true"
        >
          <svg class="h-9 w-6" viewBox="0 0 24 36" fill="none">
            <line
              x1="12"
              y1="4"
              x2="12"
              y2="32"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="12"
              y1="4"
              x2="12"
              y2="32"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M8.5 7.5L12 3.5L15.5 7.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.5 28.5L12 32.5L15.5 28.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Connector (mobile/tablet): API -> DB & Web -->
        <div
          class="col-span-1 flex items-center justify-center gap-12 sm:col-span-2 md:hidden"
          aria-hidden="true"
        >
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none">
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M8.5 16.5L12 20.5L15.5 16.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg class="hidden h-6 w-6 sm:block" viewBox="0 0 24 24" fill="none">
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="1.5"
            />
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="20"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              class="animate-flow-pulse"
            />
            <path
              d="M8.5 16.5L12 20.5L15.5 16.5"
              stroke="var(--color-accent-400)"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        @if (dbNode(); as db) {
          <button
            type="button"
            data-architecture-node="db"
            [attr.aria-pressed]="selectedNodeId() === 'db'"
            aria-controls="sofi-node-detail"
            (click)="selectNode('db')"
            [class]="nodeCardClass('db', 'col-span-1 md:col-start-3 md:row-start-3')"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-ink-muted tabular-nums">03</span>
              <span
                [class]="
                  selectedNodeId() === 'db'
                    ? 'h-2 w-2 rounded-full bg-accent-400 transition-colors duration-200'
                    : 'h-2 w-2 rounded-full bg-white/20 transition-colors duration-200'
                "
                aria-hidden="true"
              ></span>
            </div>
            <p class="mt-2 text-sm font-semibold text-ink">{{ db.name }}</p>
            <p class="mt-0.5 font-mono text-xs text-accent-400">{{ db.stack }}</p>
            <p class="mt-2 text-xs text-ink-muted">{{ db.roleLabel }}</p>
          </button>
        }

        @if (webNode(); as web) {
          <button
            type="button"
            data-architecture-node="web"
            [attr.aria-pressed]="selectedNodeId() === 'web'"
            aria-controls="sofi-node-detail"
            (click)="selectNode('web')"
            [class]="nodeCardClass('web', 'col-span-1 md:col-start-5 md:row-start-1')"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-ink-muted tabular-nums">04</span>
              <span
                [class]="
                  selectedNodeId() === 'web'
                    ? 'h-2 w-2 rounded-full bg-accent-400 transition-colors duration-200'
                    : 'h-2 w-2 rounded-full bg-white/20 transition-colors duration-200'
                "
                aria-hidden="true"
              ></span>
            </div>
            <p class="mt-2 text-sm font-semibold text-ink">{{ web.name }}</p>
            <p class="mt-0.5 font-mono text-xs text-accent-400">{{ web.stack }}</p>
            <p class="mt-2 text-xs text-ink-muted">{{ web.roleLabel }}</p>
          </button>
        }
      </div>

      @if (activeNode(); as active) {
        <div
          id="sofi-node-detail"
          data-architecture-detail
          aria-live="polite"
          class="mt-6 rounded-lg border border-white/[0.08] bg-surface-hover/80 p-4 sm:p-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2.5">
              <h4 class="text-sm font-semibold text-ink">{{ active.name }}</h4>
              <span
                class="rounded-md border border-accent-500/25 bg-accent-500/10 px-2 py-0.5 font-mono text-[11px] text-accent-300"
              >
                {{ active.stack }}
              </span>
            </div>
            <span class="text-xs text-ink-muted">{{ active.roleLabel }}</span>
          </div>

          <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {{ active.summary }}
          </p>

          <ul class="mt-3.5 space-y-2 border-t border-white/[0.06] pt-3.5">
            @for (responsibility of active.responsibilities; track $index) {
              <li class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                  aria-hidden="true"
                ></span>
                <span>{{ responsibility }}</span>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class SofiArchitectureDiagramComponent {
  readonly nodes = input.required<readonly ArchitectureNode[]>();

  protected readonly selectedNodeId = signal<ArchitectureNodeId>('api');

  protected readonly botNode = computed(() => this.nodes().find((node) => node.id === 'bot'));
  protected readonly apiNode = computed(() => this.nodes().find((node) => node.id === 'api'));
  protected readonly dbNode = computed(() => this.nodes().find((node) => node.id === 'db'));
  protected readonly webNode = computed(() => this.nodes().find((node) => node.id === 'web'));

  protected readonly activeNode = computed(() => {
    const allNodes = this.nodes();
    return allNodes.find((node) => node.id === this.selectedNodeId()) ?? allNodes[0];
  });

  protected readonly activeNodeIndexLabel = computed(() => {
    const allNodes = this.nodes();
    const index = allNodes.findIndex((node) => node.id === this.selectedNodeId());
    const displayIndex = index >= 0 ? index + 1 : 1;
    const total = allNodes.length;
    return `0${displayIndex} / 0${total}`;
  });

  protected selectNode(nodeId: ArchitectureNodeId): void {
    this.selectedNodeId.set(nodeId);
  }

  protected nodeCardClass(nodeId: ArchitectureNodeId, placementClass: string): string {
    const isSelected = this.selectedNodeId() === nodeId;
    const base =
      'min-h-11 w-full cursor-pointer rounded-lg border p-3.5 text-left transition-all duration-200 ease-out active:scale-[0.98]';

    if (isSelected) {
      return `${base} ${placementClass} border-accent-500/45 bg-accent-500/[0.07]`;
    }

    return `${base} ${placementClass} border-white/[0.08] bg-surface-hover/65 hover:border-white/[0.18] hover:bg-surface-hover`;
  }
}
