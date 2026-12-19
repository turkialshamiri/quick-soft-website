import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioItem } from '../../core/i18n/translations.types';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

type FilterId = 'all' | 'healthcare' | 'education' | 'finance' | 'travel';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section id="work" class="qs-section qs-section--surface">
      <div class="qs-container">
        <div class="work-header" appReveal>
          <div>
            <span class="qs-eyebrow">{{ lang.t().portfolio.eyebrow }}</span>
            <h2 class="qs-heading">{{ lang.t().portfolio.title }}</h2>
            <p class="qs-lead">{{ lang.t().portfolio.lead }}</p>
          </div>

          <div class="filter-bar" role="tablist" [attr.aria-label]="lang.t().portfolio.eyebrow">
            @for (f of lang.t().portfolio.filters; track f.id) {
              <button
                type="button"
                role="tab"
                class="filter-btn"
                [class.is-active]="activeFilter() === f.id"
                [attr.aria-selected]="activeFilter() === f.id"
                (click)="activeFilter.set(f.id)"
              >
                {{ f.label }}
              </button>
            }
          </div>
        </div>

        <div class="gallery-grid">
          @for (item of filteredItems(); track item.id) {
            <button
              type="button"
              class="qs-card work-card"
              [class.work-card--wide]="item.aspect === 'wide'"
              (click)="lightboxItem.set(item)"
              [attr.aria-label]="item.title + ' — ' + lang.t().portfolio.inspectLabel"
            >
              <div class="work-media" [class.work-media--tall]="item.aspect === 'tall'">
                <img [src]="item.src" [alt]="item.title" loading="lazy" />
              </div>
              <div class="work-meta">
                <strong>{{ item.title }}</strong>
                <span>{{ item.caption }}</span>
              </div>
            </button>
          }
        </div>
      </div>

      @if (lightboxItem(); as active) {
        <div class="lightbox" (click)="lightboxItem.set(null)" role="dialog" aria-modal="true" [attr.aria-label]="active.title">
          <div class="lightbox-card" (click)="$event.stopPropagation()">
            <div class="lightbox-head">
              <div>
                <strong>{{ active.title }}</strong>
                <p>{{ active.caption }}</p>
              </div>
              <button type="button" class="lb-close" (click)="lightboxItem.set(null)" [attr.aria-label]="lang.t().products.closeModal">
                <app-icon name="x" [size]="20" />
              </button>
            </div>
            <div class="lightbox-img-wrap">
              <img [src]="active.src" [alt]="active.title" />
            </div>
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    .work-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.35rem;
      margin-bottom: 2.25rem;
    }
    .work-header > div:first-child {
      max-width: 740px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .filter-bar { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.45rem; }
    .filter-btn {
      padding: 0.5rem 0.95rem;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-subtle);
      background: var(--bg-card);
      color: var(--text-secondary);
      font-size: var(--text-xs);
      font-weight: 600;
      transition: all var(--dur-fast) ease;
    }
    .filter-btn:hover { border-color: var(--brand-accent); color: var(--brand-accent); }
    .filter-btn.is-active {
      background: var(--brand-accent);
      border-color: var(--brand-accent);
      color: #FFFFFF;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.15rem;
    }
    .work-card {
      padding: 0;
      overflow: hidden;
      text-align: start;
      display: flex;
      flex-direction: column;
    }
    .work-card--wide { grid-column: span 2; }
    .work-card:hover { transform: translateY(-4px); }
    .work-media {
      background: var(--bg-surface-alt);
      height: 245px;
      overflow: hidden;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 0.75rem 0.75rem 0;
    }
    .work-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      border-radius: 10px 10px 0 0;
      transition: transform var(--dur-base) var(--ease-out);
    }
    .work-media--tall img {
      width: auto;
      max-width: 82%;
      box-shadow: var(--shadow-md);
    }
    .work-card:hover .work-media img { transform: scale(1.03); }
    .work-meta {
      padding: 1rem 1.15rem;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .work-meta strong { font-size: var(--text-sm); color: var(--text-primary); }
    .work-meta span { font-size: var(--text-xs); color: var(--text-secondary); }

    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 220;
      background: rgba(7, 17, 19, 0.78);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }
    .lightbox-card {
      background: var(--bg-card);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-xl);
      padding: 1.25rem;
      max-width: 920px;
      width: 100%;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .lightbox-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
    .lightbox-head strong { font-size: var(--text-lg); display: block; }
    .lightbox-head p { margin: 0.2rem 0 0; font-size: var(--text-sm); color: var(--text-secondary); }
    .lb-close {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .lightbox-img-wrap {
      overflow: auto;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      padding: 0.5rem;
      display: flex;
      justify-content: center;
    }
    .lightbox-img-wrap img { max-height: 70vh; width: auto; object-fit: contain; border-radius: var(--radius-sm); }

    @media (max-width: 980px) {
      .gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .work-card--wide { grid-column: span 2; }
    }
    @media (max-width: 600px) {
      .work-header { gap: 1rem; margin-bottom: 1.25rem; }
      .filter-bar { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; max-width: 100%; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
      .filter-btn { flex-shrink: 0; padding: 0.44rem 0.85rem; }
      .gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
      .work-card--wide { grid-column: span 2; }
      .work-media { height: 165px; padding: 0.5rem 0.5rem 0; }
      .work-media--tall { height: 185px; }
      .work-meta { padding: 0.75rem 0.8rem; }
      .work-meta strong { font-size: 0.82rem; line-height: 1.35; }
      .work-meta span { font-size: 0.72rem; line-height: 1.45; }
    }
  `,
})
export class PortfolioComponent {
  readonly lang = inject(LanguageService);
  readonly activeFilter = signal<FilterId>('all');
  readonly lightboxItem = signal<PortfolioItem | null>(null);

  readonly filteredItems = computed(() => {
    const f = this.activeFilter();
    const items = this.lang.t().portfolio.items;
    return f === 'all' ? items : items.filter((item) => item.category === f);
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.lightboxItem.set(null);
  }
}
