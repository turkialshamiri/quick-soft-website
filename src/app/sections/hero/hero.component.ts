import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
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

const DWELL_MS = 5100;
const BRIDGE_MS = 920;
const MANUAL_GLIDE_MS = 720;

interface BayBox {
  topL: number;
  topR: number;
  botL: number;
  botR: number;
}

interface RibbonGeometry {
  viewBox: string;
  pathD: string;
  totalLen: number;
  yTop: number;
  yBot: number;
  segments: ReadonlyArray<readonly [number, number]>;
  bays: ReadonlyArray<BayBox>;
}

function buildBayPath(box: BayBox, yTop: number, yBot: number): string {
  const midL = (box.topL + box.botL) / 2;
  const midR = (box.topR + box.botR) / 2;
  return (
    `M ${box.topL.toFixed(1)},${yTop} ` +
    `L ${box.topR.toFixed(1)},${yTop} ` +
    `C ${midR.toFixed(1)},${yTop} ${midR.toFixed(1)},${yBot} ${box.botR.toFixed(1)},${yBot} ` +
    `L ${box.botL.toFixed(1)},${yBot} ` +
    `C ${midL.toFixed(1)},${yBot} ${midL.toFixed(1)},${yTop} ${box.topL.toFixed(1)},${yTop} Z`
  );
}

/**
 * Computes an exact 1:1 screen-pixel continuous alternating wave path across the 4 tabs:
 * Tab 0 (bottom) -> smooth S-rise -> Tab 1 (top) -> smooth S-drop -> Tab 2 (bottom) -> smooth S-rise -> Tab 3 (top),
 * plus the 4 sculpted trapezoid-wave bay polygons that conform seamlessly to the exact S-curves.
 */
function buildRibbonGeometry(width: number, height: number): RibbonGeometry {
  const w = Math.max(240, Math.round(width));
  const h = Math.max(32, Math.round(height));
  const padX = Math.max(6, Math.min(12, Math.round(w * 0.015)));
  const yTop = 2.5;
  const yBot = h - 2.5;
  const col = w / 4;
  const curveHalf = Math.min(18, Math.max(11, col * 0.14));

  const x0Start = padX;
  const x0End = col - curveHalf;
  const x1Start = col + curveHalf;
  const x1End = col * 2 - curveHalf;
  const x2Start = col * 2 + curveHalf;
  const x2End = col * 3 - curveHalf;
  const x3Start = col * 3 + curveHalf;
  const x3End = w - padX;

  const pathD = [
    `M ${x0Start},${yBot}`,
    `L ${x0End},${yBot}`,
    `C ${col},${yBot} ${col},${yTop} ${x1Start},${yTop}`,
    `L ${x1End},${yTop}`,
    `C ${col * 2},${yTop} ${col * 2},${yBot} ${x2Start},${yBot}`,
    `L ${x2End},${yBot}`,
    `C ${col * 3},${yBot} ${col * 3},${yTop} ${x3Start},${yTop}`,
    `L ${x3End},${yTop}`,
  ].join(' ');

  // Accurate cubic S-curve arc length (dx = 2 * curveHalf, dy = yBot - yTop) via 12-step chord sum
  const dy = yBot - yTop;
  const dx = curveHalf * 2;
  let curveLen = 0;
  let prevX = 0;
  let prevY = 0;
  const steps = 12;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const cx = 3 * mt * mt * t * (dx / 2) + 3 * mt * t * t * (dx / 2) + t * t * t * dx;
    const cy = 3 * mt * t * t * dy + t * t * t * dy;
    curveLen += Math.hypot(cx - prevX, cy - prevY);
    prevX = cx;
    prevY = cy;
  }

  const s0 = x0End - x0Start;
  const s1 = x1End - x1Start;
  const s2 = x2End - x2Start;
  const s3 = x3End - x3Start;

  const seg0: readonly [number, number] = [0, s0];
  const seg1Start = s0 + curveLen;
  const seg1: readonly [number, number] = [seg1Start, seg1Start + s1];
  const seg2Start = seg1[1] + curveLen;
  const seg2: readonly [number, number] = [seg2Start, seg2Start + s2];
  const seg3Start = seg2[1] + curveLen;
  const seg3: readonly [number, number] = [seg3Start, seg3Start + s3];

  // Exact wave-contoured fill bays matching the S-curves (Valley -> Arch -> Valley -> Arch)
  const bays: ReadonlyArray<BayBox> = [
    { topL: 0, topR: x1Start, botL: 0, botR: x0End },
    { topL: x1Start, topR: x1End, botL: x0End, botR: x2Start },
    { topL: x1End, topR: x3Start, botL: x2Start, botR: x2End },
    { topL: x3Start, topR: w, botL: x2End, botR: w },
  ];

  return {
    viewBox: `0 0 ${w} ${h}`,
    pathD,
    totalLen: seg3[1],
    yTop,
    yBot,
    segments: [seg0, seg1, seg2, seg3],
    bays,
  };
}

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
              <div #tabsEl class="qs-hero-tabs" role="tablist" [attr.aria-label]="lang.t().hero.stageLabel">
                <!-- Sculpted Liquid-Morphing Copper Bay Fill (Hugs the Exact Wave S-Curves) -->
                <svg
                  class="qs-hero-bay-svg"
                  [attr.viewBox]="ribbonGeom().viewBox"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="qsHeroBayGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#E19434" stop-opacity="0.96" />
                      <stop offset="100%" stop-color="#B96C15" stop-opacity="0.94" />
                    </linearGradient>
                  </defs>
                  <path #bayFillEl class="qs-hero-bay-fill" [attr.d]="initialBayPath()" />
                  <path #bayRimEl class="qs-hero-bay-rim" [attr.d]="initialBayPath()" />
                </svg>

                <!-- Continuous Serpentine Luminous Wave Ribbon (Exact 1:1 Pixel SVG Geometry) -->
                <svg
                  class="qs-hero-ribbon-svg"
                  [attr.viewBox]="ribbonGeom().viewBox"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="qsHeroRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#D4882A" />
                      <stop offset="50%" stop-color="#FFE2B3" />
                      <stop offset="100%" stop-color="#FFFFFF" />
                    </linearGradient>
                  </defs>
                  <path
                    class="qs-hero-ribbon-track"
                    [attr.d]="ribbonGeom().pathD"
                  />
                  <path
                    #ribbonGlowEl
                    class="qs-hero-ribbon-glow"
                    [attr.d]="ribbonGeom().pathD"
                  />
                  <path
                    #ribbonCoreEl
                    class="qs-hero-ribbon-core"
                    [attr.d]="ribbonGeom().pathD"
                  />
                </svg>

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
                  </button>
                }
              </div>
            </div>

            <div
              class="qs-hero-viewport"
              (pointerdown)="onStageSwipeStart($event)"
              (pointerup)="onStageSwipeEnd($event)"
            >
              <!-- Smooth Cross-Dissolve Metadata Header -->
              <div class="qs-hero-stage-meta">
                <div class="qs-hero-meta-main">
                  @for (prod of lang.t().products.items; track prod.id) {
                    <div class="qs-hero-meta-item" [class.is-active]="activeTab() === prod.id">
                      <span class="qs-hero-badge">{{ prod.badge }}</span>
                      <strong class="qs-hero-prod-name">{{ prod.title }}</strong>
                    </div>
                  }
                </div>
                <span class="qs-hero-step-pill ltr-text">
                  0{{ activeTabIndex() + 1 }} / 0{{ lang.t().hero.stageTabs.length }}
                </span>
              </div>

              <!-- Layered Smooth Cross-Dissolve Showcase Deck (Zero Hard Cuts) -->
              <div class="qs-hero-deck">
                @for (item of lang.t().products.items; track item.id) {
                  <div
                    class="qs-hero-device-slide"
                    [class.is-active]="activeTab() === item.id"
                    [attr.aria-hidden]="activeTab() !== item.id"
                  >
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
              </div>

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
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly lang = inject(LanguageService);
  private readonly zone = inject(NgZone);

  readonly ribbonGeom = signal<RibbonGeometry>(buildRibbonGeometry(400, 44));

  readonly activeTab = signal<string>('healthcare');
  readonly stagePaused = signal(false);
  readonly autoPlayEnabled = signal(true);

  private readonly tabsRef = viewChild<ElementRef<HTMLElement>>('tabsEl');
  private readonly bayFillRef = viewChild<ElementRef<SVGPathElement>>('bayFillEl');
  private readonly bayRimRef = viewChild<ElementRef<SVGPathElement>>('bayRimEl');
  private readonly ribbonGlowRef = viewChild<ElementRef<SVGPathElement>>('ribbonGlowEl');
  private readonly ribbonCoreRef = viewChild<ElementRef<SVGPathElement>>('ribbonCoreEl');

  private resizeObserver: ResizeObserver | null = null;
  private rafId: number | null = null;
  private lastFrameTs = 0;
  private ribbonPhase: 'dwell' | 'bridge' | 'manual' = 'dwell';
  private phaseElapsed = 0;
  private currentIdx = 0;
  private targetIdx = 1;
  private tabSwitchedInBridge = false;
  private currentHead = 12;
  private currentTail = 0;
  private manualFromHead = 12;
  private manualFromTail = 0;
  private curBay: BayBox = this.ribbonGeom().bays[0];
  private manualFromBay: BayBox = this.ribbonGeom().bays[0];

  private swipeStartX: number | null = null;
  private swipeStartY = 0;

  readonly activeTabIndex = computed(() => {
    const tabs = this.lang.t().hero.stageTabs;
    return Math.max(
      0,
      tabs.findIndex((t) => t.id === this.activeTab())
    );
  });

  readonly initialBayPath = computed(() => {
    const geom = this.ribbonGeom();
    const bay = geom.bays[this.activeTabIndex()] ?? geom.bays[0];
    return buildBayPath(bay, geom.yTop, geom.yBot);
  });

  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.autoPlayEnabled.set(false);
    }
  }

  ngAfterViewInit(): void {
    this.syncRibbonGeometry();

    const tabsEl = this.tabsRef()?.nativeElement;
    if (tabsEl && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.syncRibbonGeometry();
      });
      this.resizeObserver.observe(tabsEl);
    }

    const geom = this.ribbonGeom();
    const [segStart, segEnd] = geom.segments[0];
    this.curBay = { ...geom.bays[0] };
    this.applyBayBox(this.curBay);

    if (!this.autoPlayEnabled()) {
      this.applyRibbonStroke(segStart, segEnd, 1);
      return;
    }

    this.currentTail = segStart;
    this.currentHead = segStart + 12;
    this.applyRibbonStroke(this.currentTail, this.currentHead, 1);
    this.startRibbonLoop();
  }

  ngOnDestroy(): void {
    this.stopRibbonLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  private syncRibbonGeometry(): void {
    const el = this.tabsRef()?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 120 || rect.height < 20) return;
    const next = buildRibbonGeometry(rect.width, rect.height);
    if (next.viewBox !== this.ribbonGeom().viewBox) {
      this.ribbonGeom.set(next);
      const activeIdx = this.activeTabIndex();
      this.currentIdx = activeIdx;
      const [segStart, segEnd] = next.segments[activeIdx] ?? next.segments[0];
      this.curBay = { ...(next.bays[activeIdx] ?? next.bays[0]) };
      this.applyBayBox(this.curBay);

      if (!this.autoPlayEnabled()) {
        this.applyRibbonStroke(segStart, segEnd, 1);
      } else {
        this.ribbonPhase = 'dwell';
        this.phaseElapsed = 0;
        this.currentTail = segStart;
        this.currentHead = Math.min(segEnd, segStart + 14);
        this.applyRibbonStroke(this.currentTail, this.currentHead, 1);
      }
    }
  }

  tabIcon(id: string): string {
    return HERO_TAB_ICONS[id] ?? 'layers';
  }

  mobileTabLabel(id: string, fallback: string): string {
    const short = HERO_MOBILE_LABELS[id];
    return short ? (this.lang.isRtl() ? short.ar : short.en) : fallback;
  }

  selectTab(id: string): void {
    const tabs = this.lang.t().hero.stageTabs;
    const nextIdx = tabs.findIndex((t) => t.id === id);
    if (nextIdx < 0) return;

    this.activeTab.set(id);
    const geom = this.ribbonGeom();

    if (!this.autoPlayEnabled()) {
      const [segStart, segEnd] = geom.segments[nextIdx];
      this.currentIdx = nextIdx;
      this.curBay = { ...geom.bays[nextIdx] };
      this.applyBayBox(this.curBay);
      this.applyRibbonStroke(segStart, segEnd, 1);
      return;
    }

    // Launch a smooth liquid-ribbon glide & sculpted bay morph along the wave track
    this.manualFromTail = this.currentTail;
    this.manualFromHead = this.currentHead;
    this.manualFromBay = { ...this.curBay };
    this.targetIdx = nextIdx;
    this.ribbonPhase = 'manual';
    this.phaseElapsed = 0;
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

  private startRibbonLoop(): void {
    if (typeof requestAnimationFrame !== 'function') return;
    this.stopRibbonLoop();
    this.lastFrameTs = performance.now();

    this.zone.runOutsideAngular(() => {
      const tick = (now: number) => {
        const dt = Math.min(64, Math.max(0, now - this.lastFrameTs));
        this.lastFrameTs = now;

        if (!this.stagePaused() || this.ribbonPhase !== 'dwell') {
          this.advanceRibbon(dt);
        }

        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    });
  }

  private stopRibbonLoop(): void {
    if (this.rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private advanceRibbon(dt: number): void {
    this.phaseElapsed += dt;
    const geom = this.ribbonGeom();
    const segments = geom.segments;

    if (this.ribbonPhase === 'dwell') {
      const [segStart, segEnd] = segments[this.currentIdx];
      const p = Math.min(1, this.phaseElapsed / DWELL_MS);
      const smoothP = p < 0.9 ? (p / 0.9) * 0.94 : 0.94 + ((p - 0.9) / 0.1) * 0.06;
      this.currentTail = segStart;
      this.currentHead = segStart + Math.max(12, (segEnd - segStart) * smoothP);
      this.applyRibbonStroke(this.currentTail, this.currentHead, 1);

      if (p >= 1) {
        this.ribbonPhase = 'bridge';
        this.phaseElapsed = 0;
        this.targetIdx = (this.currentIdx + 1) % segments.length;
        this.tabSwitchedInBridge = false;
      }
      return;
    }

    if (this.ribbonPhase === 'bridge') {
      const p = Math.min(1, this.phaseElapsed / BRIDGE_MS);
      const eased = this.easeInOutCubic(p);
      const [fromStart, fromEnd] = segments[this.currentIdx];
      const [toStart] = segments[this.targetIdx];

      // Morph sculpted copper bay smoothly from Valley <-> Arch in lockstep with the wave ribbon
      const bayP = this.easeInOutCubic(Math.max(0, Math.min(1, (p - 0.12) / 0.82)));
      this.curBay = this.lerpBay(geom.bays[this.currentIdx], geom.bays[this.targetIdx], bayP);
      this.applyBayBox(this.curBay);

      // Trigger the product cross-dissolve smoothly mid-arch
      if (!this.tabSwitchedInBridge && p >= 0.36) {
        this.tabSwitchedInBridge = true;
        const tabs = this.lang.t().hero.stageTabs;
        const nextId = tabs[this.targetIdx]?.id;
        if (nextId) {
          this.zone.run(() => this.activeTab.set(nextId));
        }
      }

      if (this.targetIdx > this.currentIdx) {
        // Forward S-curve rise (bottom -> top) or drop (top -> bottom) seamlessly along the continuous rail
        const headP = this.easeInOutCubic(Math.min(1, p * 1.18));
        const tailP = this.easeInOutCubic(Math.max(0, (p - 0.14) / 0.86));
        this.currentHead = fromEnd + (toStart + 20 - fromEnd) * headP;
        this.currentTail = fromStart + (toStart - fromStart) * tailP;
        this.applyRibbonStroke(this.currentTail, this.currentHead, 1);
      } else {
        // Graceful luminous return from Tab 4 (top) back across the wave to Tab 1 (bottom)
        const cometLen = Math.max(36, geom.totalLen * 0.08);
        const headPos = fromEnd + (toStart + 14 - fromEnd) * eased;
        const lo = Math.max(0, Math.min(headPos, headPos - cometLen));
        const hi = Math.min(geom.totalLen, Math.max(headPos, headPos + (p > 0.82 ? 14 : cometLen * 0.4)));
        const softOpacity = 0.55 + 0.45 * Math.cos(Math.PI * p) * Math.cos(Math.PI * p);
        this.currentTail = lo;
        this.currentHead = hi;
        this.applyRibbonStroke(lo, hi, softOpacity);
      }

      if (p >= 1) {
        this.currentIdx = this.targetIdx;
        const [landStart] = segments[this.currentIdx];
        this.currentTail = landStart;
        this.currentHead = landStart + 14;
        this.curBay = { ...geom.bays[this.currentIdx] };
        this.applyBayBox(this.curBay);
        this.ribbonPhase = 'dwell';
        this.phaseElapsed = 0;
        this.applyRibbonStroke(this.currentTail, this.currentHead, 1);
      }
      return;
    }

    // Manual tab click / swipe: fluidly morph copper bay & glide ribbon along the serpentine wave
    const p = Math.min(1, this.phaseElapsed / MANUAL_GLIDE_MS);
    const eased = this.easeInOutCubic(p);
    const [destStart] = segments[this.targetIdx];
    const destHead = destStart + 18;

    this.curBay = this.lerpBay(this.manualFromBay, geom.bays[this.targetIdx], eased);
    this.applyBayBox(this.curBay);

    const a = this.manualFromTail + (destStart - this.manualFromTail) * eased;
    const b = this.manualFromHead + (destHead - this.manualFromHead) * eased;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b, lo + 18);
    this.currentTail = lo;
    this.currentHead = hi;
    this.applyRibbonStroke(lo, hi, 1);

    if (p >= 1) {
      this.currentIdx = this.targetIdx;
      this.currentTail = destStart;
      this.currentHead = destHead;
      this.curBay = { ...geom.bays[this.currentIdx] };
      this.applyBayBox(this.curBay);
      this.ribbonPhase = 'dwell';
      this.phaseElapsed = 0;
    }
  }

  private lerpBay(from: BayBox, to: BayBox, t: number): BayBox {
    return {
      topL: from.topL + (to.topL - from.topL) * t,
      topR: from.topR + (to.topR - from.topR) * t,
      botL: from.botL + (to.botL - from.botL) * t,
      botR: from.botR + (to.botR - from.botR) * t,
    };
  }

  private applyBayBox(box: BayBox): void {
    const geom = this.ribbonGeom();
    const d = buildBayPath(box, geom.yTop, geom.yBot);
    const fill = this.bayFillRef()?.nativeElement;
    const rim = this.bayRimRef()?.nativeElement;
    if (fill) fill.setAttribute('d', d);
    if (rim) rim.setAttribute('d', d);
  }

  private applyRibbonStroke(start: number, end: number, opacity: number): void {
    const geom = this.ribbonGeom();
    const segLen = Math.max(6, end - start);
    const gapLen = Math.ceil(geom.totalLen + 400);
    const dashArray = `${segLen.toFixed(1)} ${gapLen}`;
    const dashOffset = `${(-start).toFixed(1)}`;

    const glow = this.ribbonGlowRef()?.nativeElement;
    const core = this.ribbonCoreRef()?.nativeElement;

    if (glow) {
      glow.style.strokeDasharray = dashArray;
      glow.style.strokeDashoffset = dashOffset;
      glow.style.opacity = `${(0.52 * opacity).toFixed(2)}`;
    }
    if (core) {
      core.style.strokeDasharray = dashArray;
      core.style.strokeDashoffset = dashOffset;
      core.style.opacity = `${opacity.toFixed(2)}`;
    }
  }

  private easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
}
