import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { ThemeId } from '../../core/i18n/translations.types';
import { IconComponent } from '../../shared/components/icon.component';

interface NavLink {
  id: string;
  key: 'home' | 'services' | 'products' | 'work' | 'contact';
}

const NAV_LINKS: readonly NavLink[] = [
  { id: 'home', key: 'home' },
  { id: 'services', key: 'services' },
  { id: 'products', key: 'products' },
  { id: 'work', key: 'work' },
  { id: 'contact', key: 'contact' },
] as const;

// Mathematically smooth 4-phase traveling serpentine wave with 100% pinned endpoints (2,6) & (86,6):
// Undulates gently in place without ever growing, shrinking, or flattening.
const SERPENTINE_PATH =
  'M 2 6 C 3.4 5.81, 7.6 4.86, 10.4 4.86 C 13.2 4.86, 16 5.44, 18.8 6 C 21.6 6.56, 24.4 8.24, 27.2 8.24 C 30 8.24, 32.8 6.81, 35.6 6 C 38.4 5.19, 41.2 3.4, 44 3.4 C 46.8 3.4, 49.6 5.19, 52.4 6 C 55.2 6.81, 58 8.24, 60.8 8.24 C 63.6 8.24, 66.4 6.56, 69.2 6 C 72 5.44, 74.8 4.86, 77.6 4.86 C 80.4 4.86, 84.6 5.81, 86 6';

const SERPENTINE_ANIM_VALUES = [
  SERPENTINE_PATH,
  'M 2 6 C 3.4 6, 7.6 6.3, 10.4 6 C 13.2 5.7, 16 4.21, 18.8 4.21 C 21.6 4.21, 24.4 5.28, 27.2 6 C 30 6.72, 32.8 8.51, 35.6 8.51 C 38.4 8.51, 41.2 6.84, 44 6 C 46.8 5.16, 49.6 3.49, 52.4 3.49 C 55.2 3.49, 58 5.28, 60.8 6 C 63.6 6.72, 66.4 7.79, 69.2 7.79 C 72 7.79, 74.8 6.3, 77.6 6 C 80.4 5.7, 84.6 6, 86 6',
  'M 2 6 C 3.4 6.19, 7.6 7.14, 10.4 7.14 C 13.2 7.14, 16 6.56, 18.8 6 C 21.6 5.44, 24.4 3.76, 27.2 3.76 C 30 3.76, 32.8 5.19, 35.6 6 C 38.4 6.81, 41.2 8.6, 44 8.6 C 46.8 8.6, 49.6 6.81, 52.4 6 C 55.2 5.19, 58 3.76, 60.8 3.76 C 63.6 3.76, 66.4 5.44, 69.2 6 C 72 6.56, 74.8 7.14, 77.6 7.14 C 80.4 7.14, 84.6 6.19, 86 6',
  'M 2 6 C 3.4 6, 7.6 5.7, 10.4 6 C 13.2 6.3, 16 7.79, 18.8 7.79 C 21.6 7.79, 24.4 6.72, 27.2 6 C 30 5.28, 32.8 3.49, 35.6 3.49 C 38.4 3.49, 41.2 5.16, 44 6 C 46.8 6.84, 49.6 8.51, 52.4 8.51 C 55.2 8.51, 58 6.72, 60.8 6 C 63.6 5.28, 66.4 4.21, 69.2 4.21 C 72 4.21, 74.8 5.7, 77.6 6 C 80.4 6.3, 84.6 6, 86 6',
  SERPENTINE_PATH,
].join('; ');

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [IconComponent],
  template: `
    <header class="nav-header" [class.nav-header--scrolled]="scrolled()">
      <div class="qs-container nav-inner">
        <a
          href="#home"
          class="brand-link"
          (click)="navigateTo($event, 'home')"
          aria-label="Quick Soft"
        >
          <img
            [src]="theme.logoForSurface()"
            alt="Quick Soft | كويك سوفت"
            class="brand-logo"
            width="164"
            height="50"
          />
        </a>

        <!-- Desktop Navigation with Gliding Serpentine Wave -->
        <nav #desktopNav class="qs-desktop-nav" aria-label="Primary">
          @for (link of links; track link.id) {
            <a
              [href]="'#' + link.id"
              class="qs-nav-link"
              [attr.data-nav-id]="link.id"
              [class.is-active]="activeSection() === link.id"
              [attr.aria-current]="activeSection() === link.id ? 'page' : null"
              (click)="navigateTo($event, link.id)"
            >
              <span>{{ lang.t().nav[link.key] }}</span>
              <span class="qs-nav-hover-wave" aria-hidden="true">
                <svg viewBox="0 0 88 12" fill="none" preserveAspectRatio="none">
                  <path
                    [attr.d]="wavePath"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    vector-effect="non-scaling-stroke"
                  />
                </svg>
              </span>
            </a>
          }

          <!-- Active Gliding Serpentine Line with Ultra-Gentle In-Place Undulation -->
          <span
            class="qs-nav-snake"
            [class.is-ready]="snakeReady()"
            [style.transform]="'translate3d(' + snakeLeft() + 'px, 0, 0)'"
            [style.width.px]="snakeWidth()"
            aria-hidden="true"
          >
            <svg
              class="qs-nav-snake-svg"
              viewBox="0 0 88 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                [attr.d]="wavePath"
                stroke="currentColor"
                stroke-width="2.35"
                stroke-linecap="round"
                vector-effect="non-scaling-stroke"
              >
                @if (!prefersReducedMotion) {
                  <animate
                    attributeName="d"
                    [attr.values]="waveAnimValues"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                }
              </path>
            </svg>
          </span>
        </nav>

        <div class="nav-controls">
          <!-- 6-Theme Switcher Dropdown -->
          <div class="theme-menu">
            <button
              type="button"
              class="control-btn"
              (click)="toggleThemeMenu($event)"
              [attr.aria-expanded]="themeOpen()"
              aria-haspopup="listbox"
              [attr.aria-label]="lang.t().nav.themeLabel"
            >
              <span class="swatch-pair" aria-hidden="true">
                <span class="dot" [style.background]="theme.activeTheme().swatchPrimary"></span>
                <span class="dot" [style.background]="theme.activeTheme().swatchAccent"></span>
              </span>
              <span class="control-text">{{ lang.t().nav.themeLabel }}</span>
            </button>

            @if (themeOpen()) {
              <div
                class="theme-dropdown qs-dropdown-anim"
                role="listbox"
                [attr.aria-label]="lang.t().nav.themeLabel"
              >
                @for (item of theme.themes; track item.id) {
                  <button
                    type="button"
                    role="option"
                    class="theme-option"
                    [class.is-selected]="theme.activeThemeId() === item.id"
                    [attr.aria-selected]="theme.activeThemeId() === item.id"
                    (click)="selectTheme(item.id)"
                  >
                    <span class="swatch-pair" aria-hidden="true">
                      <span class="dot" [style.background]="item.swatchBg"></span>
                      <span class="dot" [style.background]="item.swatchPrimary"></span>
                      <span class="dot" [style.background]="item.swatchAccent"></span>
                    </span>
                    <span class="theme-name">
                      {{ lang.isRtl() ? item.nameAr : item.nameEn }}
                    </span>
                    @if (theme.activeThemeId() === item.id) {
                      <app-icon name="check" [size]="14" class="theme-check" />
                    }
                  </button>
                }
              </div>
            }
          </div>

          <!-- Language Switcher -->
          <button
            type="button"
            class="control-btn control-btn--lang"
            (click)="lang.toggleLang()"
          >
            {{ lang.t().nav.langSwitchLabel }}
          </button>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="mobile-toggle"
            (click)="toggleMobile()"
            [attr.aria-expanded]="mobileOpen()"
            [attr.aria-label]="mobileOpen() ? lang.t().nav.menuClose : lang.t().nav.menuOpen"
          >
            <app-icon [name]="mobileOpen() ? 'x' : 'menu'" [size]="22" />
          </button>
        </div>
      </div>

      <!-- Subtle Scroll Progress Bar -->
      <div class="qs-nav-progress" aria-hidden="true">
        <span
          class="qs-nav-progress-bar"
          [style.transform]="'scaleX(' + scrollProgress() + ')'"
        ></span>
      </div>

      @if (mobileOpen()) {
        <nav class="mobile-drawer qs-mobile-drawer-anim" aria-label="Mobile navigation">
          <div class="qs-container mobile-drawer-inner">
            @for (link of links; track link.id; let i = $index) {
              <a
                [href]="'#' + link.id"
                class="qs-mobile-link"
                [class.is-active]="activeSection() === link.id"
                [style.animation-delay.ms]="i * 42"
                (click)="navigateTo($event, link.id)"
              >
                <span class="qs-mobile-link-body">
                  <span>{{ lang.t().nav[link.key] }}</span>
                  @if (activeSection() === link.id) {
                    <span class="qs-mobile-snake" aria-hidden="true">
                      <svg viewBox="0 0 88 12" fill="none" preserveAspectRatio="none">
                        <path
                          [attr.d]="wavePath"
                          stroke="currentColor"
                          stroke-width="2.35"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                        >
                          @if (!prefersReducedMotion) {
                            <animate
                              attributeName="d"
                              [attr.values]="waveAnimValues"
                              dur="3.4s"
                              repeatCount="indefinite"
                            />
                          }
                        </path>
                      </svg>
                    </span>
                  }
                </span>
                @if (activeSection() === link.id) {
                  <span class="qs-mobile-dot" aria-hidden="true"></span>
                }
              </a>
            }
          </div>
        </nav>
      }
    </header>
  `,
  styles: `
    .nav-header {
      position: sticky;
      top: 0;
      z-index: 100;
      height: var(--nav-height);
      background: var(--bg-nav);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid transparent;
      transition: border-color var(--dur-fast) ease, box-shadow var(--dur-fast) ease, background-color var(--dur-base) ease;
    }
    .nav-header--scrolled {
      border-bottom-color: var(--border-subtle);
      box-shadow: var(--shadow-sm);
    }
    .nav-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .brand-link { display: inline-flex; align-items: center; flex-shrink: 0; }
    .brand-logo { height: 42px; width: auto; }
    .nav-controls { display: flex; align-items: center; gap: 0.5rem; }
    .control-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.48rem 0.8rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background: var(--bg-card);
      color: var(--text-primary);
      font-size: var(--text-xs);
      font-weight: 600;
      transition: border-color var(--dur-fast) ease, background-color var(--dur-fast) ease;
    }
    .control-btn:hover { border-color: var(--brand-accent); }
    .control-btn--lang { min-width: 68px; justify-content: center; }
    .swatch-pair { display: inline-flex; align-items: center; gap: 3px; }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.35);
      display: inline-block;
    }
    .theme-menu { position: relative; }
    .theme-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      inset-inline-end: 0;
      min-width: 220px;
      padding: 0.4rem;
      background: var(--bg-card);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      display: flex;
      flex-direction: column;
      gap: 2px;
      z-index: 120;
    }
    .theme-option {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.55rem 0.7rem;
      border: 0;
      border-radius: var(--radius-sm);
      background: transparent;
      color: var(--text-primary);
      font-size: var(--text-xs);
      font-weight: 600;
      text-align: start;
      transition: background-color var(--dur-fast) ease;
    }
    .theme-option:hover, .theme-option.is-selected { background: var(--brand-accent-soft); }
    .theme-name { flex: 1; }
    .theme-check { color: var(--brand-accent); }
    .mobile-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background: var(--bg-card);
      color: var(--text-primary);
    }
    .mobile-drawer {
      background: var(--bg-card);
      border-bottom: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-md);
      padding-block: 0.75rem 1.25rem;
    }
    .mobile-drawer-inner { display: flex; flex-direction: column; gap: 0.35rem; }
    @media (max-width: 960px) {
      .mobile-toggle { display: inline-flex; }
      .brand-logo { height: 36px; }
    }
    @media (max-width: 520px) {
      .control-text { display: none; }
      .brand-logo { height: 32px; }
      .control-btn { padding: 0.42rem 0.6rem; }
      .control-btn--lang { min-width: 56px; }
      .theme-dropdown { max-width: calc(100vw - 24px); }
    }
  `,
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly theme = inject(ThemeService);
  readonly links = NAV_LINKS;
  readonly wavePath = SERPENTINE_PATH;
  readonly waveAnimValues = SERPENTINE_ANIM_VALUES;
  readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  private readonly desktopNavRef = viewChild<ElementRef<HTMLElement>>('desktopNav');

  readonly scrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly activeSection = signal<string>('home');
  readonly themeOpen = signal(false);
  readonly mobileOpen = signal(false);

  readonly snakeLeft = signal(0);
  readonly snakeWidth = signal(0);
  readonly snakeReady = signal(false);

  private scrollRafId: number | null = null;
  private unlockTimerId: ReturnType<typeof setTimeout> | null = null;
  private isProgrammaticScroll = false;

  constructor() {
    effect(() => {
      this.activeSection();
      this.lang.lang();
      this.scheduleSnakeMeasure();
    });
  }

  ngAfterViewInit(): void {
    this.scheduleSnakeMeasure();
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => this.scheduleSnakeMeasure()).catch(() => undefined);
    }
    this.updateScrollMetrics();
  }

  ngOnDestroy(): void {
    this.cancelProgrammaticScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateScrollMetrics();
  }

  @HostListener('window:wheel')
  @HostListener('window:touchstart')
  onUserScrollIntent(): void {
    if (this.isProgrammaticScroll) {
      this.cancelProgrammaticScroll();
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    this.scheduleSnakeMeasure();
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.themeOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAll();
  }

  navigateTo(event: Event, id: string): void {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    this.closeAll();
    this.cancelProgrammaticScroll();
    this.activeSection.set(id);

    const navHeight = this.getNavHeight();
    const targetTop = Math.max(
      0,
      Math.round(target.getBoundingClientRect().top + window.scrollY - navHeight + 2)
    );

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof requestAnimationFrame !== 'function') {
      this.isProgrammaticScroll = true;
      window.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior });
      history.replaceState(null, '', `#${id}`);
      this.unlockTimerId = setTimeout(() => {
        this.isProgrammaticScroll = false;
      }, 120);
      return;
    }

    const startY = window.scrollY;
    const distance = targetTop - startY;
    if (Math.abs(distance) < 2) {
      history.replaceState(null, '', `#${id}`);
      return;
    }

    const duration = Math.min(720, Math.max(360, Math.abs(distance) * 0.32));
    const startTime = performance.now();
    this.isProgrammaticScroll = true;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const nextY = startY + distance * easeInOutCubic(progress);

      // Use 'instant' per frame so CSS `html { scroll-behavior: smooth }` never lags or conflicts
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (progress < 1) {
        this.scrollRafId = requestAnimationFrame(step);
      } else {
        this.scrollRafId = null;
        window.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior });
        history.replaceState(null, '', `#${id}`);
        this.unlockTimerId = setTimeout(() => {
          this.isProgrammaticScroll = false;
          this.unlockTimerId = null;
        }, 160);
      }
    };

    this.scrollRafId = requestAnimationFrame(step);
  }

  toggleThemeMenu(event: Event): void {
    event.stopPropagation();
    this.themeOpen.update((v) => !v);
    this.mobileOpen.set(false);
  }

  selectTheme(id: ThemeId): void {
    this.theme.setTheme(id);
    this.themeOpen.set(false);
  }

  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
    this.themeOpen.set(false);
  }

  closeAll(): void {
    this.mobileOpen.set(false);
    this.themeOpen.set(false);
  }

  private cancelProgrammaticScroll(): void {
    if (this.scrollRafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.scrollRafId);
      this.scrollRafId = null;
    }
    if (this.unlockTimerId !== null) {
      clearTimeout(this.unlockTimerId);
      this.unlockTimerId = null;
    }
    this.isProgrammaticScroll = false;
  }

  private getNavHeight(): number {
    if (typeof getComputedStyle === 'undefined') return 76;
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 76;
  }

  private updateScrollMetrics(): void {
    const scrollY = window.scrollY || 0;
    this.scrolled.set(scrollY > 12);

    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    this.scrollProgress.set(Math.min(1, Math.max(0, scrollY / maxScroll)));

    // Never override activeSection while programmatically gliding to a clicked section
    if (this.isProgrammaticScroll) {
      return;
    }

    // Near page bottom, highlight Contact cleanly
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48) {
      this.activeSection.set(this.links[this.links.length - 1].id);
      return;
    }

    const triggerY = this.getNavHeight() + 64;
    for (let i = this.links.length - 1; i >= 0; i--) {
      const id = this.links[i].id;
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= triggerY) {
        this.activeSection.set(id);
        break;
      }
    }
  }

  private scheduleSnakeMeasure(): void {
    if (typeof requestAnimationFrame !== 'function') return;
    requestAnimationFrame(() => {
      const navEl = this.desktopNavRef()?.nativeElement;
      if (!navEl) return;

      const activeLink = navEl.querySelector<HTMLElement>(
        `[data-nav-id="${this.activeSection()}"]`
      );
      if (!activeLink) return;

      const navRect = navEl.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      if (linkRect.width <= 0) return;

      const inset = 10;
      this.snakeLeft.set(Math.round((linkRect.left - navRect.left + inset) * 10) / 10);
      this.snakeWidth.set(Math.max(24, Math.round((linkRect.width - inset * 2) * 10) / 10));
      this.snakeReady.set(true);
    });
  }
}
