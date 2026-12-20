import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { IconComponent } from '../../shared/components/icon.component';

const HERO_TAB_ICONS: Record<string, string> = {
  healthcare: 'shield',
  education: 'layers',
  zimmah: 'mic',
  travel: 'globe',
};

const HERO_MOBILE_LABELS: Record<string, { ar: string; en: string }> = {
  healthcare: { ar: 'الطبي', en: 'Medical' },
  education: { ar: 'المدارس', en: 'School' },
  zimmah: { ar: 'ذمّة', en: 'Zimmah' },
  travel: { ar: 'السفريات', en: 'Travel' },
};

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="home" class="qs-hero">
      <!-- Signature Quick Soft Brand Motion Backdrop (Q-Orbit + Rising Pixels + Copper Summit Ridge) -->
      <div class="qs-hero-backdrop" aria-hidden="true">
        <div class="qs-hero-grid"></div>
        <div class="qs-hero-aura"></div>

        <svg
          class="qs-hero-brand-svg"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="qsHeroCopperGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#D4882A" stop-opacity="0" />
              <stop offset="50%" stop-color="#F4C98A" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#D4882A" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="qsHeroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F4C98A" stop-opacity="0.65" />
              <stop offset="55%" stop-color="#D4882A" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04" />
            </linearGradient>
            <linearGradient id="qsHeroRidgeFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#D4882A" stop-opacity="0.11" />
              <stop offset="100%" stop-color="#D4882A" stop-opacity="0" />
            </linearGradient>
          </defs>

          <!-- Concentric Q-Orbit Architectural Compass centered behind headline -->
          <g transform="translate(720, 232)">
            <circle r="295" stroke="rgba(255,255,255,0.045)" stroke-width="1" />
            <circle
              class="qs-hero-orbit-dashed"
              r="242"
              stroke="rgba(212,136,42,0.18)"
              stroke-width="1.2"
              stroke-dasharray="4 11"
            />
            <circle
              class="qs-hero-orbit-arc"
              r="242"
              stroke="url(#qsHeroRingGrad)"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle r="176" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
            <circle
              class="qs-hero-orbit-arc--inner"
              r="176"
              stroke="rgba(244,201,138,0.34)"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </g>

          <!-- Floating Brand Pixels Constellation (exact rounded-square geometry of logo pixels) -->
          <g fill="#D4882A">
            <rect class="qs-hero-float-px" x="156" y="132" width="16" height="16" rx="3.5" fill-opacity="0.34" />
            <rect class="qs-hero-float-px qs-hero-float-px--2" x="182" y="108" width="11" height="11" rx="2.5" fill="#FFFFFF" fill-opacity="0.22" />
            <rect class="qs-hero-float-px qs-hero-float-px--3" x="128" y="164" width="12" height="12" rx="2.5" fill="#F4C98A" fill-opacity="0.28" />

            <rect class="qs-hero-float-px qs-hero-float-px--4" x="1256" y="124" width="17" height="17" rx="3.5" fill-opacity="0.32" />
            <rect class="qs-hero-float-px qs-hero-float-px--5" x="1284" y="152" width="11" height="11" rx="2.5" fill="#FFFFFF" fill-opacity="0.24" />
            <rect class="qs-hero-float-px qs-hero-float-px--6" x="1232" y="156" width="10" height="10" rx="2.5" fill="#F4C98A" fill-opacity="0.26" />
          </g>

          <!-- Living Burnished Copper Summit Ridge Silhouette -->
          <path
            d="M 0,470 L 210,470 L 385,378 L 495,418 L 668,286 L 832,438 L 986,356 L 1142,434 L 1440,434 L 1440,760 L 0,760 Z"
            fill="url(#qsHeroRidgeFill)"
          />
          <path
            d="M 0,470 L 210,470 L 385,378 L 495,418 L 668,286 L 832,438 L 986,356 L 1142,434 L 1440,434"
            stroke="rgba(212,136,42,0.22)"
            stroke-width="1.35"
            stroke-linejoin="round"
          />
          <path
            class="qs-hero-ridge-beam"
            d="M 0,470 L 210,470 L 385,378 L 495,418 L 668,286 L 832,438 L 986,356 L 1142,434 L 1440,434"
            stroke="url(#qsHeroCopperGrad)"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div class="qs-container qs-hero-inner">
        <!-- Editorial Brand Core -->
        <div class="qs-hero-copy">
          <div class="qs-hero-eyebrow">
            <span class="qs-hero-px-matrix" aria-hidden="true">
              <i></i><i></i><i></i><i></i>
            </span>
            <span>{{ lang.t().hero.eyebrow }}</span>
          </div>

          <h1 class="qs-hero-title">{{ lang.t().hero.headline }}</h1>
          <p class="qs-hero-sub">{{ lang.t().hero.subheadline }}</p>

          <div class="qs-hero-actions qs-mob-cta-grid">
            <a href="#products" class="qs-btn qs-btn--accent qs-hero-cta-primary">
              <span>{{ lang.t().hero.primaryCta }}</span>
              <app-icon name="arrow" [size]="17" class="qs-hero-dir-arrow" />
            </a>
            <a href="#contact" class="qs-btn qs-btn--ghost-dark qs-hero-cta-secondary">
              <span>{{ lang.t().hero.secondaryCta }}</span>
            </a>
          </div>

          <!-- Animated Official Quick Soft Emblem Signature Crest -->
          <div class="qs-hero-crest">
            <svg
              class="qs-hero-emblem"
              viewBox="0 0 192 192"
              width="26"
              height="26"
              aria-hidden="true"
            >
              <g transform="translate(3.5, 6.5)">
                <defs>
                  <mask id="qs_hero_emblem_mask">
                    <rect x="0" y="0" width="200" height="184" fill="white" />
                    <polygon points="10,10 88,10 88,52 54,88 10,88" fill="black" />
                    <path
                      d="M 32,140 L 62,108 L 80,124 L 106,86 L 172,162 L 138,162 L 106,120 L 82,146 L 62,130 L 44,152 Z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <circle
                  cx="90"
                  cy="92"
                  r="59"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="22"
                  mask="url(#qs_hero_emblem_mask)"
                />
                <rect class="qs-emblem-px qs-emblem-px--1" x="61" y="23" width="21" height="21" rx="3.5" fill="#FFFFFF" />
                <rect class="qs-emblem-px qs-emblem-px--2" x="37" y="39" width="20" height="20" rx="3.5" fill="#FFFFFF" />
                <rect class="qs-emblem-px qs-emblem-px--3" x="22" y="63" width="21" height="20" rx="3.5" fill="#FFFFFF" />
                <rect class="qs-emblem-px qs-emblem-px--4" x="61" y="49" width="12" height="12" rx="2" fill="#F4C98A" />
                <path
                  class="qs-emblem-peak"
                  d="M 38,136 L 61,111 Q 63.5,108.5 66,111 L 78,122 L 103,89 Q 106,85.5 109,89 L 164,156 L 145,156 L 106,108 L 82,136 Q 79.5,138.5 77,136 L 63.5,123.5 L 51,136 Z"
                  fill="#D4882A"
                />
              </g>
            </svg>
            <span>{{ lang.t().hero.philosophyLabel }}</span>
          </div>
        </div>

        <!-- Floating Precision Product Command Stage -->
        <div
          class="qs-hero-stage"
          [class.is-paused]="stagePaused()"
          (mouseenter)="stagePaused.set(true)"
          (mouseleave)="stagePaused.set(false)"
        >
          <div class="qs-hero-frame">
            <div class="qs-hero-stage-bar">
              <div class="qs-hero-tabs" role="tablist" [attr.aria-label]="lang.t().hero.stageLabel">
                @for (tab of lang.t().hero.stageTabs; track tab.id) {
                  <button
                    type="button"
                    role="tab"
                    class="qs-hero-tab"
                    [class.is-active]="activeTab() === tab.id"
                    [attr.aria-selected]="activeTab() === tab.id"
                    (click)="selectTab(tab.id)"
                  >
                    <span class="qs-hero-tab-ico">
                      <app-icon [name]="tabIcon(tab.id)" [size]="14" />
                    </span>
                    <span class="qs-hero-tab-full">{{ tab.label }}</span>
                    <span class="qs-hero-tab-short">{{ mobileTabLabel(tab.id, tab.label) }}</span>
                    @if (activeTab() === tab.id && autoPlayEnabled()) {
                      <span class="qs-hero-tab-progress" aria-hidden="true"></span>
                    }
                  </button>
                }
              </div>
            </div>

            <div
              class="qs-hero-viewport"
              (pointerdown)="onStageSwipeStart($event)"
              (pointerup)="onStageSwipeEnd($event)"
            >
              @if (activeProduct(); as prod) {
                <div class="qs-hero-stage-meta">
                  <div class="qs-hero-meta-main">
                    <span class="qs-hero-badge">{{ prod.badge }}</span>
                    <strong class="qs-hero-prod-name">{{ prod.title }}</strong>
                  </div>
                  <span class="qs-hero-step-pill ltr-text">
                    0{{ activeTabIndex() + 1 }} / 0{{ lang.t().hero.stageTabs.length }}
                  </span>
                </div>

                @for (item of [prod]; track item.id) {
                  <div class="qs-hero-device-stage">
                    @if (item.images[0].kind === 'web') {
                      <div class="qs-win-frame">
                        <div class="qs-win-bar qs-hero-win-bar">
                          <span class="qs-hero-win-dots"><i></i><i></i><i></i></span>
                          <span class="qs-hero-win-label">{{ item.images[0].caption }}</span>
                        </div>
                        <img
                          [src]="item.images[0].src"
                          [alt]="item.images[0].alt"
                          class="qs-hero-browser-img"
                          width="1280"
                          height="608"
                          draggable="false"
                        />
                      </div>
                    } @else {
                      <div class="qs-hero-mobile-pair">
                        @for (img of item.images.slice(0, 2); track img.src; let i = $index) {
                          <div class="qs-hero-phone" [class.qs-hero-phone--offset]="i === 1">
                            <img
                              [src]="img.src"
                              [alt]="img.alt"
                              width="360"
                              height="720"
                              draggable="false"
                            />
                          </div>
                        }
                      </div>
                    }
                  </div>
                }

                <div class="qs-hero-stage-foot">
                  <div class="qs-hero-dots" role="group">
                    @for (tab of lang.t().hero.stageTabs; track tab.id) {
                      <button
                        type="button"
                        [class.is-active]="activeTab() === tab.id"
                        [attr.aria-label]="tab.label"
                        (click)="selectTab(tab.id)"
                      ></button>
                    }
                  </div>
                  <a href="#products" class="qs-hero-explore-link">
                    <span>{{ lang.isRtl() ? 'استعراض كامل التفاصيل' : 'Explore full details' }}</span>
                    <app-icon name="arrow" [size]="13" class="qs-hero-dir-arrow" />
                  </a>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly activeTab = signal<string>('healthcare');
  readonly stagePaused = signal(false);
  readonly autoPlayEnabled = signal(true);

  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private swipeStartX: number | null = null;
  private swipeStartY = 0;

  readonly activeTabIndex = computed(() => {
    const tabs = this.lang.t().hero.stageTabs;
    return Math.max(
      0,
      tabs.findIndex((t) => t.id === this.activeTab())
    );
  });

  readonly activeProduct = computed(() => {
    const id = this.activeTab();
    return this.lang.t().products.items.find((p) => p.id === id) ?? this.lang.t().products.items[0];
  });

  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.autoPlayEnabled.set(false);
      return;
    }
    this.startAutoCycle();
  }

  ngOnDestroy(): void {
    this.stopAutoCycle();
  }

  tabIcon(id: string): string {
    return HERO_TAB_ICONS[id] ?? 'layers';
  }

  mobileTabLabel(id: string, fallback: string): string {
    const short = HERO_MOBILE_LABELS[id];
    return short ? (this.lang.isRtl() ? short.ar : short.en) : fallback;
  }

  selectTab(id: string): void {
    this.activeTab.set(id);
    if (this.autoPlayEnabled()) {
      this.restartAutoCycle();
    }
  }

  onStageSwipeStart(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    this.swipeStartX = event.clientX;
    this.swipeStartY = event.clientY;
  }

  onStageSwipeEnd(event: PointerEvent): void {
    if (this.swipeStartX === null) return;
    const dx = event.clientX - this.swipeStartX;
    const dy = event.clientY - this.swipeStartY;
    this.swipeStartX = null;

    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      const tabs = this.lang.t().hero.stageTabs;
      const isRtl = this.lang.isRtl();
      const delta = isRtl ? (dx > 0 ? 1 : -1) : dx < 0 ? 1 : -1;
      const nextIdx = (this.activeTabIndex() + delta + tabs.length) % tabs.length;
      this.selectTab(tabs[nextIdx].id);
    }
  }

  private startAutoCycle(): void {
    this.stopAutoCycle();
    this.autoTimer = setInterval(() => {
      if (this.stagePaused()) return;
      const tabs = this.lang.t().hero.stageTabs;
      const nextIdx = (this.activeTabIndex() + 1) % tabs.length;
      this.activeTab.set(tabs[nextIdx].id);
    }, 6000);
  }

  private restartAutoCycle(): void {
    this.startAutoCycle();
  }

  private stopAutoCycle(): void {
    if (this.autoTimer !== null) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
