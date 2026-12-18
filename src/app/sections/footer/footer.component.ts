import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ContactService } from '../../core/services/contact.service';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IconComponent],
  template: `
    <footer class="site-footer">
      <div class="qs-footer-dots" aria-hidden="true"></div>
      <img
        src="assets/brand/quick-soft-icon-dark.svg"
        alt=""
        class="f-watermark"
        width="310"
        height="310"
        loading="lazy"
        aria-hidden="true"
      />

      <div class="qs-container f-inner">
        <!-- Upper Brand + Direct Contact Split Band -->
        <div class="f-top">
          <div class="f-brand">
            <a href="#home" class="f-logo-link" aria-label="Quick Soft">
              <img
                src="assets/brand/quick-soft-logo-dark.svg"
                alt="Quick Soft | كويك سوفت"
                class="f-logo"
                width="176"
                height="54"
              />
            </a>
            <p class="f-desc">{{ lang.t().brand.shortDesc }}</p>
            <div class="f-tagline ltr-text">
              <span class="f-px" aria-hidden="true"><i></i><i></i><i></i></span>
              <span>{{ lang.t().brand.tagline }}</span>
            </div>
          </div>

          <div class="qs-footer-card f-contact-card">
            <div class="fc-head">
              <span class="fc-title">{{ lang.t().footer.directTitle }}</span>
              <a href="#contact" class="fc-cta">
                <span>{{ lang.t().footer.startCta }}</span>
                <app-icon name="arrow" [size]="15" class="dir-arrow" />
              </a>
            </div>
            <div class="fc-phones">
              @for (p of contactService.phones; track p.display) {
                <a [href]="p.telHref" class="qs-footer-pill ltr-text">
                  <app-icon name="phone" [size]="15" class="fc-ico" />
                  <span>{{ p.display }}</span>
                </a>
              }
            </div>
          </div>
        </div>

        <!-- Middle Structured Navigation Grid -->
        <div class="f-mid">
          <div class="f-col">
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

          <div class="f-col">
            <h4>{{ lang.t().footer.servicesHeading }}</h4>
            <ul>
              @for (srv of lang.t().services.items.slice(0, 5); track srv.id) {
                <li><a href="#services">{{ srv.title }}</a></li>
              }
            </ul>
          </div>

          <div class="f-col f-col--wide">
            <h4>{{ lang.t().footer.productsHeading }}</h4>
            <ul>
              @for (prod of lang.t().products.items; track prod.id) {
                <li><a href="#products">{{ prod.title }}</a></li>
              }
            </ul>
          </div>

          <div class="f-col f-col--wide">
            <div class="f-quote-box">
              <span class="q-lbl">{{ lang.t().footer.philosophyLabel }}</span>
              <p>«{{ lang.t().brand.philosophy }}»</p>
              <span class="q-sub ltr-text">
                {{ lang.isRtl() ? 'We turn ideas into intelligent digital solutions.' : 'نحوّل الأفكار إلى حلول رقمية تصنع الفرق.' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Bottom Legal & Back-to-Top Bar -->
        <div class="f-bottom">
          <span class="f-copy">&copy; {{ year }} {{ lang.t().footer.copyright }}</span>
          <button type="button" class="f-top-btn" (click)="scrollToTop()">
            <span>{{ lang.t().footer.backToTop }}</span>
            <span class="up-arrow" aria-hidden="true">&uarr;</span>
          </button>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .site-footer { position: relative; overflow: hidden; background: var(--bg-dark-band); color: var(--text-on-dark); border-top: 3px solid var(--brand-accent); }
    .f-watermark { position: absolute; inset-inline-end: -48px; bottom: -62px; width: 300px; height: 300px; opacity: .045; pointer-events: none; }
    .f-inner { position: relative; z-index: 2; padding-block: clamp(2.4rem, 4.8vw, 3.6rem) 1.65rem; }
    .f-top { display: flex; align-items: center; justify-content: space-between; gap: 2rem; padding-bottom: 2rem; border-bottom: 1px solid var(--border-on-dark); }
    .f-brand { max-width: 460px; }
    .f-logo-link { display: inline-block; margin-bottom: .75rem; }
    .f-logo { height: 48px; width: auto; }
    .f-desc { margin: 0 0 .85rem; font-size: var(--text-sm); color: var(--text-on-dark-muted); line-height: 1.75; }
    .f-tagline { display: inline-flex; align-items: center; gap: .5rem; padding: .34rem .85rem; border-radius: var(--radius-pill); background: rgba(212,136,42,.12); border: 1px solid rgba(212,136,42,.38); color: #F4C98A; font-size: var(--text-xs); font-weight: 700; }
    .f-px { display: inline-flex; gap: 2.5px; }
    .f-px i { width: 5px; height: 5px; border-radius: 1px; background: var(--brand-accent); display: block; }
    .f-contact-card { padding: 1.15rem 1.25rem; min-width: 380px; display: flex; flex-direction: column; gap: .8rem; }
    .fc-head { display: flex; align-items: center; justify-content: space-between; gap: .85rem; }
    .fc-title { font-size: var(--text-sm); font-weight: 700; color: #fff; }
    .fc-cta { display: inline-flex; align-items: center; gap: .4rem; background: var(--brand-accent); color: #fff; font-size: var(--text-xs); font-weight: 700; padding: .48rem .9rem; border-radius: var(--radius-sm); white-space: nowrap; transition: background-color var(--dur-fast) ease; }
    .fc-cta:hover { background: var(--brand-accent-hover); }
    .fc-phones { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; direction: ltr; }
    .fc-ico, .up-arrow { color: var(--brand-accent); }
    .f-mid { display: grid; grid-template-columns: .85fr 1.1fr 1.15fr 1.1fr; gap: 1.85rem; padding-block: 2rem 1.85rem; }
    .f-col h4 { margin: 0 0 .9rem; font-size: var(--text-sm); font-weight: 700; color: #fff; display: flex; align-items: center; gap: .45rem; }
    .f-col h4::before { content: ""; width: 7px; height: 7px; border-radius: 2px; background: var(--brand-accent); }
    .f-col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .55rem; }
    .f-col a { font-size: var(--text-sm); color: var(--text-on-dark-muted); transition: color var(--dur-fast) ease; }
    .f-col a:hover { color: var(--brand-accent); }
    .f-quote-box { background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.1); border-inline-start: 3px solid var(--brand-accent); border-radius: var(--radius-md); padding: 1rem 1.15rem; display: flex; flex-direction: column; gap: .55rem; }
    .q-lbl { font-size: var(--text-xs); font-weight: 700; color: #F4C98A; }
    .f-quote-box p { margin: 0; font-size: var(--text-sm); font-weight: 700; color: #fff; line-height: 1.65; }
    .q-sub { font-size: var(--text-xs); color: var(--text-on-dark-muted); opacity: .85; }
    .f-bottom { padding-top: 1.25rem; border-top: 1px solid var(--border-on-dark); display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .f-copy { font-size: var(--text-xs); color: var(--text-on-dark-muted); }
    .f-top-btn { display: inline-flex; align-items: center; gap: .45rem; padding: .42rem .9rem; border-radius: var(--radius-pill); background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.15); color: #fff; font-size: var(--text-xs); font-weight: 600; }
    .f-top-btn:hover { border-color: var(--brand-accent); background: rgba(212,136,42,.15); }
    :host-context(html[dir="rtl"]) .dir-arrow { transform: scaleX(-1); }
    @media (max-width: 960px) { .f-top { flex-direction: column; align-items: stretch; gap: 1.35rem; } .f-brand { max-width: 100%; } .f-contact-card { min-width: 0; } .f-mid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.6rem 2rem; } }
    @media (max-width: 580px) { .f-logo { height: 40px; } .fc-head { flex-direction: column; align-items: stretch; } .fc-cta { justify-content: center; padding: .68rem; } .fc-phones { grid-template-columns: 1fr; } .f-mid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.35rem 1rem; } .f-col--wide { grid-column: 1 / -1; } .f-bottom { flex-direction: column; text-align: center; } }
  `,
})
export class FooterComponent {
  readonly lang = inject(LanguageService);
  readonly contactService = inject(ContactService);
  readonly year = new Date().getFullYear();

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
