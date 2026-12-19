import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';

describe('Quick Soft Corporate Website', () => {
  beforeEach(async () => {
    localStorage.clear();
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
});
