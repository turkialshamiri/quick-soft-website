import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-founders',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="founders" class="qs-section">
      <div class="qs-container">
        <div class="qs-section-head qs-section-head--center" appReveal>
          <span class="qs-eyebrow">{{ lang.t().founders.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().founders.title }}</h2>
          <p class="qs-lead">{{ lang.t().founders.lead }}</p>
        </div>

        <div class="founders-grid">
          @for (member of lang.t().founders.members; track $index; let i = $index) {
            <article class="qs-card founder-card" appReveal [revealDelay]="i * 80">
              <div class="founder-monogram" aria-hidden="true">
                <span>{{ member.initials }}</span>
              </div>
              <h3 class="founder-name">{{ member.name }}</h3>
              <span class="founder-accent" aria-hidden="true"></span>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .founders-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.35rem;
      max-width: 960px;
      margin-inline: auto;
    }
    .founder-card {
      padding: 2.15rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1.05rem;
    }
    .founder-card:hover { transform: translateY(-3px); }
    .founder-monogram {
      width: 68px;
      height: 68px;
      border-radius: 18px;
      background: var(--bg-dark-band);
      border: 1.5px solid var(--brand-accent-border);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.03em;
    }
    .founder-name {
      margin: 0;
      font-size: 1.18rem;
      font-weight: 700;
      color: var(--text-primary);
    }
    .founder-accent {
      width: 36px;
      height: 3px;
      border-radius: 99px;
      background: var(--brand-accent);
    }
    @media (max-width: 760px) {
      .founders-grid { grid-template-columns: 1fr; max-width: 420px; }
    }
  `,
})
export class FoundersComponent {
  readonly lang = inject(LanguageService);
}
