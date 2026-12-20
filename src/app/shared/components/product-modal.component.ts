import { Component, HostListener, effect, inject, input, output, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ProductSpec } from '../../core/i18n/translations.types';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (product(); as prod) {
      <div class="modal-backdrop" (click)="closed.emit()" role="dialog" aria-modal="true" [attr.aria-label]="prod.title">
        <div class="modal-panel" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div>
              <span class="modal-badge">{{ prod.badge }}</span>
              <h2>{{ prod.title }}</h2>
              <p class="modal-sub">{{ prod.subtitle }}</p>
            </div>
            <button
              type="button"
              class="close-btn"
              (click)="closed.emit()"
              [attr.aria-label]="lang.t().products.closeModal"
            >
              <app-icon name="x" [size]="20" />
            </button>
          </div>

          <div class="modal-body">
            <!-- Gallery -->
            <div class="gallery-col">
              <div
                class="main-shot"
                [class.main-shot--mobile]="prod.images[selectedIndex()].kind === 'mobile'"
                (pointerdown)="onSwipeStart($event)"
                (pointerup)="onSwipeEnd($event, prod.images.length)"
              >
                <img
                  [src]="prod.images[selectedIndex()].src"
                  [alt]="prod.images[selectedIndex()].alt"
                  draggable="false"
                />
              </div>
              <p class="shot-caption">{{ prod.images[selectedIndex()].caption }}</p>

              @if (prod.images.length > 1) {
                <div class="thumb-row">
                  @for (img of prod.images; track img.src; let i = $index) {
                    <button
                      type="button"
                      class="thumb-btn"
                      [class.is-active]="selectedIndex() === i"
                      (click)="selectedIndex.set(i)"
                      [attr.aria-label]="img.caption"
                    >
                      <img [src]="img.src" [alt]="img.alt" loading="lazy" />
                    </button>
                  }
                </div>
              }
            </div>

            <!-- Capabilities -->
            <div class="details-col">
              <p class="modal-summary">{{ prod.summary }}</p>

              <h3>{{ lang.t().products.capabilitiesHeading }}</h3>
              <ul class="cap-list">
                @for (cap of prod.capabilities; track $index) {
                  <li>
                    <app-icon name="check" [size]="15" class="cap-icon" />
                    <span>{{ cap }}</span>
                  </li>
                }
              </ul>

              @if (prod.customerAppItems?.length) {
                <h3 class="sub-h3">{{ prod.customerAppTitle }}</h3>
                <ul class="cap-list">
                  @for (item of prod.customerAppItems; track $index) {
                    <li>
                      <app-icon name="check" [size]="15" class="cap-icon" />
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              }

              <div class="modal-footer">
                <a href="#contact" class="qs-btn qs-btn--accent" (click)="inquire.emit(prod.title); closed.emit()">
                  {{ lang.t().products.inquireProduct }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: rgba(7, 17, 19, 0.72);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }
    .modal-panel {
      width: 100%;
      max-width: 980px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--bg-card);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-lg);
      padding: 1.5rem;
    }
    .modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border-subtle);
      margin-bottom: 1.25rem;
    }
    .modal-badge {
      display: inline-block;
      font-size: var(--text-xs);
      font-weight: 700;
      color: var(--brand-accent);
      margin-bottom: 0.3rem;
    }
    .modal-header h2 { margin: 0 0 0.2rem; font-size: var(--text-2xl); }
    .modal-sub { margin: 0; color: var(--text-secondary); font-size: var(--text-sm); }
    .close-btn {
      width: 38px;
      height: 38px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .close-btn:hover { border-color: var(--brand-accent); color: var(--brand-accent); }
    .modal-body {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
      gap: 1.5rem;
      align-items: start;
    }
    .main-shot {
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      touch-action: pan-y;
      user-select: none;
    }
    .main-shot img { width: 100%; max-height: 380px; object-fit: contain; border-radius: var(--radius-sm); -webkit-user-drag: none; }
    .main-shot--mobile img { max-height: 410px; width: auto; }
    .shot-caption {
      margin: 0.6rem 0 0.75rem;
      font-size: var(--text-xs);
      color: var(--text-muted);
      text-align: center;
      font-weight: 600;
    }
    .thumb-row { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
    .thumb-btn {
      width: 64px;
      height: 48px;
      padding: 2px;
      border-radius: var(--radius-sm);
      border: 2px solid var(--border-subtle);
      background: var(--bg-surface);
      overflow: hidden;
    }
    .thumb-btn.is-active { border-color: var(--brand-accent); }
    .thumb-btn img { width: 100%; height: 100%; object-fit: cover; border-radius: 4px; }
    .modal-summary { margin: 0 0 1rem; color: var(--text-secondary); font-size: var(--text-sm); line-height: 1.7; }
    .details-col h3 { margin: 0 0 0.65rem; font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
    .sub-h3 { margin-top: 1.1rem !important; }
    .cap-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.48rem;
    }
    .cap-list li {
      display: flex;
      align-items: flex-start;
      gap: 0.55rem;
      font-size: var(--text-sm);
      color: var(--text-secondary);
    }
    .cap-icon { color: var(--brand-accent); margin-top: 3px; }
    .modal-footer { margin-top: 1.35rem; }
    @media (max-width: 820px) {
      .modal-body { grid-template-columns: 1fr; }
    }
  `,
})
export class ProductModalComponent {
  readonly lang = inject(LanguageService);
  readonly product = input<ProductSpec | null>(null);
  readonly closed = output<void>();
  readonly inquire = output<string>();

  readonly selectedIndex = signal(0);
  private swipeStartX: number | null = null;
  private swipeStartY = 0;

  constructor() {
    effect(() => {
      if (this.product()) {
        this.selectedIndex.set(0);
      }
    });
  }

  onSwipeStart(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    this.swipeStartX = event.clientX;
    this.swipeStartY = event.clientY;
  }

  onSwipeEnd(event: PointerEvent, total: number): void {
    if (this.swipeStartX === null || total <= 1) {
      this.swipeStartX = null;
      return;
    }
    const dx = event.clientX - this.swipeStartX;
    const dy = event.clientY - this.swipeStartY;
    this.swipeStartX = null;

    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      const isRtl = this.lang.isRtl();
      const delta = isRtl ? (dx > 0 ? 1 : -1) : dx < 0 ? 1 : -1;
      this.selectedIndex.update((i) => (i + delta + total) % total);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.product()) {
      this.closed.emit();
    }
  }
}
