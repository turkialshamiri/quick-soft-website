import { Component, inject, output } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ProductSpec } from '../../core/i18n/translations.types';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section id="products" class="qs-section">
      <div class="qs-container">
        <div class="qs-section-head" appReveal>
          <span class="qs-eyebrow">{{ lang.t().products.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().products.title }}</h2>
          <p class="qs-lead">{{ lang.t().products.lead }}</p>
        </div>

        <div class="products-stack">
          @for (prod of lang.t().products.items; track prod.id; let i = $index) {
            <article class="qs-card product-row" [class.product-row--reverse]="i % 2 === 1" appReveal>
              <!-- Visual Showcase Column -->
              <div class="product-visual" [class.product-visual--dark]="i % 2 === 1">
                <div class="visual-dots" aria-hidden="true"></div>

                @if (prod.id === 'healthcare') {
                  <div class="web-stack">
                    <div class="qs-win-frame">
                      <div class="qs-win-bar"><i></i><i></i><i></i></div>
                      <img [src]="prod.images[0].src" [alt]="prod.images[0].alt" loading="lazy" />
                    </div>
                    <div class="qs-win-frame win-frame--float">
                      <img [src]="prod.images[1].src" [alt]="prod.images[1].alt" loading="lazy" />
                    </div>
                  </div>
                } @else if (prod.id === 'education') {
                  <div class="edu-combo">
                    <div class="qs-win-frame win-frame--edu">
                      <div class="qs-win-bar"><i></i><i></i><i></i></div>
                      <img [src]="prod.images[0].src" [alt]="prod.images[0].alt" loading="lazy" />
                    </div>
                    <div class="qs-phone-frame phone-frame--edu">
                      <img [src]="prod.images[2].src" [alt]="prod.images[2].alt" loading="lazy" />
                    </div>
                  </div>
                } @else {
                  <div class="phones-pair">
                    @for (img of prod.images.slice(0, 2); track img.src; let pIdx = $index) {
                      <div class="qs-phone-frame" [class.phone-frame--stagger]="pIdx === 1">
                        <img [src]="img.src" [alt]="img.alt" loading="lazy" />
                      </div>
                    }
                  </div>
                }
              </div>

              <!-- Editorial Details Column -->
              <div class="product-copy">
                <span class="prod-badge">{{ prod.badge }}</span>
                <h3 class="prod-title">{{ prod.title }}</h3>
                <p class="prod-sub">{{ prod.subtitle }}</p>
                <p class="prod-summary">{{ prod.summary }}</p>

                @if (prod.voicePrompt) {
                  <div class="voice-box">
                    <div class="voice-head">
                      <span class="voice-ico"><app-icon name="mic" [size]="16" /></span>
                      <strong>{{ prod.highlightLabel }}</strong>
                    </div>
                    <p class="voice-quote">{{ prod.voicePrompt }}</p>
                    <div class="voice-result">
                      <app-icon name="check" [size]="14" />
                      <span>{{ prod.voiceResultMeta }}</span>
                    </div>
                  </div>
                }

                <ul class="cap-grid">
                  @for (cap of prod.capabilities; track $index) {
                    <li>
                      <app-icon name="check" [size]="14" class="cap-check" />
                      <span>{{ cap }}</span>
                    </li>
                  }
                </ul>

                @if (prod.customerAppItems?.length) {
                  <div class="sub-app-box">
                    <strong>{{ prod.customerAppTitle }}</strong>
                    <div class="sub-app-tags">
                      @for (item of prod.customerAppItems; track $index) {
                        <span>{{ item }}</span>
                      }
                    </div>
                  </div>
                }

                <div class="prod-actions qs-mob-cta-grid">
                  <button type="button" class="qs-btn qs-btn--primary" (click)="selected.emit(prod)">
                    <span>{{ prod.ctaLabel }}</span>
                    <app-icon name="arrow" [size]="16" class="dir-arrow" />
                  </button>
                  <a href="#contact" class="qs-btn qs-btn--outline" (click)="inquire.emit(prod.title)">
                    {{ lang.t().products.inquireProduct }}
                  </a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .products-stack { display: flex; flex-direction: column; gap: 2rem; }
    .product-row {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      overflow: hidden;
    }
    .product-row--reverse .product-visual { order: 2; }
    .product-visual { position: relative; background: var(--bg-surface); padding: clamp(1.4rem, 3vw, 2.3rem); display: flex; align-items: center; justify-content: center; min-height: 350px; overflow: hidden; }
    .product-visual--dark { background: var(--bg-dark-band); }
    .visual-dots { position: absolute; inset: 0; background-image: radial-gradient(var(--grid-dot) 1.3px, transparent 1.3px); background-size: 20px 20px; pointer-events: none; }
    .product-visual--dark .visual-dots { background-image: radial-gradient(var(--grid-dot-dark) 1.3px, transparent 1.3px); }
    .web-stack, .edu-combo { position: relative; z-index: 2; width: 100%; max-width: 490px; padding-bottom: 2.2rem; }
    .win-frame--float { position: absolute; bottom: 0; inset-inline-end: -8px; width: 56%; border: 2px solid var(--brand-accent); }
    .win-frame--edu { width: 86%; }
    .phone-frame--edu { position: absolute; bottom: 0; inset-inline-end: 0; width: 146px; }
    .phone-frame--edu img { height: 266px; }
    .phones-pair { position: relative; z-index: 2; display: flex; align-items: flex-start; justify-content: center; gap: 1.1rem; }
    .phone-frame--stagger { margin-top: 1.5rem; }
    .product-copy { padding: clamp(1.5rem, 3vw, 2.5rem); display: flex; flex-direction: column; justify-content: center; }
    .prod-badge { display: inline-block; align-self: flex-start; font-size: var(--text-xs); font-weight: 700; color: var(--brand-accent); background: var(--brand-accent-soft); border: 1px solid var(--brand-accent-border); padding: .26rem .78rem; border-radius: var(--radius-pill); margin-bottom: .8rem; }
    .prod-title { margin: 0 0 .35rem; font-size: var(--text-2xl); font-weight: 700; color: var(--text-primary); }
    .prod-sub { margin: 0 0 .8rem; font-size: var(--text-sm); font-weight: 600; color: var(--brand-accent); }
    .prod-summary { margin: 0 0 1.15rem; font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.72; }
    .voice-box { padding: .85rem 1rem; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--brand-accent-border); margin-bottom: 1.1rem; display: flex; flex-direction: column; gap: .42rem; }
    .voice-head { display: flex; align-items: center; gap: .5rem; font-size: var(--text-xs); color: var(--brand-accent); }
    .voice-ico { width: 26px; height: 26px; border-radius: 50%; background: var(--brand-accent); color: #fff; display: inline-flex; align-items: center; justify-content: center; }
    .voice-quote { margin: 0; font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
    .voice-result { display: inline-flex; align-items: center; gap: .4rem; font-size: var(--text-xs); color: var(--text-secondary); font-weight: 600; }
    .cap-grid { list-style: none; margin: 0 0 1.2rem; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .48rem .85rem; }
    .cap-grid li { display: flex; align-items: flex-start; gap: .45rem; font-size: .84rem; color: var(--text-secondary); }
    .cap-check { color: var(--brand-accent); margin-top: 3px; }
    .sub-app-box { padding: .8rem .95rem; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-subtle); margin-bottom: 1.2rem; }
    .sub-app-box strong { display: block; font-size: var(--text-xs); color: var(--text-primary); margin-bottom: .45rem; }
    .sub-app-tags { display: flex; flex-wrap: wrap; gap: .38rem; }
    .sub-app-tags span { font-size: .76rem; font-weight: 600; color: var(--text-secondary); background: var(--bg-card); border: 1px solid var(--border-subtle); padding: .2rem .58rem; border-radius: var(--radius-pill); }
    .prod-actions { display: flex; flex-wrap: wrap; gap: .72rem; margin-top: auto; }
    :host-context(html[dir="rtl"]) .dir-arrow { transform: scaleX(-1); }
    @media (max-width: 960px) { .product-row { grid-template-columns: 1fr; } .product-row--reverse .product-visual { order: 0; } }
    @media (max-width: 600px) { .products-stack { gap: 1.25rem; } .product-visual { min-height: 0; padding: 1.15rem .95rem; } .web-stack, .edu-combo { padding-bottom: 1.4rem; } .phone-frame--edu { width: 112px; } .phone-frame--edu img { height: 196px; } .product-copy { padding: 1.15rem 1rem 1.25rem; } .prod-summary { font-size: .84rem; margin-bottom: .9rem; } .cap-grid { grid-template-columns: 1fr; gap: .38rem; margin-bottom: 1rem; } .qs-phone-frame { width: 136px; } .qs-phone-frame img { height: 238px; } }
  `,
})
export class ProductsComponent {
  readonly lang = inject(LanguageService);
  readonly selected = output<ProductSpec>();
  readonly inquire = output<string>();
}
