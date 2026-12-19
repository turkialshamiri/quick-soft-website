import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section id="about" class="qs-section">
      <div class="qs-container">
        <div class="qs-section-head" appReveal>
          <span class="qs-eyebrow">{{ lang.t().about.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().about.title }}</h2>
          <p class="qs-lead">{{ lang.t().about.lead }}</p>
        </div>

        <div class="about-layout">
          <div class="about-story" appReveal>
            <div class="about-paragraphs">
              @for (p of lang.t().about.paragraphs; track $index) {
                <p>{{ p }}</p>
              }
            </div>

            <div class="philosophy-quote">
              <span class="quote-bar" aria-hidden="true"></span>
              <p>{{ lang.t().brand.philosophy }}</p>
            </div>
          </div>

          <div class="pillars-grid">
            @for (pillar of lang.t().about.pillars; track $index; let i = $index) {
              <article class="qs-card pillar-card" appReveal [revealDelay]="i * 70">
                <div class="pillar-icon">
                  <app-icon [name]="pillar.icon" [size]="22" />
                </div>
                <h3>{{ pillar.title }}</h3>
                <p>{{ pillar.text }}</p>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
      gap: clamp(2rem, 5vw, 4.25rem);
      align-items: start;
    }
    .about-lead { margin-bottom: 1.25rem; }
    .about-paragraphs {
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      color: var(--text-secondary);
      font-size: var(--text-base);
      margin-bottom: 1.75rem;
    }
    .about-paragraphs p { margin: 0; }
    .philosophy-quote {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      padding: 1rem 1.2rem;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
    }
    .quote-bar {
      width: 4px;
      align-self: stretch;
      border-radius: 4px;
      background: var(--brand-accent);
      flex-shrink: 0;
    }
    .philosophy-quote p {
      margin: 0;
      font-weight: 700;
      color: var(--text-primary);
      font-size: var(--text-base);
    }
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.15rem;
    }
    .pillar-card {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }
    .pillar-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--brand-accent-soft);
      border: 1px solid var(--brand-accent-border);
      color: var(--brand-accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .pillar-card h3 {
      margin: 0;
      font-size: var(--text-base);
      font-weight: 700;
      color: var(--text-primary);
    }
    .pillar-card p {
      margin: 0;
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: 1.65;
    }
    @media (max-width: 920px) {
      .about-layout { grid-template-columns: 1fr; gap: 1.5rem; }
    }
    @media (max-width: 600px) {
      .about-lead { margin-bottom: 0.85rem; }
      .about-paragraphs { gap: 0.7rem; margin-bottom: 1.15rem; font-size: 0.88rem; }
      .philosophy-quote { padding: 0.85rem 1rem; }
      .philosophy-quote p { font-size: 0.9rem; }
      .pillars-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.7rem; }
      .pillar-card { padding: 1rem 0.9rem; gap: 0.5rem; border-radius: var(--radius-md); }
      .pillar-icon { width: 36px; height: 36px; border-radius: 10px; }
      .pillar-card h3 { font-size: 0.88rem; line-height: 1.35; }
      .pillar-card p { font-size: 0.78rem; line-height: 1.55; }
    }
  `,
})
export class AboutComponent {
  readonly lang = inject(LanguageService);
}
