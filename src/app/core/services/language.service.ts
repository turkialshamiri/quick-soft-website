import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { AR_TRANSLATIONS } from '../i18n/ar';
import { EN_TRANSLATIONS } from '../i18n/en';
import { LangCode, TranslationDictionary } from '../i18n/translations.types';

const STORAGE_KEY = 'qs_lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  readonly lang = signal<LangCode>(this.readInitialLang());
  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly t = computed<TranslationDictionary>(() =>
    this.lang() === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS
  );

  constructor() {
    effect(() => {
      const code = this.lang();
      const dict = this.t();
      const html = this.document.documentElement;
      html.lang = code;
      html.dir = code === 'ar' ? 'rtl' : 'ltr';
      this.document.title = dict.meta.title;

      const metaDesc = this.document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', dict.meta.description);
      }

      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Storage unavailable
      }
    });
  }

  setLang(code: LangCode): void {
    this.lang.set(code);
  }

  toggleLang(): void {
    this.lang.update((curr) => (curr === 'ar' ? 'en' : 'ar'));
  }

  private readInitialLang(): LangCode {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  }
}
