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
    .hero { position: relative; background: var(--bg-hero); color: var(--text-on-dark); padding-block: clamp(3.25rem, 6vw, 5.25rem) clamp(3.75rem, 6.5vw, 5.75rem); overflow: hidden; border-bottom: 3px solid var(--brand-accent); }
    .hero-dots { position: absolute; inset: 0; background-image: radial-gradient(var(--grid-dot-dark) 1.3px, transparent 1.3px); background-size: 26px 26px; pointer-events: none; }
    .hero-horizon { position: absolute; left: 50%; transform: translateX(-50%); top: -18%; width: 680px; height: 480px; background: radial-gradient(circle, rgba(212,136,42,.15) 0%, transparent 66%); pointer-events: none; }
    .hero-grid { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: clamp(2rem, 4vw, 3rem); }
    .hero-copy { min-width: 0; max-width: 820px; width: 100%; margin-inline: auto; text-align: center; display: flex; flex-direction: column; align-items: center; }
    .hero-stage { min-width: 0; width: 100%; max-width: 900px; margin-inline: auto; }
    .hero-eyebrow { display: inline-flex; align-items: center; gap: .6rem; padding: .4rem .95rem; border-radius: var(--radius-pill); background: rgba(255,255,255,.07); border: 1px solid rgba(212,136,42,.42); font-size: var(--text-xs); font-weight: 600; color: #F4C98A; margin-bottom: 1.25rem; }
    .pixel-cluster { display: inline-flex; gap: 3px; align-items: flex-end; }
    .pixel-cluster i { width: 5px; height: 5px; border-radius: 1px; background: var(--brand-accent); display: block; }
    .pixel-cluster i:nth-child(2) { height: 8px; }
    .hero-title { margin: 0 0 1.1rem; font-size: var(--text-hero); font-weight: 700; line-height: 1.18; letter-spacing: -.025em; color: var(--text-on-dark); text-wrap: balance; }
    .hero-sub { margin: 0 auto 1.75rem; font-size: clamp(1rem, 1.3vw, 1.14rem); color: var(--text-on-dark-muted); line-height: 1.75; max-width: 650px; }
    .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .85rem; margin-bottom: 1.5rem; }
    .hero-philosophy { display: inline-flex; align-items: center; justify-content: center; gap: .7rem; padding-top: 1.15rem; border-top: 1px solid var(--border-on-dark); font-size: var(--text-sm); color: var(--text-on-dark-muted); font-weight: 500; }
    :host-context(html[dir="rtl"]) .dir-arrow { transform: scaleX(-1); }
    .stage-frame { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); border-radius: var(--radius-xl); padding: 1rem; box-shadow: 0 28px 64px rgba(0,0,0,.36); backdrop-filter: blur(8px); max-width: 100%; overflow: hidden; }
    .stage-top { margin-bottom: .85rem; }
    .stage-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: .4rem; }
    .stage-tab { padding: .44rem .95rem; border-radius: var(--radius-sm); border: 1px solid transparent; background: transparent; color: var(--text-on-dark-muted); font-size: var(--text-xs); font-weight: 600; transition: all var(--dur-fast) ease; }
    .stage-tab:hover { color: #fff; background: rgba(255,255,255,.07); }
    .stage-tab.is-active { background: var(--brand-accent); color: #fff; }
    .stage-viewport { background: rgba(8,20,23,.65); border: 1px solid rgba(255,255,255,.09); border-radius: var(--radius-lg); padding: 1.1rem; min-height: 360px; display: flex; flex-direction: column; gap: .85rem; }
    .stage-meta { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; }
    .stage-badge { font-size: .72rem; font-weight: 700; color: #F4C98A; background: rgba(212,136,42,.16); border: 1px solid rgba(212,136,42,.36); padding: .2rem .65rem; border-radius: var(--radius-pill); }
    .stage-name { font-size: var(--text-sm); color: #fff; }
    .b-dots { display: flex; gap: 5px; }
    .b-label { font-size: .72rem; color: var(--text-on-dark-muted); }
    .browser-img { width: 100%; height: 320px; object-fit: cover; object-position: top; }
    .mobile-pair { display: flex; justify-content: center; align-items: flex-start; gap: 1.25rem; padding-top: .25rem; }
    .phone-shell { width: 168px; border-radius: 20px; padding: 5px; background: #0A1619; border: 1.5px solid rgba(255,255,255,.18); box-shadow: 0 16px 32px rgba(0,0,0,.4); overflow: hidden; }
    .phone-shell--offset { margin-top: 1rem; }
    .phone-shell img { width: 100%; height: 278px; object-fit: cover; object-position: top; border-radius: 15px; }
    @media (max-width: 980px) { .hero-grid { gap: 1.65rem; } .stage-viewport { min-height: 250px; } .browser-img { height: 220px; } }
    @media (max-width: 600px) { .hero { padding-block: 1.6rem 2.1rem; } .hero-eyebrow { margin-bottom: .75rem; font-size: .68rem; padding: .3rem .72rem; } .hero-title { margin-bottom: .65rem; line-height: 1.28; } .hero-sub { font-size: .85rem; margin-bottom: 1.05rem; } .hero-actions { width: 100%; margin-bottom: 1.05rem; } .hero-philosophy { padding-top: .8rem; font-size: .78rem; } .stage-frame, .stage-viewport { padding: .75rem; } .stage-tab { text-align: center; background: rgba(255,255,255,.04); } .stage-viewport { min-height: 0; } .stage-meta { flex-direction: column; align-items: center; text-align: center; gap: .35rem; } .browser-img { height: 175px; } .phone-shell { width: 126px; } .phone-shell img { height: 198px; } }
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
