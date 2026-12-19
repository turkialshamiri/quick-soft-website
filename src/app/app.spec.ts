import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';

describe('Quick Soft Corporate Website', () => {
  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the application', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero headline and support AR/EN switching with RTL/LTR', () => {
    const fixture = TestBed.createComponent(App);
    const lang = TestBed.inject(LanguageService);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('نمنح طموحاتك قوة التكنولوجيا');
    expect(document.documentElement.dir).toBe('rtl');

    lang.setLang('en');
    fixture.detectChanges();
    expect(compiled.querySelector('h1')?.textContent).toContain('Empowering Your Ambitions');
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('should provide six themes with Quick Soft Signature as default', () => {
    const theme = TestBed.inject(ThemeService);
    expect(theme.themes.length).toBe(6);
    expect(theme.activeThemeId()).toBe('signature');

    theme.setTheme('obsidian');
    expect(theme.activeThemeId()).toBe('obsidian');
    expect(theme.isDark()).toBe(true);
  });

  it('should display the splash screen only once per session while rendering homepage behind it', () => {
    const first = TestBed.createComponent(App);
    first.detectChanges();
    const firstEl = first.nativeElement as HTMLElement;
    expect(firstEl.querySelector('.qs-splash')).toBeTruthy();
    expect(firstEl.querySelector('h1')).toBeTruthy();
    expect(sessionStorage.getItem('qs_splash_seen')).toBe('1');
    first.destroy();

    const second = TestBed.createComponent(App);
    second.detectChanges();
    const secondEl = second.nativeElement as HTMLElement;
    expect(secondEl.querySelector('.qs-splash')).toBeNull();
    second.destroy();
  });

  it('should skip the splash screen when prefers-reduced-motion is enabled', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList) as typeof window.matchMedia;

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('.qs-splash')).toBeNull();
      expect(el.querySelector('h1')).toBeTruthy();
      fixture.destroy();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
