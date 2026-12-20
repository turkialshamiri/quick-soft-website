import { Component, computed, ElementRef, inject, OnDestroy, output, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ServiceCategory } from '../../core/i18n/translations.types';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';
import { ServiceBlueprintComponent } from './service-blueprint.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RevealDirective, IconComponent, ServiceBlueprintComponent],
  template: `
    <section id="services" class="qs-section qs-srv-studio">
      <div class="qs-srv-dots" aria-hidden="true"></div>
      <div class="qs-srv-ambient qs-srv-ambient--start" aria-hidden="true"></div>
      <div class="qs-srv-ambient qs-srv-ambient--end" aria-hidden="true"></div>

      <div class="qs-container qs-srv-inner">
        <!-- Editorial Header + Discipline Filter Bar -->
        <div class="qs-srv-head" appReveal>
          <div class="qs-srv-head-copy">
            <span class="qs-srv-eyebrow">
              <span class="qs-srv-eyebrow-dot" aria-hidden="true"></span>
              {{ lang.t().services.eyebrow }}
            </span>
            <h2 class="qs-srv-title">{{ lang.t().services.title }}</h2>
            <p class="qs-srv-lead">{{ lang.t().services.lead }}</p>
          </div>

          <div class="qs-srv-filters" role="group" [attr.aria-label]="lang.t().services.eyebrow">
            @for (cat of lang.t().services.categories; track cat.id) {
              <button
                type="button"
                class="qs-srv-filter-btn"
                [class.is-active]="activeCategory() === cat.id"
                [attr.aria-pressed]="activeCategory() === cat.id"
                (click)="setCategory(cat.id)"
              >
                <span>{{ cat.label }}</span>
                <em class="ltr-text">0{{ categoryCount(cat.id) }}</em>
              </button>
            }
          </div>
        </div>

        <!-- Asymmetric Interactive Split Studio -->
        <div class="qs-srv-console" appReveal [revealDelay]="80">
          <!-- Start Column: Interactive Capability Rail (Desktop list / Tablet 2-col tiles / Mobile snap dock) -->
          <div
            #railEl
            class="qs-srv-rail"
            role="tablist"
            [attr.aria-label]="lang.t().services.eyebrow"
          >
            @for (srv of visibleServices(); track srv.id; let i = $index) {
              <button
                type="button"
                role="tab"
                class="qs-srv-tab"
                [id]="'srv-tab-' + srv.id"
                [attr.aria-selected]="activeService().id === srv.id"
                [attr.aria-controls]="'srv-panel-' + srv.id"
                [attr.tabindex]="activeService().id === srv.id ? 0 : -1"
                [class.is-active]="activeService().id === srv.id"
                (click)="selectService(srv.id)"
                (keydown)="onTabKeydown($event, i)"
              >
                <span class="qs-srv-tab-beam" aria-hidden="true"></span>
                <span class="qs-srv-tab-num ltr-text">0{{ globalIndex(srv.id) + 1 }}</span>
                <span class="qs-srv-tab-ico">
                  <app-icon [name]="srv.icon" [size]="18" />
                </span>
                <span class="qs-srv-tab-text">
                  <strong>{{ srv.title }}</strong>
                  <small class="ltr-text">{{ srv.tag }}</small>
                </span>
                <span class="qs-srv-tab-arrow" aria-hidden="true">
                  <app-icon name="arrow" [size]="15" class="qs-srv-dir-arrow" />
                </span>
              </button>
            }
          </div>

          <!-- End Column: Live Engineering Blueprint Stage -->
          @if (activeService(); as active) {
            <article
              class="qs-srv-stage"
              role="tabpanel"
              [id]="'srv-panel-' + active.id"
              [attr.aria-labelledby]="'srv-tab-' + active.id"
            >
              <!-- Console Top Bar -->
              <div class="qs-srv-stage-bar">
                <div class="qs-srv-stage-meta">
                  <span class="qs-srv-live-pill">
                    <i></i>
                    {{ lang.t().services.blueprintBadge }}
                  </span>
                  <span class="qs-srv-counter ltr-text">
                    0{{ activeVisiblePosition() + 1 }} / 0{{ visibleServices().length }}
                  </span>
                  <span class="qs-srv-tag-pill ltr-text">{{ active.tag }}</span>
                </div>

                <div class="qs-srv-stepper">
                  <button
                    type="button"
                    class="qs-srv-step-btn"
                    [attr.aria-label]="lang.t().services.prevLabel"
                    (click)="stepService(-1)"
                  >
                    <app-icon name="arrow" [size]="15" class="qs-srv-prev-arrow" />
                  </button>
                  <button
                    type="button"
                    class="qs-srv-step-btn"
                    [attr.aria-label]="lang.t().services.nextLabel"
                    (click)="stepService(1)"
                  >
                    <app-icon name="arrow" [size]="15" class="qs-srv-next-arrow" />
                  </button>
                </div>
              </div>

              <!-- Stage Body: Visual Blueprint + Spec Sheet -->
              <div class="qs-srv-stage-body">
                <div class="qs-srv-visual-wrap">
                  <app-service-blueprint [serviceId]="active.id" [isRtl]="lang.isRtl()" />
                </div>

                <div class="qs-srv-spec">
                  <div class="qs-srv-spec-head">
                    <span class="qs-srv-spec-ico">
                      <app-icon [name]="active.icon" [size]="22" />
                    </span>
                    <div>
                      <span class="qs-srv-spec-index ltr-text">
                        0{{ globalIndex(active.id) + 1 }} · {{ active.tag }}
                      </span>
                      <h3 class="qs-srv-spec-title">{{ active.title }}</h3>
                    </div>
                  </div>

                  <p class="qs-srv-spec-desc">{{ active.description }}</p>

                  <div class="qs-srv-deliv-box">
                    <span class="qs-srv-deliv-heading">
                      {{ lang.t().services.deliverablesHeading }}
                    </span>
                    <ul class="qs-srv-deliv-list">
                      @for (item of active.deliverables; track $index) {
                        <li>
                          <span class="qs-srv-check">
                            <app-icon name="check" [size]="13" />
                          </span>
                          <span>{{ item }}</span>
                        </li>
                      }
                    </ul>
                  </div>

                  <div class="qs-srv-stage-foot">
                    <span class="qs-srv-outcome">
                      <span class="qs-srv-outcome-dot" aria-hidden="true"></span>
                      {{ active.outcomeLabel }}
                    </span>
                    <a
                      href="#contact"
                      class="qs-btn qs-btn--accent qs-srv-cta"
                      (click)="inquire.emit(active.title)"
                    >
                      <span>{{ lang.t().services.requestCta }}</span>
                      <app-icon name="arrow" [size]="16" class="qs-srv-dir-arrow" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Mobile-Native Smart Accordion Deck (<= 640px: Smooth Downward Unfold + Scroll-Anchor Lock) -->
        <div class="qs-srv-mob-deck">
          @for (srv of visibleServices(); track srv.id) {
            @let isOpen = mobileOpenId() === srv.id;
            <article class="qs-srv-mob-card" [class.is-open]="isOpen">
              <button
                type="button"
                class="qs-srv-mob-trigger"
                [id]="'srv-mob-' + srv.id"
                [attr.aria-expanded]="isOpen"
                [attr.aria-controls]="'srv-mob-panel-' + srv.id"
                (click)="selectMobileService(srv.id)"
              >
                <span class="qs-srv-mob-ico">
                  <app-icon [name]="srv.icon" [size]="17" />
                </span>
                <span class="qs-srv-mob-heading">
                  <strong>{{ srv.title }}</strong>
                  <small class="ltr-text">0{{ globalIndex(srv.id) + 1 }} · {{ srv.tag }}</small>
                </span>
                <span class="qs-srv-mob-chevron" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              <div
                class="qs-srv-mob-collapse"
                [id]="'srv-mob-panel-' + srv.id"
                [attr.aria-hidden]="!isOpen"
                [attr.inert]="!isOpen ? '' : null"
              >
                <div class="qs-srv-mob-collapse-inner">
                  <div class="qs-srv-mob-body">
                    <app-service-blueprint [serviceId]="srv.id" [isRtl]="lang.isRtl()" />

                    <p class="qs-srv-mob-desc">{{ srv.description }}</p>

                    <ul class="qs-srv-mob-delivs">
                      @for (item of srv.deliverables; track $index) {
                        <li>
                          <span class="qs-srv-check">
                            <app-icon name="check" [size]="12" />
                          </span>
                          <span>{{ item }}</span>
                        </li>
                      }
                    </ul>

                    <a
                      href="#contact"
                      class="qs-btn qs-btn--accent qs-srv-mob-cta"
                      (click)="inquire.emit(srv.title)"
                    >
                      <span>{{ lang.t().services.requestCta }}</span>
                      <app-icon name="arrow" [size]="15" class="qs-srv-dir-arrow" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Unified 4-Stage Digital Lifecycle Strip -->
        <div class="qs-srv-lifecycle" appReveal [revealDelay]="140">
          @for (stage of lang.t().services.lifecycle; track stage.step; let last = $last) {
            <div class="qs-srv-life-item">
              <span class="qs-srv-life-step ltr-text">{{ stage.step }}</span>
              <div class="qs-srv-life-copy">
                <strong>{{ stage.title }}</strong>
                <span>{{ stage.detail }}</span>
              </div>
              @if (!last) {
                <span class="qs-srv-life-line" aria-hidden="true"></span>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent implements OnDestroy {
  readonly lang = inject(LanguageService);
  readonly inquire = output<string>();

  private readonly railRef = viewChild<ElementRef<HTMLElement>>('railEl');
  private anchorRafId: number | null = null;
  private cancelAnchorListeners: (() => void) | null = null;

  readonly activeCategory = signal<ServiceCategory>('all');
  readonly selectedId = signal<string>('custom-software');
  readonly mobileOpenId = signal<string | null>('custom-software');

  readonly allServices = computed(() => this.lang.t().services.items);

  readonly visibleServices = computed(() => {
    const cat = this.activeCategory();
    const items = this.allServices();
    return cat === 'all' ? items : items.filter((item) => item.category === cat);
  });

  readonly activeService = computed(() => {
    const list = this.visibleServices();
    const id = this.selectedId();
    return list.find((s) => s.id === id) ?? list[0];
  });

  readonly activeVisiblePosition = computed(() => {
    const list = this.visibleServices();
    const active = this.activeService();
    return Math.max(
      0,
      list.findIndex((s) => s.id === active.id)
    );
  });

  globalIndex(id: string): number {
    const idx = this.allServices().findIndex((s) => s.id === id);
    return idx >= 0 ? idx : 0;
  }

  categoryCount(cat: ServiceCategory): number {
    const items = this.allServices();
    return cat === 'all' ? items.length : items.filter((i) => i.category === cat).length;
  }

  ngOnDestroy(): void {
    this.stopScrollAnchor();
  }

  setCategory(cat: ServiceCategory): void {
    this.stopScrollAnchor();
    this.activeCategory.set(cat);
    const list = this.visibleServices();
    if (!list.some((s) => s.id === this.selectedId()) && list.length > 0) {
      this.selectedId.set(list[0].id);
      this.mobileOpenId.set(list[0].id);
    } else if (this.mobileOpenId() && !list.some((s) => s.id === this.mobileOpenId()) && list.length > 0) {
      this.mobileOpenId.set(list[0].id);
    }
  }

  selectService(id: string): void {
    this.selectedId.set(id);
    this.mobileOpenId.set(id);
  }

  selectMobileService(id: string): void {
    this.stopScrollAnchor();

    // Tapping the already-open card smoothly folds it closed in place
    if (this.mobileOpenId() === id) {
      this.mobileOpenId.set(null);
      return;
    }

    const triggerEl = typeof document !== 'undefined' ? document.getElementById(`srv-mob-${id}`) : null;
    const beforeTop = triggerEl ? triggerEl.getBoundingClientRect().top : null;

    this.selectedId.set(id);
    this.mobileOpenId.set(id);

    // Keep the tapped header calm and anchored right where the user tapped
    // while the previous card gracefully folds closed over 520ms (ease-in-out).
    if (triggerEl && beforeTop !== null && typeof window !== 'undefined' && typeof requestAnimationFrame === 'function') {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const minSafeTop = 76; // Sticky navbar (62px) + 14px breathing room
      // Stay right where tapped unless tapped very low on screen (> 48% viewport height)
      const targetTop = Math.max(minSafeTop, Math.min(beforeTop, window.innerHeight * 0.48));
      const startTop = Math.max(minSafeTop, beforeTop);
      const durationMs = reduced ? 0 : 600;
      const startTime = performance.now();

      const onUserScrollIntent = () => this.stopScrollAnchor();
      window.addEventListener('touchstart', onUserScrollIntent, { passive: true, once: true });
      window.addEventListener('wheel', onUserScrollIntent, { passive: true, once: true });
      this.cancelAnchorListeners = () => {
        window.removeEventListener('touchstart', onUserScrollIntent);
        window.removeEventListener('wheel', onUserScrollIntent);
      };

      const step = (now: number) => {
        const progress = durationMs === 0 ? 1 : Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-in-out sine matching the calm CSS accordion curve
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
        const desiredTop = startTop + (targetTop - startTop) * eased;
        const currentTop = triggerEl.getBoundingClientRect().top;
        const delta = currentTop - desiredTop;

        if (Math.abs(delta) > 0.5) {
          window.scrollBy({ top: delta, behavior: 'instant' as ScrollBehavior });
        }

        if (progress < 1) {
          this.anchorRafId = requestAnimationFrame(step);
        } else {
          this.stopScrollAnchor();
        }
      };

      this.anchorRafId = requestAnimationFrame(step);
    }
  }

  private stopScrollAnchor(): void {
    if (this.anchorRafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.anchorRafId);
      this.anchorRafId = null;
    }
    if (this.cancelAnchorListeners) {
      this.cancelAnchorListeners();
      this.cancelAnchorListeners = null;
    }
  }

  stepService(delta: 1 | -1): void {
    const list = this.visibleServices();
    if (list.length <= 1) return;
    const current = this.activeVisiblePosition();
    const nextIdx = (current + delta + list.length) % list.length;
    const nextId = list[nextIdx].id;
    this.selectedId.set(nextId);
    this.scrollActiveTabIntoView(nextId);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    const list = this.visibleServices();
    if (!list.length) return;

    let nextIdx: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIdx = (index + 1) % list.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIdx = (index - 1 + list.length) % list.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = list.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const nextId = list[nextIdx].id;
      this.selectedId.set(nextId);
      const tabEl = this.railRef()?.nativeElement.querySelector<HTMLElement>(`#srv-tab-${nextId}`);
      tabEl?.focus();
    }
  }

  private scrollActiveTabIntoView(id: string): void {
    const rail = this.railRef()?.nativeElement;
    const tab = rail?.querySelector<HTMLElement>(`#srv-tab-${id}`);
    tab?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}
