import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ContactService } from '../../core/services/contact.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="qs-container footer-grid">
        <!-- Brand Column -->
        <div class="footer-brand">
          <img
            src="assets/brand/quick-soft-logo-dark.svg"
            alt="Quick Soft | كويك سوفت"
            class="footer-logo"
            width="180"
            height="55"
          />
          <p class="footer-desc">{{ lang.t().brand.shortDesc }}</p>
          <p class="footer-tagline ltr-text">{{ lang.t().brand.tagline }}</p>
        </div>

        <!-- Navigation Links -->
        <div class="footer-col">
          <h4>{{ lang.t().footer.navHeading }}</h4>
          <ul>
            <li><a href="#home">{{ lang.t().nav.home }}</a></li>
            <li><a href="#about">{{ lang.t().nav.about }}</a></li>
            <li><a href="#services">{{ lang.t().nav.services }}</a></li>
            <li><a href="#products">{{ lang.t().nav.products }}</a></li>
            <li><a href="#work">{{ lang.t().nav.work }}</a></li>
            <li><a href="#contact">{{ lang.t().nav.contact }}</a></li>
          </ul>
        </div>

        <!-- Services Links -->
        <div class="footer-col">
          <h4>{{ lang.t().footer.servicesHeading }}</h4>
          <ul>
            @for (srv of lang.t().services.items.slice(0, 5); track srv.id) {
              <li><a href="#services">{{ srv.title }}</a></li>
            }
          </ul>
        </div>

        <!-- Products & Contact -->
        <div class="footer-col">
          <h4>{{ lang.t().footer.productsHeading }}</h4>
          <ul>
            @for (prod of lang.t().products.items; track prod.id) {
              <li><a href="#products">{{ prod.title }}</a></li>
            }
          </ul>
          <h4 class="contact-h4">{{ lang.t().footer.contactHeading }}</h4>
          <ul class="footer-phones">
            @for (p of contactService.phones; track p.display) {
              <li><a [href]="p.telHref" class="ltr-text">{{ p.display }}</a></li>
            }
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="qs-container bottom-inner">
          <span>&copy; {{ year }} {{ lang.t().footer.copyright }}</span>
          <span class="bottom-phil">{{ lang.t().brand.philosophy }}</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      background: var(--bg-footer);
      color: var(--text-on-dark);
      border-top: 3px solid var(--brand-accent);
    }
    .footer-grid {
      padding-block: clamp(3rem, 5.5vw, 4.5rem) clamp(2rem, 4vw, 3rem);
      display: grid;
      grid-template-columns: minmax(0, 1.45fr) repeat(3, minmax(0, 1fr));
      gap: 2.25rem;
    }
    .footer-logo { height: 48px; width: auto; margin-bottom: 1rem; }
    .footer-desc {
      margin: 0 0 0.85rem;
      font-size: var(--text-sm);
      color: var(--text-on-dark-muted);
      line-height: 1.72;
      max-width: 340px;
    }
    .footer-tagline {
      margin: 0;
      font-size: var(--text-xs);
      font-weight: 700;
      color: #F4C98A;
      letter-spacing: 0.03em;
    }
    .footer-col h4 {
      margin: 0 0 0.9rem;
      font-size: var(--text-sm);
      font-weight: 700;
      color: #FFFFFF;
    }
    .contact-h4 { margin-top: 1.35rem !important; }
    .footer-col ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .footer-col a {
      font-size: var(--text-sm);
      color: var(--text-on-dark-muted);
      transition: color var(--dur-fast) ease;
    }
    .footer-col a:hover { color: var(--brand-accent); }
    .footer-phones a { font-weight: 700; color: #FFFFFF; }
    .footer-bottom {
      border-top: 1px solid var(--border-on-dark);
      padding-block: 1.25rem;
    }
    .bottom-inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.75rem;
      font-size: var(--text-xs);
      color: var(--text-on-dark-muted);
    }
    .bottom-phil { color: #F4C98A; font-weight: 600; }
    @media (max-width: 920px) {
      .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 560px) {
      .footer-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class FooterComponent {
  readonly lang = inject(LanguageService);
  readonly contactService = inject(ContactService);
  readonly year = new Date().getFullYear();
}
