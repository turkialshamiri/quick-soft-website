import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ContactService, SocialChannel } from '../../core/services/contact.service';

@Component({
  selector: 'app-footer',
  standalone: true,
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
        <!-- Upper Brand + Social & Email Split Band -->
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

          <div class="qs-footer-card f-social-card">
            <div class="fs-head">
              <span class="fs-title">{{ lang.t().footer.directTitle }}</span>
              <a [href]="contactService.emailHref" class="fs-email ltr-text">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{{ contactService.email }}</span>
              </a>
            </div>

            <div class="fs-grid">
              @for (s of contactService.socials; track s.id) {
                <a
                  [href]="s.href"
                  class="fs-pill"
                  [attr.target]="s.href !== '#' ? '_blank' : null"
                  [attr.rel]="s.href !== '#' ? 'noopener noreferrer' : null"
                  [attr.aria-label]="lang.isRtl() ? s.labelAr : s.labelEn"
                  (click)="onSocialClick($event, s)"
                >
                  <span class="fs-ico" [style.color]="s.brandColor" aria-hidden="true">
                    @switch (s.id) {
                      @case ('facebook') {
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                        </svg>
                      }
                      @case ('linkedin') {
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                        </svg>
                      }
                      @case ('whatsapp') {
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                      }
                      @case ('instagram') {
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      }
                      @case ('x') {
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      }
                      @case ('youtube') {
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                        </svg>
                      }
                    }
                  </span>
                  <span>{{ lang.isRtl() ? s.labelAr : s.labelEn }}</span>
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
              <li><a href="#services">{{ lang.t().nav.services }}</a></li>
              <li><a href="#products">{{ lang.t().nav.products }}</a></li>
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
    .f-social-card { padding: 1.15rem 1.25rem; width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: .85rem; }
    .fs-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; }
    .fs-title { font-size: var(--text-sm); font-weight: 700; color: #fff; }
    .fs-email { display: inline-flex; align-items: center; gap: .42rem; padding: .36rem .72rem; border-radius: var(--radius-pill); background: rgba(212,136,42,.14); border: 1px solid rgba(212,136,42,.42); color: #F4C98A; font-size: .74rem; font-weight: 700; transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease; }
    .fs-email:hover { background: var(--brand-accent); color: #fff; }
    .fs-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; }
    .fs-pill { display: flex; align-items: center; justify-content: center; gap: .55rem; padding: .6rem .85rem; border-radius: var(--radius-md); background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); color: #fff; font-size: var(--text-sm); font-weight: 600; transition: transform var(--dur-fast) var(--ease-out), border-color var(--dur-fast) ease, background-color var(--dur-fast) ease; }
    .fs-pill:hover { transform: translateY(-2px); border-color: rgba(212,136,42,.65); background: rgba(212,136,42,.15); }
    .fs-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .up-arrow { color: var(--brand-accent); }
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
    @media (max-width: 960px) { .f-top { flex-direction: column; align-items: stretch; gap: 1.35rem; } .f-brand, .f-social-card { max-width: 100%; } .f-mid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.6rem 2rem; } }
    @media (max-width: 580px) { .f-logo { height: 40px; } .fs-head { flex-direction: column; align-items: flex-start; gap: .5rem; } .fs-pill { padding: .56rem .65rem; font-size: .82rem; } .f-mid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.35rem 1rem; } .f-col--wide { grid-column: 1 / -1; } .f-bottom { flex-direction: column; text-align: center; } }
  `,
})
export class FooterComponent {
  readonly lang = inject(LanguageService);
  readonly contactService = inject(ContactService);
  readonly year = new Date().getFullYear();

  onSocialClick(event: Event, channel: SocialChannel): void {
    if (channel.href === '#') {
      event.preventDefault();
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
