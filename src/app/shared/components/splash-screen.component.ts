import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';

const SESSION_KEY = 'qs_splash_seen';

// Exact official Quick Soft vector paths from public/assets/brand/quick-soft-logo-dark.svg
const PULSE_PATH =
  'M 38,136 L 61,111 Q 63.5,108.5 66,111 L 78,122 L 103,89 Q 106,85.5 109,89 L 164,156 L 145,156 L 106,108 L 82,136 Q 79.5,138.5 77,136 L 63.5,123.5 L 51,136 Z';

const QUICK_PATH =
  'M29.021484375 96.9521484375Q17.1767578125 96.9521484375 9.80712890625 89.27783203125Q2.4375 81.603515625 2.4375 69.416015625Q2.4375 56.5810546875 9.88330078125 48.52587890625Q17.3291015625 40.470703125 29.8974609375 40.470703125Q41.6279296875 40.470703125 48.7880859375 48.087890625Q55.9482421875 55.705078125 55.9482421875 68.3115234375Q55.9482421875 75.1669921875 53.72021484375 80.841796875Q51.4921875 86.5166015625 47.302734375 90.05859375L55.60546875 97.751953125L46.2744140625 105.7880859375L37.248046875 95.8857421875Q35.4580078125 96.3427734375 33.3251953125 96.6474609375Q31.1923828125 96.9521484375 29.021484375 96.9521484375ZM29.5546875 51.2109375Q23.0419921875 51.2109375 19.21435546875 56.02880859375Q15.38671875 60.8466796875 15.38671875 68.7685546875Q15.38671875 76.8046875 19.1953125 81.4892578125Q23.00390625 86.173828125 29.25 86.173828125Q35.724609375 86.173828125 39.36181640625 81.58447265625Q42.9990234375 76.9951171875 42.9990234375 68.9970703125Q42.9990234375 60.65625 39.4951171875 55.93359375Q35.9912109375 51.2109375 29.5546875 51.2109375Z M97.92792968750001 95.9619140625H85.89277343750001V91.0107421875H85.74042968750001Q83.91230468750001 93.6767578125 80.61787109375001 95.29541015625Q77.32343750000001 96.9140625 74.00996093750001 96.9140625Q67.23066406250001 96.9140625 63.74580078125001 92.80078125Q60.260937500000004 88.6875 60.260937500000004 81.1845703125V56.9619140625H72.25800781250001V79.3564453125Q72.25800781250001 83.0888671875 73.85761718750001 85.31689453125Q75.45722656250001 87.544921875 78.61835937500001 87.544921875Q81.77949218750001 87.544921875 83.83613281250001 85.18359375Q85.89277343750001 82.822265625 85.89277343750001 79.2041015625V56.9619140625H97.92792968750001Z M105.3970703125 96.0V57.0H117.4322265625V96.0Z M159.978515625 86.9736328125Q157.3505859375 91.88671875 152.83740234375 94.41943359375Q148.32421875 96.9521484375 142.4970703125 96.9521484375Q133.1279296875 96.9521484375 127.85302734375 91.56298828125Q122.578125 86.173828125 122.578125 77.4521484375Q122.578125 67.51171875 128.4052734375 61.798828125Q134.232421875 56.0859375 143.5634765625 56.0859375Q149.314453125 56.0859375 153.6943359375 58.77099609375Q158.07421875 61.4560546875 159.59765625 66.59765625L149.84765625 70.2158203125Q148.705078125 67.740234375 147.08642578125 66.57861328125Q145.4677734375 65.4169921875 143.1064453125 65.4169921875Q139.564453125 65.4169921875 137.18408203125 68.14013671875Q134.8037109375 70.86328125 134.8037109375 76.65234375Q134.8037109375 82.13671875 137.05078125 84.6884765625Q139.2978515625 87.240234375 142.763671875 87.240234375Q145.3916015625 87.240234375 147.20068359375 86.11669921875Q149.009765625 84.9931640625 150.533203125 82.517578125Z M203.97675781249998 96.0H189.38984374999998L177.08808593749998 77.4140625H176.93574218749998V96.0H164.90058593749998V38.26171875H176.93574218749998V74.291015625H177.08808593749998L189.23749999999998 57.0H202.91035156249998L189.31367187499998 75.3193359375Z';

const SOFT_PATH =
  'M225.30917968749998 85.2978515625 235.66855468749998 79.8896484375Q237.42050781249998 83.431640625 240.25791015624998 85.107421875Q243.09531249999998 86.783203125 246.48496093749998 86.783203125Q250.63632812499998 86.783203125 252.65488281249998 85.20263671875Q254.67343749999998 83.6220703125 254.67343749999998 80.841796875Q254.67343749999998 77.9853515625 252.48349609374998 76.34765625Q250.29355468749998 74.7099609375 245.57089843749998 73.833984375Q236.50644531249998 72.08203125 232.25986328124998 68.21630859375Q228.01328124999998 64.3505859375 228.01328124999998 57.533203125Q228.01328124999998 49.763671875 233.49765624999998 45.1171875Q238.98203124999998 40.470703125 247.97031249999998 40.470703125Q254.10214843749998 40.470703125 258.710546875 42.9462890625Q263.3189453125 45.421875 265.946875 50.0302734375L255.81601562499998 55.248046875Q254.29257812499998 52.658203125 252.35019531249998 51.49658203125Q250.40781249999998 50.3349609375 247.32285156249998 50.3349609375Q243.74277343749998 50.3349609375 241.81943359374998 51.896484375Q239.89609374999998 53.4580078125 239.89609374999998 55.8193359375Q239.89609374999998 58.21875 241.80039062499998 59.68505859375Q243.70468749999998 61.1513671875 248.92246093749998 62.0654296875Q257.6060546875 63.626953125 262.04306640625 67.83544921875Q266.480078125 72.0439453125 266.480078125 79.2421875Q266.480078125 87.392578125 261.2623046875 92.17236328125Q256.04453125 96.9521484375 246.37070312499998 96.9521484375Q239.36289062499998 96.9521484375 233.74521484374998 93.88623046875Q228.12753906249998 90.8203125 225.30917968749998 85.2978515625Z M289.6642578125 96.9521484375Q280.180859375 96.9521484375 274.37275390625 91.4677734375Q268.5646484375 85.9833984375 268.602734375 76.65234375Q268.6408203125 67.359375 274.44892578125 61.70361328125Q280.25703125 56.0478515625 290.1974609375 56.0478515625Q299.985546875 56.0478515625 305.54609375 61.6845703125Q311.106640625 67.3212890625 311.106640625 75.966796875Q311.106640625 85.3359375 305.0890625 91.14404296875Q299.071484375 96.9521484375 289.6642578125 96.9521484375ZM290.0451171875 87.5830078125Q294.4630859375 87.5830078125 296.65302734375 84.3837890625Q298.84296875 81.1845703125 298.84296875 76.1953125Q298.84296875 71.2060546875 296.633984375 68.3115234375Q294.425 65.4169921875 289.9689453125 65.4169921875Q285.6271484375 65.4169921875 283.227734375 68.52099609375Q280.8283203125 71.625 280.8283203125 76.5Q280.8283203125 81.375 283.13251953125 84.47900390625Q285.43671875 87.5830078125 290.0451171875 87.5830078125Z M339.680078125 48.2783203125Q338.4994140625 47.478515625 337.41396484375 47.09765625Q336.328515625 46.716796875 335.2240234375 46.716796875Q333.2435546875 46.716796875 332.19619140625 47.9736328125Q331.148828125 49.23046875 331.148828125 51.8203125V57.0H340.0609375V65.8740234375H331.148828125V96.0H319.1517578125V65.8740234375H312.6009765625V57.0H319.1517578125V52.048828125Q319.1517578125 44.9267578125 323.0365234375 41.13720703125Q326.9212890625 37.34765625 334.348046875 37.34765625Q336.9759765625 37.34765625 339.35634765625 37.93798828125Q341.73671875 38.5283203125 344.2123046875 39.78515625Z M368.43417968750003 93.2197265625Q366.64414062500003 94.857421875 364.01621093750003 95.90478515625Q361.38828125000003 96.9521484375 358.30332031250003 96.9521484375Q351.60019531250003 96.9521484375 348.36289062500003 93.8671875Q345.12558593750003 90.7822265625 345.12558593750003 84.650390625V65.8740234375H338.80332031250003V57.0H345.12558593750003V47.0595703125L357.12265625000003 44.9267578125V57.0H366.49179687500003V65.8740234375H357.12265625000003V84.57421875Q357.12265625000003 86.3642578125 357.90341796875003 87.2783203125Q358.68417968750003 88.1923828125 360.09335937500003 88.1923828125Q360.93125000000003 88.1923828125 361.78818359375003 87.90673828125Q362.64511718750003 87.62109375 363.59726562500003 86.7451171875Z';

@Component({
  selector: 'app-splash-screen',
  standalone: true,
  template: `
    @if (visible()) {
      <div
        class="qs-splash"
        [class.is-exiting]="exiting()"
        role="presentation"
        aria-hidden="true"
        (click)="dismissEarly()"
      >
        <div class="qs-splash-dots"></div>
        <div class="qs-splash-vignette"></div>
        <div class="qs-splash-halo"></div>

        <div class="qs-splash-stage">
          <svg
            class="qs-splash-logo"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 600 188"
            width="600"
            height="188"
            direction="ltr"
            role="img"
            aria-label="Quick Soft - كويك سوفت"
          >
            <defs>
              <!-- Beat 1: Official Q Ring Mask (carves exact space for 4 pixels + mountain) -->
              <mask id="qs_splash_ring_mask">
                <rect x="0" y="0" width="200" height="184" fill="white" />
                <polygon points="10,10 88,10 88,52 54,88 10,88" fill="black" />
                <path
                  d="M 32,140 L 62,108 L 80,124 L 106,86 L 172,162 L 138,162 L 106,120 L 82,146 L 62,130 L 44,152 Z"
                  fill="black"
                />
              </mask>

              <!-- Beat 2: Ridge-Following Stroke Mask to Draw the Copper Mountain Peak-by-Peak -->
              <mask id="qs_mountain_draw_mask">
                <path
                  class="qs-mountain-mask-stroke"
                  d="M 35 138 L 63.5 110 L 79.5 130 L 106 88 L 158 158"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="34"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </mask>

              <!-- Beat 4: Directional Writing ClipPaths (English LTR, Arabic RTL) -->
              <clipPath id="qs_quick_clip">
                <rect class="qs-write-quick" x="0" y="30" width="212" height="82" />
              </clipPath>
              <clipPath id="qs_soft_clip">
                <rect class="qs-write-soft" x="220" y="30" width="160" height="82" />
              </clipPath>
              <clipPath id="qs_arabic_clip">
                <rect class="qs-write-arabic" x="0" y="102" width="380" height="78" />
              </clipPath>

              <!-- Beat 5: Exact Complete Logo Silhouette Mask for Left-to-Right Luminous Sweep -->
              <mask id="qs_splash_sweep_mask">
                <g transform="translate(8, 6)">
                  <circle
                    cx="90"
                    cy="92"
                    r="59"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-width="22"
                    mask="url(#qs_splash_ring_mask)"
                  />
                  <rect x="61" y="23" width="21" height="21" rx="3.5" fill="#FFFFFF" />
                  <rect x="37" y="39" width="20" height="20" rx="3.5" fill="#FFFFFF" />
                  <rect x="22" y="63" width="21" height="20" rx="3.5" fill="#FFFFFF" />
                  <rect x="61" y="49" width="12" height="12" rx="2" fill="#FFFFFF" />
                  <path [attr.d]="pulsePath" fill="#FFFFFF" />
                </g>
                <g transform="translate(200, 0)">
                  <path [attr.d]="quickPath" fill="#FFFFFF" />
                  <rect x="105.15" y="36.98" width="12.52" height="12.52" rx="2.4" fill="#FFFFFF" />
                  <path [attr.d]="softPath" fill="#FFFFFF" />
                  <text
                    x="185.44"
                    y="149"
                    text-anchor="middle"
                    direction="rtl"
                    unicode-bidi="embed"
                    class="qs-splash-ar-text"
                    fill="#FFFFFF"
                  >
                    كـويـك سـوفـت
                  </text>
                </g>
              </mask>

              <!-- Beat 5: Luxury Metallic Left-to-Right Light Sweep Gradient -->
              <linearGradient id="qs_sweep_grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
                <stop offset="28%" stop-color="#FFF7E8" stop-opacity="0.26" />
                <stop offset="50%" stop-color="#FFFFFF" stop-opacity="1" />
                <stop offset="68%" stop-color="#F4C98A" stop-opacity="0.56" />
                <stop offset="100%" stop-color="#D4882A" stop-opacity="0" />
              </linearGradient>
            </defs>

            <!-- Emblem Assembly: Beat 1 (Q Ring) → Beat 2 (Mountain) → Beat 3 (4 Pixels one-by-one) -->
            <g transform="translate(8, 6)">
              <!-- Beat 1: Q Ring with carved gaps for pixels & mountain -->
              <circle
                class="qs-part-ring"
                cx="90"
                cy="92"
                r="59"
                fill="none"
                stroke="#FFFFFF"
                stroke-width="22"
                mask="url(#qs_splash_ring_mask)"
              />

              <!-- Beat 2: Copper Mountain drawn along its ridge -->
              <path
                class="qs-part-mountain"
                [attr.d]="pulsePath"
                fill="#D4882A"
                mask="url(#qs_mountain_draw_mask)"
              />

              <!-- Beat 3: Four Pixels launched one after another into place -->
              <rect
                class="qs-part-px qs-part-px-1"
                x="61"
                y="23"
                width="21"
                height="21"
                rx="3.5"
                fill="#FFFFFF"
              />
              <rect
                class="qs-part-px qs-part-px-2"
                x="37"
                y="39"
                width="20"
                height="20"
                rx="3.5"
                fill="#FFFFFF"
              />
              <rect
                class="qs-part-px qs-part-px-3"
                x="22"
                y="63"
                width="21"
                height="20"
                rx="3.5"
                fill="#FFFFFF"
              />
              <rect
                class="qs-part-px qs-part-px-4"
                x="61"
                y="49"
                width="12"
                height="12"
                rx="2"
                fill="#FFFFFF"
              />
            </g>

            <!-- Beat 4: Writing English (LTR) & Arabic (RTL) Wordmarks -->
            <g transform="translate(200, 0)">
              <g clip-path="url(#qs_quick_clip)">
                <path [attr.d]="quickPath" fill="#FFFFFF" />
              </g>
              <rect
                class="qs-part-idot"
                x="105.15"
                y="36.98"
                width="12.52"
                height="12.52"
                rx="2.4"
                fill="#D4882A"
              />
              <g clip-path="url(#qs_soft_clip)">
                <path [attr.d]="softPath" fill="#D4882A" />
              </g>
              <g clip-path="url(#qs_arabic_clip)">
                <text
                  x="185.44"
                  y="149"
                  text-anchor="middle"
                  direction="rtl"
                  unicode-bidi="embed"
                  class="qs-splash-ar-text"
                >
                  <tspan fill="#FFFFFF">كـويـك </tspan><tspan fill="#D4882A">سـوفـت</tspan>
                </text>
              </g>
            </g>

            <!-- Beat 5: Left-to-Right Luminous Light Sweep across Complete Logo -->
            <g mask="url(#qs_splash_sweep_mask)" aria-hidden="true">
              <g transform="skewX(-22)">
                <rect
                  class="qs-sweep-beam"
                  x="0"
                  y="-40"
                  width="175"
                  height="270"
                  fill="url(#qs_sweep_grad)"
                />
              </g>
            </g>
          </svg>

          <span class="qs-splash-rule"></span>
        </div>
      </div>
    }
  `,
})
export class SplashScreenComponent implements OnInit, OnDestroy {
  readonly pulsePath = PULSE_PATH;
  readonly quickPath = QUICK_PATH;
  readonly softPath = SOFT_PATH;

  readonly visible = signal(false);
  readonly exiting = signal(false);

  private exitTimer: ReturnType<typeof setTimeout> | null = null;
  private unmountTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (this.shouldPlayIntro()) {
      this.visible.set(true);
      this.markSessionSeen();
    }
  }

  ngOnInit(): void {
    if (!this.visible()) {
      this.clearBootClass();
      return;
    }

    // 5.0-second cinematic choreography:
    // 0.05–1.05s Q Ring | 1.00–1.85s Mountain | 1.82–2.71s 4 Pixels |
    // 2.68–3.74s English & Arabic Writing | 3.72–4.46s Light Sweep | 4.48–5.00s Reveal
    this.exitTimer = setTimeout(() => {
      this.clearBootClass();
      this.exiting.set(true);
    }, 4480);

    this.unmountTimer = setTimeout(() => {
      this.visible.set(false);
    }, 5000);
  }

  ngOnDestroy(): void {
    this.clearTimers();
    this.clearBootClass();
  }

  @HostListener('document:keydown.escape')
  dismissEarly(): void {
    if (!this.visible() || this.exiting()) return;
    this.clearTimers();
    this.clearBootClass();
    this.exiting.set(true);
    this.unmountTimer = setTimeout(() => {
      this.visible.set(false);
    }, 360);
  }

  private clearBootClass(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('qs-intro-boot');
    }
  }

  private shouldPlayIntro(): boolean {
    if (typeof window === 'undefined') return false;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return false;

    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  }

  private markSessionSeen(): void {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access failures in private/restricted contexts
    }
  }

  private clearTimers(): void {
    if (this.exitTimer !== null) {
      clearTimeout(this.exitTimer);
      this.exitTimer = null;
    }
    if (this.unmountTimer !== null) {
      clearTimeout(this.unmountTimer);
      this.unmountTimer = null;
    }
  }
}
