import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="home" class="hero">
      <div class="hero-dots" aria-hidden="true"></div>
      <div class="hero-horizon" aria-hidden="true"></div>

      <div class="qs-container hero-grid">
        <!-- Editorial Copy Column -->
        <div class="hero-copy">
          <div class="hero-eyebrow">
            <span class="pixel-cluster" aria-hidden="true">
              <i></i><i></i><i></i>
            </span>
            <span>{{ lang.t().hero.eyebrow }}</span>
          </div>

          <h1 class="hero-title">{{ lang.t().hero.headline }}</h1>
          <p class="hero-sub">{{ lang.t().hero.subheadline }}</p>

          <div class="hero-actions qs-mob-cta-grid">
            <a href="#products" class="qs-btn qs-btn--accent">
              <span>{{ lang.t().hero.primaryCta }}</span>
              <app-icon name="arrow" [size]="17" class="dir-arrow" />
            </a>
            <a href="#contact" class="qs-btn qs-btn--ghost-dark">
              <span>{{ lang.t().hero.secondaryCta }}</span>
            </a>
          </div>

          <div class="hero-philosophy">
            <img
              src="assets/brand/quick-soft-icon-dark.svg"
              alt=""
              width="28"
              height="28"
              aria-hidden="true"
            />
            <span>{{ lang.t().hero.philosophyLabel }}</span>
          </div>
        </div>

        <!-- Distinctive Interactive Product Showcase Stage -->
        <div class="hero-stage">
          <div class="stage-frame">
            <div class="stage-top">
              <div class="stage-tabs qs-mob-2col" role="tablist" [attr.aria-label]="lang.t().hero.stageLabel">
                @for (tab of lang.t().hero.stageTabs; track tab.id) {
                  <button
                    type="button"
                    role="tab"
                    class="stage-tab"
                    [class.is-active]="activeTab() === tab.id"
                    [attr.aria-selected]="activeTab() === tab.id"
                    (click)="activeTab.set(tab.id)"
                  >
                    {{ tab.label }}
                  </button>
                }
              </div>
            </div>

            <div class="stage-viewport">
              @if (activeProduct(); as prod) {
                <div class="stage-meta">
                  <span class="stage-badge">{{ prod.badge }}</span>
                  <strong class="stage-name">{{ prod.title }}</strong>
                </div>

                @if (prod.images[0].kind === 'web') {
                  <div class="qs-win-frame">
                    <div class="qs-win-bar" style="justify-content:space-between;align-items:center;">
                      <span class="b-dots"><i></i><i></i><i></i></span>
                      <span class="b-label">{{ prod.images[0].caption }}</span>
                    </div>
                    <img
                      [src]="prod.images[0].src"
                      [alt]="prod.images[0].alt"
                      class="browser-img"
                      width="1280"
                      height="608"
                    />
                  </div>
                } @else {
                  <div class="mobile-pair">
                    @for (img of prod.images.slice(0, 2); track img.src; let i = $index) {
                      <div class="phone-shell" [class.phone-shell--offset]="i === 1">
                        <img
                          [src]="img.src"
                          [alt]="img.alt"
                          width="360"
                          height="720"
                        />
                      </div>
                    }
                  </div>
                }
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero { position: relative; background: var(--bg-hero); color: var(--text-on-dark); padding-block: clamp(3.5rem, 6.5vw, 5.75rem) clamp(4rem, 7vw, 6.25rem); overflow: hidden; border-bottom: 3px solid var(--brand-accent); }
    .hero-dots { position: absolute; inset: 0; background-image: radial-gradient(var(--grid-dot-dark) 1.3px, transparent 1.3px); background-size: 26px 26px; pointer-events: none; }
    .hero-horizon { position: absolute; inset-inline-end: -8%; bottom: -24%; width: 540px; height: 540px; background: radial-gradient(circle, rgba(212,136,42,.16) 0%, transparent 66%); pointer-events: none; }
    .hero-grid { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.1fr); align-items: center; gap: clamp(2rem, 4.5vw, 3.75rem); }
    .hero-copy, .hero-stage { min-width: 0; }
    .hero-eyebrow { display: inline-flex; align-items: center; gap: .6rem; padding: .4rem .9rem; border-radius: var(--radius-pill); background: rgba(255,255,255,.07); border: 1px solid rgba(212,136,42,.42); font-size: var(--text-xs); font-weight: 600; color: #F4C98A; margin-bottom: 1.3rem; }
    .pixel-cluster { display: inline-flex; gap: 3px; align-items: flex-end; }
    .pixel-cluster i { width: 5px; height: 5px; border-radius: 1px; background: var(--brand-accent); display: block; }
    .pixel-cluster i:nth-child(2) { height: 8px; }
    .hero-title { margin: 0 0 1.2rem; font-size: var(--text-hero); font-weight: 700; line-height: 1.14; letter-spacing: -.025em; color: var(--text-on-dark); }
    .hero-sub { margin: 0 0 1.8rem; font-size: clamp(1rem, 1.3vw, 1.125rem); color: var(--text-on-dark-muted); line-height: 1.75; max-width: 540px; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: .85rem; margin-bottom: 1.9rem; }
    .hero-philosophy { display: inline-flex; align-items: center; gap: .7rem; padding-top: 1.3rem; border-top: 1px solid var(--border-on-dark); font-size: var(--text-sm); color: var(--text-on-dark-muted); font-weight: 500; }
    :host-context(html[dir="rtl"]) .dir-arrow { transform: scaleX(-1); }
    .stage-frame { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); border-radius: var(--radius-xl); padding: 1rem; box-shadow: 0 28px 64px rgba(0,0,0,.36); backdrop-filter: blur(8px); max-width: 100%; overflow: hidden; }
    .stage-top { margin-bottom: .85rem; }
    .stage-tabs { display: flex; flex-wrap: wrap; gap: .35rem; }
    .stage-tab { padding: .42rem .85rem; border-radius: var(--radius-sm); border: 1px solid transparent; background: transparent; color: var(--text-on-dark-muted); font-size: var(--text-xs); font-weight: 600; transition: all var(--dur-fast) ease; }
    .stage-tab:hover { color: #fff; background: rgba(255,255,255,.07); }
    .stage-tab.is-active { background: var(--brand-accent); color: #fff; }
    .stage-viewport { background: rgba(8,20,23,.65); border: 1px solid rgba(255,255,255,.09); border-radius: var(--radius-lg); padding: 1rem; min-height: 335px; display: flex; flex-direction: column; gap: .8rem; }
    .stage-meta { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; }
    .stage-badge { font-size: .72rem; font-weight: 700; color: #F4C98A; background: rgba(212,136,42,.16); border: 1px solid rgba(212,136,42,.36); padding: .2rem .65rem; border-radius: var(--radius-pill); }
    .stage-name { font-size: var(--text-sm); color: #fff; }
    .b-dots { display: flex; gap: 5px; }
    .b-label { font-size: .72rem; color: var(--text-on-dark-muted); }
    .browser-img { width: 100%; height: 242px; object-fit: cover; object-position: top; }
    .mobile-pair { display: flex; justify-content: center; align-items: flex-start; gap: 1rem; padding-top: .25rem; }
    .phone-shell { width: 152px; border-radius: 20px; padding: 5px; background: #0A1619; border: 1.5px solid rgba(255,255,255,.18); box-shadow: 0 16px 32px rgba(0,0,0,.4); overflow: hidden; }
    .phone-shell--offset { margin-top: 1rem; }
    .phone-shell img { width: 100%; height: 240px; object-fit: cover; object-position: top; border-radius: 15px; }
    @media (max-width: 980px) { .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; } .stage-viewport { min-height: 240px; } .browser-img { height: 190px; } }
    @media (max-width: 600px) { .hero { padding-block: 1.75rem 2.2rem; } .hero-eyebrow { margin-bottom: .9rem; font-size: .7rem; padding: .34rem .75rem; } .hero-title { margin-bottom: .8rem; line-height: 1.24; text-wrap: balance; } .hero-sub { font-size: .9rem; margin-bottom: 1.15rem; } .hero-actions { margin-bottom: 1.15rem; } .hero-philosophy { padding-top: .85rem; font-size: .8rem; } .stage-frame, .stage-viewport { padding: .75rem; } .stage-tab { text-align: center; background: rgba(255,255,255,.04); } .stage-viewport { min-height: 0; } .stage-meta { flex-direction: column; align-items: flex-start; gap: .35rem; } .browser-img { height: 175px; } .phone-shell { width: 126px; } .phone-shell img { height: 198px; } }
  `,
})
export class HeroComponent {
  readonly lang = inject(LanguageService);
  readonly activeTab = signal<string>('healthcare');

  readonly activeProduct = computed(() => {
    const id = this.activeTab();
    return this.lang.t().products.items.find((p) => p.id === id) ?? this.lang.t().products.items[0];
  });
}
