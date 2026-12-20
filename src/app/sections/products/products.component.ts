import { Component, OnDestroy, computed, inject, output, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ProductSpec } from '../../core/i18n/translations.types';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

const PRODUCT_ICONS: Record<ProductSpec['id'], string> = {
  healthcare: 'shield',
  education: 'layers',
  zimmah: 'mic',
  travel: 'globe',
};

const PRODUCT_SHORT_TITLES: Record<ProductSpec['id'], { ar: string; en: string }> = {
  healthcare: { ar: 'المستشفيات والمختبرات', en: 'Hospital & Lab ERP' },
  education: { ar: 'نظام إدارة المدارس', en: 'School Management' },
  zimmah: { ar: 'ذمّة | Zimmah', en: 'Zimmah Finance App' },
  travel: { ar: 'السفريات والسياحة', en: 'Travel & Tourism' },
};

const PRODUCT_MOBILE_TABS: Record<ProductSpec['id'], { ar: string; en: string }> = {
  healthcare: { ar: 'الطبي', en: 'Medical' },
  education: { ar: 'المدارس', en: 'School' },
  zimmah: { ar: 'ذمّة', en: 'Zimmah' },
  travel: { ar: 'السفريات', en: 'Travel' },
};

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section id="products" class="qs-section qs-prod-showroom">
      <div class="qs-container">
        <!-- Centered Section Header -->
        <div class="qs-section-head" appReveal>
          <span class="qs-eyebrow">{{ lang.t().products.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().products.title }}</h2>
          <p class="qs-lead">{{ lang.t().products.lead }}</p>
        </div>

        <!-- Command Dock: 4-Product Interactive Switcher -->
        <div
          class="qs-prod-dock"
          role="tablist"
          [attr.aria-label]="lang.t().products.eyebrow"
          appReveal
          [revealDelay]="60"
        >
          @for (prod of products(); track prod.id; let i = $index) {
            <button
              type="button"
              role="tab"
              class="qs-prod-dock-btn"
              [id]="'prod-tab-' + prod.id"
              [class.is-active]="activeProduct().id === prod.id"
              [attr.aria-selected]="activeProduct().id === prod.id"
              [attr.aria-controls]="'prod-panel-' + prod.id"
              (click)="selectProduct(prod.id)"
              (keydown)="onDockKeydown($event, i)"
            >
              <span class="qs-prod-dock-ico">
                <app-icon [name]="productIcon(prod.id)" [size]="18" />
              </span>
              <span class="qs-prod-dock-copy">
                <small>{{ prod.badge }}</small>
                <strong>{{ dockTitle(prod.id) }}</strong>
              </span>
              <span class="qs-prod-dock-idx ltr-text">0{{ i + 1 }}</span>
            </button>
          }
        </div>

        <!-- Interactive Master Showroom Stage -->
        @if (activeProduct(); as prod) {
          <article
            class="qs-prod-stage"
            role="tabpanel"
            [id]="'prod-panel-' + prod.id"
            [attr.aria-labelledby]="'prod-tab-' + prod.id"
            appReveal
            [revealDelay]="110"
          >
            <!-- ZONE A: Interactive Live Device Theater -->
            <div class="qs-prod-theater">
              <div class="qs-prod-theater-dots" aria-hidden="true"></div>
              <div class="qs-prod-theater-glow" aria-hidden="true"></div>

              <!-- Theater Top Chrome -->
              <div class="qs-prod-theater-bar">
                <div class="qs-prod-theater-status">
                  <span class="qs-prod-live-badge">
                    <i></i>
                    {{ lang.t().products.livePreviewLabel }}
                  </span>
                  <span class="qs-prod-counter ltr-text">
                    0{{ activeProductIndex() + 1 }} / 0{{ products().length }}
                  </span>
                </div>

                <div class="qs-prod-theater-actions">
                  @if (hasDualPlatform()) {
                    <div class="qs-prod-platform-toggle" role="group">
                      <button
                        type="button"
                        [class.is-active]="eduPlatform() === 'web'"
                        (click)="setEduPlatform('web')"
                      >
                        <app-icon name="globe" [size]="13" />
                        <span>{{ lang.t().products.webViewLabel }}</span>
                      </button>
                      <button
                        type="button"
                        [class.is-active]="eduPlatform() === 'mobile'"
                        (click)="setEduPlatform('mobile')"
                      >
                        <app-icon name="smartphone" [size]="13" />
                        <span>{{ lang.t().products.mobileViewLabel }}</span>
                      </button>
                    </div>
                  }

                  <button
                    type="button"
                    class="qs-prod-expand-btn"
                    (click)="selected.emit(prod)"
                    [attr.aria-label]="lang.t().products.fullscreenLabel"
                  >
                    <app-icon name="sparkles" [size]="14" />
                    <span>{{ lang.t().products.fullscreenLabel }}</span>
                  </button>
                </div>
              </div>

              <!-- Interactive Device Viewport -->
              <div class="qs-prod-viewport">
                @if (activeScreen(); as screen) {
                  @if (screen.kind === 'web') {
                    <button
                      type="button"
                      class="qs-prod-web-wrap"
                      (click)="selected.emit(prod)"
                      [attr.aria-label]="screen.caption"
                    >
                      <div class="qs-win-frame qs-prod-win">
                        <div class="qs-win-bar qs-prod-win-bar">
                          <span class="qs-prod-win-dots"><i></i><i></i><i></i></span>
                          <span class="qs-prod-win-caption">{{ screen.caption }}</span>
                        </div>
                        <img
                          [src]="screen.src"
                          [alt]="screen.alt"
                          class="qs-prod-web-img"
                          loading="lazy"
                        />
                      </div>
                    </button>
                  } @else if (prod.id === 'zimmah') {
                    <div class="qs-prod-zimmah-combo">
                      <button
                        type="button"
                        class="qs-phone-frame qs-prod-phone-hero"
                        (click)="selected.emit(prod)"
                        [attr.aria-label]="screen.caption"
                      >
                        <img [src]="screen.src" [alt]="screen.alt" loading="lazy" />
                      </button>

                      <!-- Playable Interactive Voice Entry Playground -->
                      <div class="qs-voice-playground">
                        <div class="qs-voice-top">
                          <span class="qs-voice-tag">
                            <app-icon name="mic" [size]="14" />
                            <span>{{ prod.highlightLabel }}</span>
                          </span>
                          <span class="qs-voice-step ltr-text">
                            0{{ voiceSampleIndex() + 1 }} / 0{{ lang.t().products.voiceSamples.length }}
                          </span>
                        </div>

                        <div class="qs-voice-wave" [class.is-listening]="voiceListening()" aria-hidden="true">
                          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                        </div>

                        <p class="qs-voice-prompt">
                          @if (voiceListening()) {
                            {{ lang.t().products.voiceListening }}
                          } @else {
                            {{ currentVoiceSample().prompt }}
                          }
                        </p>

                        <div class="qs-voice-ledger" [class.is-pulse]="voiceJustConverted()">
                          <div class="qs-voice-ledger-head">
                            <span class="qs-voice-ok"><app-icon name="check" [size]="12" /></span>
                            <strong>{{ prod.voiceResultTitle }}</strong>
                          </div>
                          <div class="qs-voice-ledger-grid">
                            <span>{{ currentVoiceSample().account }}</span>
                            <strong class="ltr-text">{{ currentVoiceSample().amount }}</strong>
                            <em>{{ currentVoiceSample().kind }}</em>
                          </div>
                        </div>

                        <button
                          type="button"
                          class="qs-voice-trigger"
                          [disabled]="voiceListening()"
                          (click)="triggerVoiceDemo()"
                        >
                          <app-icon name="mic" [size]="15" />
                          <span>
                            {{ voicePlayed() ? lang.t().products.voiceNextBtn : lang.t().products.voiceTryBtn }}
                          </span>
                        </button>
                      </div>
                    </div>
                  } @else if (prod.id === 'travel') {
                    <div class="qs-prod-travel-combo">
                      <button
                        type="button"
                        class="qs-phone-frame qs-prod-phone-hero"
                        (click)="selected.emit(prod)"
                        [attr.aria-label]="screen.caption"
                      >
                        <img [src]="screen.src" [alt]="screen.alt" loading="lazy" />
                      </button>

                      <!-- Interactive Customer Request Tracker Simulation -->
                      <div class="qs-travel-sim">
                        <span class="qs-travel-sim-kicker">{{ lang.t().products.travelTrackerTitle }}</span>
                        <div class="qs-travel-steps">
                          @for (step of lang.t().products.travelTrackerSteps; track $index; let idx = $index) {
                            <button
                              type="button"
                              class="qs-travel-step"
                              [class.is-done]="idx <= travelStep()"
                              [class.is-current]="idx === travelStep()"
                              (click)="travelStep.set(idx)"
                            >
                              <span class="qs-travel-step-dot">
                                @if (idx <= travelStep()) {
                                  <app-icon name="check" [size]="11" />
                                } @else {
                                  <b class="ltr-text">{{ idx + 1 }}</b>
                                }
                              </span>
                              <span>{{ step }}</span>
                            </button>
                          }
                        </div>
                        <div class="qs-travel-progress" aria-hidden="true">
                          <span [style.width.%]="((travelStep() + 1) / lang.t().products.travelTrackerSteps.length) * 100"></span>
                        </div>
                      </div>
                    </div>
                  } @else {
                    <!-- Education Mobile Showcase -->
                    <div class="qs-prod-mobile-stage">
                      <button
                        type="button"
                        class="qs-phone-frame qs-prod-phone-hero"
                        (click)="selected.emit(prod)"
                        [attr.aria-label]="screen.caption"
                      >
                        <img [src]="screen.src" [alt]="screen.alt" loading="lazy" />
                      </button>
                    </div>
                  }
                }
              </div>

              <!-- Live Clickable Screen Switcher Filmstrip -->
              <div class="qs-prod-filmstrip">
                <div class="qs-prod-screen-pills" role="group" [attr.aria-label]="prod.title">
                  @for (img of visibleScreens(); track img.src; let idx = $index) {
                    <button
                      type="button"
                      class="qs-prod-screen-pill"
                      [class.is-active]="activeScreenIndex() === idx"
                      (click)="activeScreenIndex.set(idx)"
                    >
                      <span class="qs-prod-pill-num ltr-text">0{{ idx + 1 }}</span>
                      <span>{{ img.caption }}</span>
                    </button>
                  }
                </div>

                <div class="qs-prod-nav-arrows">
                  <button
                    type="button"
                    class="qs-prod-arrow-btn"
                    (click)="stepProduct(-1)"
                    [attr.aria-label]="lang.t().services.prevLabel"
                  >
                    <app-icon name="arrow" [size]="15" class="qs-prod-prev-ico" />
                  </button>
                  <button
                    type="button"
                    class="qs-prod-arrow-btn"
                    (click)="stepProduct(1)"
                    [attr.aria-label]="lang.t().services.nextLabel"
                  >
                    <app-icon name="arrow" [size]="15" class="qs-prod-next-ico" />
                  </button>
                </div>
              </div>
            </div>

            <!-- ZONE B: Clean Product Narrative & Interactive Capabilities -->
            <div class="qs-prod-details">
              <div class="qs-prod-details-head">
                <span class="qs-prod-sector-badge">{{ prod.badge }}</span>
                <h3 class="qs-prod-title">{{ prod.title }}</h3>
                <p class="qs-prod-sub">{{ prod.subtitle }}</p>
                <p class="qs-prod-summary">{{ prod.summary }}</p>
              </div>

              @if (prod.customerAppItems?.length) {
                <div class="qs-prod-cap-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    [class.is-active]="travelCapTab() === 'office'"
                    [attr.aria-selected]="travelCapTab() === 'office'"
                    (click)="travelCapTab.set('office')"
                  >
                    {{ lang.t().products.officeTabLabel }}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    [class.is-active]="travelCapTab() === 'customer'"
                    [attr.aria-selected]="travelCapTab() === 'customer'"
                    (click)="travelCapTab.set('customer')"
                  >
                    {{ lang.t().products.customerAppTabLabel }}
                  </button>
                </div>
              } @else {
                <span class="qs-prod-cap-label">{{ lang.t().products.capabilitiesHeading }}</span>
              }

              <ul class="qs-prod-caps">
                @for (cap of activeCapabilities(); track $index) {
                  <li>
                    <span class="qs-prod-cap-ico"><app-icon name="check" [size]="13" /></span>
                    <span>{{ cap }}</span>
                  </li>
                }
              </ul>

              <div class="qs-prod-cta-bar qs-mob-cta-grid">
                <a
                  href="#contact"
                  class="qs-btn qs-btn--accent"
                  (click)="inquire.emit(prod.title)"
                >
                  <span>{{ lang.t().products.inquireProduct }}</span>
                  <app-icon name="arrow" [size]="16" class="qs-prod-dir-arrow" />
                </a>
                <button
                  type="button"
                  class="qs-btn qs-btn--outline"
                  (click)="selected.emit(prod)"
                >
                  <span>{{ prod.ctaLabel }}</span>
                </button>
              </div>
            </div>
          </article>
        }
        <!-- Mobile-Native App-Style Showroom (<= 640px: Zero Clutter, 4-Tab Segmented Bar) -->
        @if (activeProduct(); as mProd) {
          <div class="qs-prod-mob-shell">
            <!-- Compact 4-Column Segmented Product Switcher (All 4 Visible at Once, Zero Cut-off) -->
            <div class="qs-prod-mob-tabs" role="tablist" [attr.aria-label]="lang.t().products.eyebrow">
              @for (item of products(); track item.id) {
                <button
                  type="button"
                  role="tab"
                  class="qs-prod-mob-tab"
                  [id]="'prod-mob-tab-' + item.id"
                  [class.is-active]="mProd.id === item.id"
                  [attr.aria-selected]="mProd.id === item.id"
                  (click)="selectProduct(item.id)"
                >
                  <span class="qs-prod-mob-tab-ico">
                    <app-icon [name]="productIcon(item.id)" [size]="16" />
                  </span>
                  <span>{{ mobileTabLabel(item.id) }}</span>
                </button>
              }
            </div>

            <!-- Single Clean Focal Mobile Product Card -->
            <article class="qs-prod-mob-card">
              <!-- Clean Media Theater -->
              <div class="qs-prod-mob-media">
                <div class="qs-prod-theater-dots" aria-hidden="true"></div>

                <!-- Minimal Floating Controls: Platform Switch (Education only) + Expand Button -->
                <div class="qs-prod-mob-bar">
                  @if (hasDualPlatform()) {
                    <div class="qs-prod-mob-plat" role="group">
                      <button
                        type="button"
                        [class.is-active]="eduPlatform() === 'web'"
                        (click)="setEduPlatform('web')"
                      >
                        {{ lang.isRtl() ? 'ويب' : 'Web' }}
                      </button>
                      <button
                        type="button"
                        [class.is-active]="eduPlatform() === 'mobile'"
                        (click)="setEduPlatform('mobile')"
                      >
                        {{ lang.isRtl() ? 'جوال' : 'App' }}
                      </button>
                    </div>
                  } @else {
                    <span class="qs-prod-mob-badge">{{ mProd.badge }}</span>
                  }

                  <button
                    type="button"
                    class="qs-prod-mob-zoom"
                    (click)="selected.emit(mProd)"
                    [attr.aria-label]="lang.t().products.fullscreenLabel"
                  >
                    <app-icon name="sparkles" [size]="13" />
                    <span>{{ lang.isRtl() ? 'معاينة' : 'Gallery' }}</span>
                  </button>
                </div>

                <!-- Swipeable Screen Carousel (Touch + Pointer Live Drag) -->
                @if (activeScreen(); as mScreen) {
                  <div
                    class="qs-prod-mob-stage"
                    (pointerdown)="onMobSwipeStart($event)"
                    (pointermove)="onMobSwipeMove($event)"
                    (pointerup)="onMobSwipeEnd($event)"
                    (pointercancel)="onMobSwipeCancel()"
                  >
                    <div
                      class="qs-prod-mob-track"
                      [class.is-dragging]="mobDragging()"
                      [style.transform]="mobTrackTransform()"
                    >
                      @for (slide of visibleScreens(); track slide.src) {
                        <div class="qs-prod-mob-slide">
                          @if (slide.kind === 'web') {
                            <button
                              type="button"
                              class="qs-prod-web-wrap"
                              (click)="onMobScreenClick(mProd)"
                              [attr.aria-label]="slide.caption"
                            >
                              <div class="qs-win-frame">
                                <div class="qs-win-bar qs-prod-win-bar">
                                  <span class="qs-prod-win-dots"><i></i><i></i><i></i></span>
                                  <span class="qs-prod-win-caption">{{ slide.caption }}</span>
                                </div>
                                <img
                                  [src]="slide.src"
                                  [alt]="slide.alt"
                                  class="qs-prod-mob-web-img"
                                  loading="lazy"
                                  draggable="false"
                                />
                              </div>
                            </button>
                          } @else {
                            <button
                              type="button"
                              class="qs-phone-frame qs-prod-mob-phone"
                              (click)="onMobScreenClick(mProd)"
                              [attr.aria-label]="slide.caption"
                            >
                              <img [src]="slide.src" [alt]="slide.alt" loading="lazy" draggable="false" />
                            </button>
                          }
                        </div>
                      }
                    </div>
                  </div>

                  <!-- Ultra-Slim Dot Pagination + Active Screen Caption -->
                  <div class="qs-prod-mob-pager">
                    <span class="qs-prod-mob-caption">{{ mScreen.caption }}</span>
                    <div class="qs-prod-mob-dots" role="group">
                      @for (img of visibleScreens(); track img.src; let idx = $index) {
                        <button
                          type="button"
                          class="qs-prod-mob-dot"
                          [class.is-active]="activeScreenIndex() === idx"
                          [attr.aria-label]="img.caption"
                          (click)="activeScreenIndex.set(idx)"
                        ></button>
                      }
                    </div>
                  </div>
                }

                <!-- Compact Interactive Micro-Widgets (Zimmah Voice / Travel Horizontal Tracker) -->
                @if (mProd.id === 'zimmah') {
                  <div class="qs-mob-voice-bar">
                    <div class="qs-mob-voice-info">
                      <span class="qs-mob-voice-quote">
                        @if (voiceListening()) {
                          {{ lang.t().products.voiceListening }}
                        } @else {
                          {{ currentVoiceSample().prompt }}
                        }
                      </span>
                      <span class="qs-mob-voice-res" [class.is-pulse]="voiceJustConverted()">
                        <app-icon name="check" [size]="11" />
                        <span>{{ currentVoiceSample().account }} ·</span>
                        <strong class="ltr-text">{{ currentVoiceSample().amount }}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      class="qs-mob-voice-btn"
                      [disabled]="voiceListening()"
                      (click)="triggerVoiceDemo()"
                      [attr.aria-label]="lang.t().products.voiceTryBtn"
                    >
                      <app-icon name="mic" [size]="16" />
                    </button>
                  </div>
                } @else if (mProd.id === 'travel') {
                  <div class="qs-mob-travel-bar">
                    <div class="qs-mob-travel-row">
                      @for (step of lang.t().products.travelTrackerSteps; track $index; let idx = $index) {
                        <button
                          type="button"
                          class="qs-mob-travel-pill"
                          [class.is-done]="idx <= travelStep()"
                          [class.is-current]="idx === travelStep()"
                          (click)="travelStep.set(idx)"
                        >
                          <span class="qs-mob-t-num ltr-text">{{ idx + 1 }}</span>
                          <span>{{ step }}</span>
                        </button>
                      }
                    </div>
                    <div class="qs-travel-progress" aria-hidden="true">
                      <span [style.width.%]="((travelStep() + 1) / lang.t().products.travelTrackerSteps.length) * 100"></span>
                    </div>
                  </div>
                }
              </div>

              <!-- Clean Product Info + Compact Expandable Capabilities -->
              <div class="qs-prod-mob-body">
                <h3 class="qs-prod-mob-title">{{ mProd.title }}</h3>
                <p class="qs-prod-mob-summary">{{ mProd.summary }}</p>

                @if (mProd.customerAppItems?.length) {
                  <div class="qs-prod-cap-tabs qs-prod-mob-captabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      [class.is-active]="travelCapTab() === 'office'"
                      (click)="travelCapTab.set('office'); mobileCapsExpanded.set(false)"
                    >
                      {{ lang.t().products.officeTabLabel }}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      [class.is-active]="travelCapTab() === 'customer'"
                      (click)="travelCapTab.set('customer'); mobileCapsExpanded.set(false)"
                    >
                      {{ lang.t().products.customerAppTabLabel }}
                    </button>
                  </div>
                }

                <ul class="qs-prod-mob-caps">
                  @for (cap of mobileVisibleCapabilities(); track $index) {
                    <li>
                      <span class="qs-prod-cap-ico"><app-icon name="check" [size]="11" /></span>
                      <span>{{ cap }}</span>
                    </li>
                  }
                </ul>

                @if (activeCapabilities().length > 4) {
                  <button
                    type="button"
                    class="qs-prod-mob-more"
                    (click)="mobileCapsExpanded.update(v => !v)"
                  >
                    @if (mobileCapsExpanded()) {
                      {{ lang.isRtl() ? 'عرض أقل' : 'Show less' }}
                    } @else {
                      {{ lang.isRtl() ? 'عرض كل الإمكانيات (+' + (activeCapabilities().length - 4) + ')' : 'Show all capabilities (+' + (activeCapabilities().length - 4) + ')' }}
                    }
                  </button>
                }

                <div class="qs-prod-mob-actions">
                  <a
                    href="#contact"
                    class="qs-btn qs-btn--accent qs-prod-mob-primary"
                    (click)="inquire.emit(mProd.title)"
                  >
                    <span>{{ lang.t().products.inquireProduct }}</span>
                    <app-icon name="arrow" [size]="15" class="qs-prod-dir-arrow" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        }
      </div>
    </section>
  `,
})
export class ProductsComponent implements OnDestroy {
  readonly lang = inject(LanguageService);
  readonly selected = output<ProductSpec>();
  readonly inquire = output<string>();

  readonly activeProductId = signal<ProductSpec['id']>('healthcare');
  readonly activeScreenIndex = signal(0);
  readonly eduPlatform = signal<'web' | 'mobile'>('web');
  readonly travelCapTab = signal<'office' | 'customer'>('office');
  readonly travelStep = signal(1);
  readonly mobileCapsExpanded = signal(false);

  readonly voiceSampleIndex = signal(0);
  readonly voiceListening = signal(false);
  readonly voicePlayed = signal(false);
  readonly voiceJustConverted = signal(false);

  // Mobile touch/pointer swipe state for fluid slide dragging
  readonly mobDragX = signal(0);
  readonly mobDragging = signal(false);
  private swipePointerId: number | null = null;
  private swipeStartX = 0;
  private swipeStartY = 0;
  private swipeStartTime = 0;
  private swipeLockedAxis: 'x' | 'y' | null = null;
  private suppressMobClick = false;
  private suppressClickTimer: ReturnType<typeof setTimeout> | null = null;

  private voiceTimer: ReturnType<typeof setTimeout> | null = null;
  private pulseTimer: ReturnType<typeof setTimeout> | null = null;

  readonly products = computed(() => this.lang.t().products.items);

  readonly activeProduct = computed(() => {
    const id = this.activeProductId();
    return this.products().find((p) => p.id === id) ?? this.products()[0];
  });

  readonly activeProductIndex = computed(() => {
    const id = this.activeProduct().id;
    return Math.max(
      0,
      this.products().findIndex((p) => p.id === id)
    );
  });

  readonly hasDualPlatform = computed(() => {
    const imgs = this.activeProduct().images;
    return imgs.some((i) => i.kind === 'web') && imgs.some((i) => i.kind === 'mobile');
  });

  readonly visibleScreens = computed(() => {
    const prod = this.activeProduct();
    if (!this.hasDualPlatform()) return prod.images;
    const mode = this.eduPlatform();
    const filtered = prod.images.filter((i) => i.kind === mode);
    return filtered.length ? filtered : prod.images;
  });

  readonly activeScreen = computed(() => {
    const list = this.visibleScreens();
    const idx = this.activeScreenIndex();
    return list[idx] ?? list[0];
  });

  readonly activeCapabilities = computed(() => {
    const prod = this.activeProduct();
    if (prod.customerAppItems?.length && this.travelCapTab() === 'customer') {
      return prod.customerAppItems;
    }
    return prod.capabilities;
  });

  readonly mobileVisibleCapabilities = computed(() => {
    const all = this.activeCapabilities();
    return this.mobileCapsExpanded() ? all : all.slice(0, 4);
  });

  readonly currentVoiceSample = computed(() => {
    const samples = this.lang.t().products.voiceSamples;
    return samples[this.voiceSampleIndex() % samples.length];
  });

  readonly mobTrackTransform = computed(() => {
    const idx = this.activeScreenIndex();
    const offsetPct = this.lang.isRtl() ? idx * 100 : -idx * 100;
    const dragPx = this.mobDragX();
    return `translate3d(calc(${offsetPct}% + ${dragPx}px), 0, 0)`;
  });

  ngOnDestroy(): void {
    this.clearVoiceTimers();
    if (this.suppressClickTimer !== null) {
      clearTimeout(this.suppressClickTimer);
      this.suppressClickTimer = null;
    }
  }

  productIcon(id: ProductSpec['id']): string {
    return PRODUCT_ICONS[id];
  }

  dockTitle(id: ProductSpec['id']): string {
    const entry = PRODUCT_SHORT_TITLES[id];
    return this.lang.isRtl() ? entry.ar : entry.en;
  }

  mobileTabLabel(id: ProductSpec['id']): string {
    const entry = PRODUCT_MOBILE_TABS[id];
    return this.lang.isRtl() ? entry.ar : entry.en;
  }

  selectProduct(id: ProductSpec['id']): void {
    this.onMobSwipeCancel();
    this.activeProductId.set(id);
    this.activeScreenIndex.set(0);
    this.mobileCapsExpanded.set(false);
    if (id === 'education') {
      this.eduPlatform.set('web');
    }
    if (id === 'travel') {
      this.travelCapTab.set('office');
    }
  }

  setEduPlatform(mode: 'web' | 'mobile'): void {
    this.onMobSwipeCancel();
    this.eduPlatform.set(mode);
    this.activeScreenIndex.set(0);
  }

  stepScreen(delta: 1 | -1): void {
    const count = this.visibleScreens().length;
    if (count <= 1) return;
    this.activeScreenIndex.update((i) => (i + delta + count) % count);
  }

  onMobSwipeStart(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (this.visibleScreens().length <= 1) return;

    this.swipePointerId = event.pointerId;
    this.swipeStartX = event.clientX;
    this.swipeStartY = event.clientY;
    this.swipeStartTime = Date.now();
    this.swipeLockedAxis = null;
    this.mobDragX.set(0);
    this.mobDragging.set(false);
  }

  onMobSwipeMove(event: PointerEvent): void {
    if (this.swipePointerId !== event.pointerId) return;

    const rawDx = event.clientX - this.swipeStartX;
    const rawDy = event.clientY - this.swipeStartY;

    if (this.swipeLockedAxis === null) {
      if (Math.abs(rawDx) < 7 && Math.abs(rawDy) < 7) return;
      if (Math.abs(rawDx) > Math.abs(rawDy) * 1.1) {
        this.swipeLockedAxis = 'x';
        this.mobDragging.set(true);
        try {
          (event.currentTarget as HTMLElement | null)?.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if capture is not available on this pointer type.
        }
      } else {
        this.swipeLockedAxis = 'y';
        this.swipePointerId = null;
        return;
      }
    }

    if (this.swipeLockedAxis !== 'x') return;

    const count = this.visibleScreens().length;
    const idx = this.activeScreenIndex();
    const isRtl = this.lang.isRtl();
    const movingNext = isRtl ? rawDx > 0 : rawDx < 0;
    const atBoundary = (movingNext && idx === count - 1) || (!movingNext && idx === 0);

    this.mobDragX.set(atBoundary ? rawDx * 0.36 : rawDx);
  }

  onMobSwipeEnd(event: PointerEvent): void {
    if (this.swipePointerId !== event.pointerId) return;

    const wasHorizontal = this.swipeLockedAxis === 'x';
    const rawDx = event.clientX - this.swipeStartX;
    const elapsed = Math.max(1, Date.now() - this.swipeStartTime);
    const velocity = Math.abs(rawDx) / elapsed;

    this.swipePointerId = null;
    this.swipeLockedAxis = null;
    this.mobDragging.set(false);
    this.mobDragX.set(0);

    if (!wasHorizontal) return;

    // Prevent the trailing click from opening the full-screen modal after a swipe
    if (Math.abs(rawDx) > 10) {
      this.suppressMobClick = true;
      if (this.suppressClickTimer !== null) clearTimeout(this.suppressClickTimer);
      this.suppressClickTimer = setTimeout(() => {
        this.suppressMobClick = false;
        this.suppressClickTimer = null;
      }, 120);
    }

    const shouldStep = Math.abs(rawDx) >= 38 || (Math.abs(rawDx) >= 20 && velocity >= 0.3);
    if (shouldStep) {
      const isRtl = this.lang.isRtl();
      const delta: 1 | -1 = isRtl ? (rawDx > 0 ? 1 : -1) : rawDx < 0 ? 1 : -1;
      this.stepScreen(delta);
    }
  }

  onMobSwipeCancel(): void {
    this.swipePointerId = null;
    this.swipeLockedAxis = null;
    this.mobDragging.set(false);
    this.mobDragX.set(0);
  }

  onMobScreenClick(prod: ProductSpec): void {
    if (this.suppressMobClick) {
      this.suppressMobClick = false;
      return;
    }
    this.selected.emit(prod);
  }

  stepProduct(delta: 1 | -1): void {
    const list = this.products();
    const nextIdx = (this.activeProductIndex() + delta + list.length) % list.length;
    this.selectProduct(list[nextIdx].id);
  }

  onDockKeydown(event: KeyboardEvent, index: number): void {
    const list = this.products();
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (index + 1) % list.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (index - 1 + list.length) % list.length;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      this.selectProduct(list[nextIdx].id);
    }
  }

  triggerVoiceDemo(): void {
    if (this.voiceListening()) return;
    this.clearVoiceTimers();
    this.voiceListening.set(true);
    this.voiceJustConverted.set(false);

    this.voiceTimer = setTimeout(() => {
      if (this.voicePlayed()) {
        const count = this.lang.t().products.voiceSamples.length;
        this.voiceSampleIndex.update((i) => (i + 1) % count);
      }
      this.voicePlayed.set(true);
      this.voiceListening.set(false);
      this.voiceJustConverted.set(true);

      this.pulseTimer = setTimeout(() => {
        this.voiceJustConverted.set(false);
      }, 650);
    }, 850);
  }

  private clearVoiceTimers(): void {
    if (this.voiceTimer !== null) {
      clearTimeout(this.voiceTimer);
      this.voiceTimer = null;
    }
    if (this.pulseTimer !== null) {
      clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
  }
}
