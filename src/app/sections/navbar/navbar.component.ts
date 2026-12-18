import { Component, HostListener, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { ThemeId } from '../../core/i18n/translations.types';
import { IconComponent } from '../../shared/components/icon.component';

interface NavLink {
  id: string;
  key: 'home' | 'about' | 'services' | 'products' | 'work' | 'contact';
}

const NAV_LINKS: readonly NavLink[] = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'services', key: 'services' },
  { id: 'products', key: 'products' },
  { id: 'work', key: 'work' },
  { id: 'contact', key: 'contact' },
] as const;

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [IconComponent],
  template: `
    <header class="nav-header" [class.nav-header--scrolled]="scrolled()">
      <div class="qs-container nav-inner">
        <a href="#home" class="brand-link" (click)="closeAll()" aria-label="Quick Soft">
          <img
            [src]="theme.logoForSurface()"
            alt="Quick Soft | كويك سوفت"
            class="brand-logo"
            width="164"
            height="50"
          />
        </a>

        <nav class="desktop-nav" aria-label="Primary">
          @for (link of links; track link.id) {
            <a
              [href]="'#' + link.id"
              class="nav-link"
              [class.is-active]="activeSection() === link.id"
            >
              {{ lang.t().nav[link.key] }}
            </a>
          }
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
              <div class="theme-dropdown" role="listbox" [attr.aria-label]="lang.t().nav.themeLabel">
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

      @if (mobileOpen()) {
        <nav class="mobile-drawer" aria-label="Mobile navigation">
          <div class="qs-container mobile-drawer-inner">
            @for (link of links; track link.id) {
              <a
                [href]="'#' + link.id"
                class="mobile-link"
                [class.is-active]="activeSection() === link.id"
                (click)="closeAll()"
              >
                {{ lang.t().nav[link.key] }}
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
    .desktop-nav {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .nav-link {
      padding: 0.45rem 0.8rem;
      border-radius: var(--radius-sm);
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--text-secondary);
      transition: color var(--dur-fast) ease, background-color var(--dur-fast) ease;
    }
    .nav-link:hover, .nav-link.is-active {
      color: var(--text-primary);
      background: var(--brand-accent-soft);
    }
    .nav-link.is-active { color: var(--brand-accent); }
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
    .mobile-link {
      padding: 0.7rem 0.85rem;
      border-radius: var(--radius-sm);
      font-weight: 600;
      color: var(--text-secondary);
    }
    .mobile-link.is-active, .mobile-link:hover {
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
    }
    @media (max-width: 960px) {
      .desktop-nav { display: none; }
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
export class NavbarComponent {
  readonly lang = inject(LanguageService);
  readonly theme = inject(ThemeService);
  readonly links = NAV_LINKS;

  readonly scrolled = signal(false);
  readonly activeSection = signal<string>('home');
  readonly themeOpen = signal(false);
  readonly mobileOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    const offset = window.scrollY + 140;
    for (let i = this.links.length - 1; i >= 0; i--) {
      const id = this.links[i].id;
      const el = document.getElementById(id);
      if (el && el.offsetTop <= offset) {
        this.activeSection.set(id);
        break;
      }
    }
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.themeOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAll();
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
}
