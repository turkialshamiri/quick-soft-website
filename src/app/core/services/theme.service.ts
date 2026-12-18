import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ThemeId, ThemeMeta } from '../i18n/translations.types';

const STORAGE_KEY = 'qs_theme';

export const QUICK_SOFT_THEMES: readonly ThemeMeta[] = [
  {
    id: 'signature',
    nameEn: 'Quick Soft Signature',
    nameAr: 'الهوية الرسمية',
    isDark: false,
    swatchPrimary: '#132A2E',
    swatchAccent: '#D4882A',
    swatchBg: '#FFFFFF',
  },
  {
    id: 'obsidian',
    nameEn: 'Midnight Pine',
    nameAr: 'الأخضر الليلي',
    isDark: true,
    swatchPrimary: '#0B1B1E',
    swatchAccent: '#D4882A',
    swatchBg: '#132A2E',
  },
  {
    id: 'sandstone',
    nameEn: 'Warm Alabaster',
    nameAr: 'العاجي الدافئ',
    isDark: false,
    swatchPrimary: '#132A2E',
    swatchAccent: '#C77A1E',
    swatchBg: '#FBF8F3',
  },
  {
    id: 'slate',
    nameEn: 'Alpine Mist',
    nameAr: 'الضباب الجبلي',
    isDark: false,
    swatchPrimary: '#0F2428',
    swatchAccent: '#D4882A',
    swatchBg: '#F2F6F6',
  },
  {
    id: 'forest',
    nameEn: 'Deep Summit',
    nameAr: 'قمة الغابة',
    isDark: true,
    swatchPrimary: '#163136',
    swatchAccent: '#E2983A',
    swatchBg: '#11262A',
  },
  {
    id: 'monochrome',
    nameEn: 'Executive Ink',
    nameAr: 'الحبر التنفيذي',
    isDark: false,
    swatchPrimary: '#0D1D20',
    swatchAccent: '#9C6B29',
    swatchBg: '#FFFFFF',
  },
] as const;

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly themes = QUICK_SOFT_THEMES;
  readonly activeThemeId = signal<ThemeId>(this.readInitialTheme());

  readonly activeTheme = computed<ThemeMeta>(
    () => this.themes.find((t) => t.id === this.activeThemeId()) ?? this.themes[0]
  );

  readonly isDark = computed(() => this.activeTheme().isDark);

  readonly logoForSurface = computed(() =>
    this.isDark()
      ? 'assets/brand/quick-soft-logo-dark.svg'
      : 'assets/brand/quick-soft-logo-light.svg'
  );

  constructor() {
    effect(() => {
      const id = this.activeThemeId();
      this.document.documentElement.setAttribute('data-theme', id);
      try {
        localStorage.setItem(STORAGE_KEY, id);
      } catch {
        // Storage unavailable
      }
    });
  }

  setTheme(id: ThemeId): void {
    this.activeThemeId.set(id);
  }

  private readInitialTheme(): ThemeId {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && this.themes.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'signature';
  }
}
