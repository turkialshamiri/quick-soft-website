import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section class="cta-section">
      <div class="qs-container">
        <div class="cta-card" appReveal>
          <div class="cta-dots" aria-hidden="true"></div>
          <div class="cta-content">
            <span class="cta-eyebrow">{{ lang.t().cta.eyebrow }}</span>
            <h2>{{ lang.t().cta.headline }}</h2>
            <p>{{ lang.t().cta.description }}</p>
          </div>
          <div class="cta-action">
            <a href="#contact" class="qs-btn qs-btn--accent">
              <span>{{ lang.t().cta.button }}</span>
              <app-icon name="arrow" [size]="17" class="dir-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta-section { padding-block: clamp(2rem, 4vw, 3.25rem); }
    .cta-card {
      position: relative;
      overflow: hidden;
      background: var(--bg-dark-band);
      color: var(--text-on-dark);
      border-radius: var(--radius-xl);
      border: 1px solid var(--brand-accent-border);
      padding: clamp(2.25rem, 5vw, 3.75rem);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.5rem;
      box-shadow: var(--shadow-lg);
    }
    .cta-dots {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(var(--grid-dot-dark) 1.3px, transparent 1.3px);
      background-size: 24px 24px;
      pointer-events: none;
    }
    .cta-content { position: relative; z-index: 2; max-width: 680px; margin-inline: auto; }
    .cta-eyebrow {
      display: inline-block;
      font-size: var(--text-xs);
      font-weight: 700;
      color: #F4C98A;
      margin-bottom: 0.65rem;
      letter-spacing: 0.04em;
    }
    .cta-content h2 {
      margin: 0 0 0.7rem;
      font-size: var(--text-3xl);
      font-weight: 700;
      line-height: 1.22;
      color: #FFFFFF;
    }
    .cta-content p {
      margin: 0;
      font-size: var(--text-base);
      color: var(--text-on-dark-muted);
      line-height: 1.7;
    }
    .cta-action { position: relative; z-index: 2; }
    :host-context(html[dir="rtl"]) .dir-arrow { transform: scaleX(-1); }
    @media (max-width: 640px) {
      .cta-section { padding-block: 1.5rem; }
      .cta-card { padding: 1.5rem 1.15rem; gap: 1rem; border-radius: var(--radius-lg); }
      .cta-content h2 { font-size: var(--text-3xl); }
      .cta-content p { font-size: 0.84rem; }
      .cta-action, .cta-action .qs-btn { width: 100%; }
    }
  `,
})
export class CtaComponent {
  readonly lang = inject(LanguageService);
}
