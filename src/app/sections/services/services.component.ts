import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RevealDirective, IconComponent],
  template: `
    <section id="services" class="qs-section qs-section--surface">
      <div class="qs-container">
        <div class="qs-section-head" appReveal>
          <span class="qs-eyebrow">{{ lang.t().services.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().services.title }}</h2>
          <p class="qs-lead">{{ lang.t().services.lead }}</p>
        </div>

        <div class="services-grid">
          @for (srv of lang.t().services.items; track srv.id; let i = $index) {
            <article class="qs-card service-card" appReveal [revealDelay]="(i % 4) * 55">
              <div class="service-top">
                <div class="service-icon">
                  <app-icon [name]="srv.icon" [size]="21" />
                </div>
                <span class="service-index ltr-text">0{{ i + 1 }}</span>
              </div>
              <h3>{{ srv.title }}</h3>
              <p>{{ srv.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .services-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.2rem;
    }
    .service-card {
      padding: 1.55rem 1.45rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      position: relative;
    }
    .service-card:hover { transform: translateY(-4px); }
    .service-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.25rem;
    }
    .service-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--brand-accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
    }
    .service-card:hover .service-icon {
      background: var(--brand-accent);
      border-color: var(--brand-accent);
      color: #FFFFFF;
    }
    .service-index {
      font-size: var(--text-xs);
      font-weight: 700;
      color: var(--text-muted);
      opacity: 0.65;
    }
    .service-card h3 {
      margin: 0;
      font-size: 1.02rem;
      font-weight: 700;
      color: var(--text-primary);
      line-height: 1.35;
    }
    .service-card p {
      margin: 0;
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: 1.65;
    }
    @media (max-width: 1080px) {
      .services-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 640px) {
      .services-grid { grid-template-columns: 1fr; gap: 0.75rem; }
      .service-card {
        display: grid;
        grid-template-columns: 42px minmax(0, 1fr);
        grid-template-rows: auto auto;
        column-gap: 0.85rem;
        row-gap: 0.25rem;
        padding: 1rem 1.05rem;
        border-radius: var(--radius-md);
      }
      .service-top {
        grid-row: 1 / span 2;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        gap: 0.35rem;
        margin: 0;
      }
      .service-icon { width: 40px; height: 40px; border-radius: 10px; }
      .service-index { font-size: 0.68rem; }
      .service-card h3 { font-size: 0.93rem; }
      .service-card p { font-size: 0.81rem; line-height: 1.58; }
    }
  `,
})
export class ServicesComponent {
  readonly lang = inject(LanguageService);
}
