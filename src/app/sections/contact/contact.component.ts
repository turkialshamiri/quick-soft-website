import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '../../core/services/language.service';
import { ContactService, ContactSubmissionResult } from '../../core/services/contact.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RevealDirective, IconComponent],
  template: `
    <section id="contact" class="qs-section qs-section--surface">
      <div class="qs-container">
        <div class="qs-section-head" appReveal>
          <span class="qs-eyebrow">{{ lang.t().contact.eyebrow }}</span>
          <h2 class="qs-heading">{{ lang.t().contact.title }}</h2>
          <p class="qs-lead">{{ lang.t().contact.lead }}</p>
        </div>

        <div class="contact-grid">
          <!-- Direct Contact Column -->
          <div class="qs-card direct-card" appReveal>
            <div class="direct-head">
              <div class="direct-head-copy">
                <h3>
                  <span class="live-dot" aria-hidden="true"></span>
                  <span>{{ lang.t().contact.directHeading }}</span>
                </h3>
                <p class="muted">{{ lang.t().contact.directNote }}</p>
              </div>
            </div>

            <div class="phone-list">
              @for (item of contactService.phones; track item.display) {
                <div class="phone-row">
                  <a [href]="item.telHref" class="phone-info">
                    <span class="phone-ico"><app-icon name="phone" [size]="15" /></span>
                    <span class="phone-num ltr-text">{{ item.display }}</span>
                  </a>
                  <div class="phone-actions">
                    <a [href]="item.telHref" class="mini-btn mini-btn--accent">
                      {{ lang.t().contact.callAction }}
                    </a>
                    <button
                      type="button"
                      class="mini-btn mini-btn--icon"
                      [class.is-copied]="copiedPhone() === item.display"
                      (click)="copyPhone(item.display)"
                      [attr.aria-label]="copiedPhone() === item.display ? lang.t().contact.copiedLabel : lang.t().contact.copyAction"
                      [attr.title]="copiedPhone() === item.display ? lang.t().contact.copiedLabel : lang.t().contact.copyAction"
                    >
                      <app-icon [name]="copiedPhone() === item.display ? 'check' : 'copy'" [size]="14" />
                    </button>
                  </div>
                </div>
              }
            </div>

            <div class="wa-box">
              <a [href]="genericWhatsappHref()" target="_blank" rel="noopener noreferrer" class="qs-btn qs-btn--primary wa-btn">
                <app-icon name="message" [size]="16" />
                <span>{{ lang.t().contact.whatsappAction }}</span>
              </a>
              <p class="wa-hint">{{ lang.t().contact.whatsappHint }}</p>
            </div>
          </div>

          <!-- Validated Contact Form Column -->
          <div class="qs-card form-card" appReveal [revealDelay]="80">
            <h3>{{ lang.t().contact.formHeading }}</h3>
            <p class="muted">{{ lang.t().contact.formNote }}</p>

            @if (preparedResult(); as result) {
              <div class="prepared-box" role="status" aria-live="polite">
                <div class="prepared-head">
                  <span class="prepared-ico"><app-icon name="check" [size]="18" /></span>
                  <strong>{{ lang.t().contact.validationSuccessTitle }}</strong>
                </div>
                <p>{{ lang.t().contact.validationSuccessBody }}</p>
                <pre class="summary-pre">{{ result.formattedSummary }}</pre>
                <div class="prepared-actions">
                  <a [href]="result.whatsappUrl" target="_blank" rel="noopener noreferrer" class="qs-btn qs-btn--accent">
                    <app-icon name="message" [size]="16" />
                    <span>{{ lang.t().contact.whatsappAction }}</span>
                  </a>
                  <button type="button" class="qs-btn qs-btn--primary" (click)="copySummary(result.formattedSummary)">
                    <app-icon [name]="copiedSummary() ? 'check' : 'copy'" [size]="16" />
                    <span>{{ copiedSummary() ? lang.t().contact.copiedLabel : lang.t().contact.copySummaryButton }}</span>
                  </button>
                  <button type="button" class="qs-btn qs-btn--outline" (click)="resetForm()">
                    {{ lang.t().contact.resetButton }}
                  </button>
                </div>
              </div>
            } @else {
              <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="contact-form">
                <div class="form-row">
                  <div class="field">
                    <label for="qs-name">{{ lang.t().contact.fields.name }} *</label>
                    <input
                      id="qs-name"
                      type="text"
                      formControlName="name"
                      [placeholder]="lang.t().contact.fields.namePlaceholder"
                      [attr.aria-invalid]="isInvalid('name')"
                    />
                    @if (isInvalid('name')) {
                      <span class="err">{{ lang.t().contact.errors.nameRequired }}</span>
                    }
                  </div>

                  <div class="field">
                    <label for="qs-phone">{{ lang.t().contact.fields.phone }} *</label>
                    <input
                      id="qs-phone"
                      type="tel"
                      formControlName="phone"
                      [placeholder]="lang.t().contact.fields.phonePlaceholder"
                      [attr.aria-invalid]="isInvalid('phone')"
                    />
                    @if (isInvalid('phone')) {
                      <span class="err">{{ lang.t().contact.errors.phoneRequired }}</span>
                    }
                  </div>
                </div>

                <div class="field">
                  <label for="qs-subject">{{ lang.t().contact.fields.subject }}</label>
                  <input
                    id="qs-subject"
                    type="text"
                    formControlName="subject"
                    [placeholder]="lang.t().contact.fields.subjectPlaceholder"
                  />
                </div>

                <div class="field">
                  <label for="qs-message">{{ lang.t().contact.fields.message }} *</label>
                  <textarea
                    id="qs-message"
                    rows="4"
                    formControlName="message"
                    [placeholder]="lang.t().contact.fields.messagePlaceholder"
                    [attr.aria-invalid]="isInvalid('message')"
                  ></textarea>
                  @if (isInvalid('message')) {
                    <span class="err">
                      {{ form.controls.message.hasError('required') ? lang.t().contact.errors.messageRequired : lang.t().contact.errors.messageMin }}
                    </span>
                  }
                </div>

                <button type="submit" class="qs-btn qs-btn--accent submit-btn" [disabled]="submitting()">
                  {{ submitting() ? lang.t().contact.submittingButton : lang.t().contact.submitButton }}
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact-grid {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.2fr);
      gap: 1.5rem;
      align-items: start;
    }
    .direct-card { padding: clamp(1.15rem, 2.2vw, 1.55rem); }
    .form-card { padding: clamp(1.35rem, 2.6vw, 2rem); }
    .direct-head { margin-bottom: 0.85rem; }
    .direct-card h3 {
      margin: 0 0 0.2rem;
      font-size: var(--text-lg);
      display: flex;
      align-items: center;
      gap: 0.48rem;
    }
    .live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--brand-accent);
      box-shadow: 0 0 0 3px var(--brand-accent-soft);
      flex-shrink: 0;
    }
    .form-card h3 { margin: 0 0 0.35rem; font-size: var(--text-xl); }
    .direct-card .muted { margin: 0; font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5; }
    .form-card .muted { margin: 0 0 1.2rem; font-size: var(--text-sm); color: var(--text-secondary); }
    .phone-list { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 0.9rem; }
    .phone-row {
      padding: 0.52rem 0.65rem;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      transition: border-color var(--dur-fast) ease;
    }
    .phone-row:hover { border-color: var(--brand-accent-border); }
    .phone-info {
      display: flex;
      align-items: center;
      gap: 0.52rem;
      min-width: 0;
      flex: 1;
    }
    .phone-ico {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .phone-num {
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .phone-actions { display: inline-flex; align-items: center; gap: 0.35rem; flex-shrink: 0; }
    .mini-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.3rem;
      padding: 0.34rem 0.68rem;
      border-radius: 8px;
      border: 1px solid var(--border-strong);
      background: var(--bg-card);
      color: var(--text-primary);
      font-size: 0.72rem;
      font-weight: 700;
      transition: border-color var(--dur-fast) ease, background-color var(--dur-fast) ease, color var(--dur-fast) ease;
    }
    .mini-btn:hover { border-color: var(--brand-accent); color: var(--brand-accent); }
    .mini-btn--icon { width: 30px; height: 30px; padding: 0; }
    .mini-btn--icon.is-copied {
      background: var(--brand-accent-soft);
      border-color: var(--brand-accent);
      color: var(--brand-accent);
    }
    .mini-btn--accent {
      background: var(--brand-accent);
      border-color: var(--brand-accent);
      color: #FFFFFF;
    }
    .mini-btn--accent:hover { background: var(--brand-accent-hover); color: #FFFFFF; }
    .wa-box {
      padding-top: 0.8rem;
      border-top: 1px solid var(--border-subtle);
    }
    .wa-btn { width: 100%; padding: 0.64rem 1rem; font-size: 0.82rem; border-radius: 10px; }
    .wa-hint { margin: 0.45rem 0 0; font-size: 0.7rem; color: var(--text-muted); line-height: 1.5; text-align: center; }

    .contact-form { display: flex; flex-direction: column; gap: 1rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .field { display: flex; flex-direction: column; gap: 0.4rem; }
    .field label { font-size: var(--text-xs); font-weight: 700; color: var(--text-primary); }
    .field input, .field textarea {
      width: 100%;
      padding: 0.78rem 0.95rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      color: var(--text-primary);
      font-size: var(--text-sm);
      transition: border-color var(--dur-fast) ease, background-color var(--dur-fast) ease;
    }
    .field input:focus, .field textarea:focus {
      outline: none;
      border-color: var(--brand-accent);
      background: var(--bg-card);
    }
    .err { font-size: var(--text-xs); color: #C2410C; font-weight: 600; }
    .submit-btn { align-self: flex-start; }

    .prepared-box {
      padding: 1.25rem;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--brand-accent-border);
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .prepared-head { display: flex; align-items: center; gap: 0.6rem; color: var(--text-primary); }
    .prepared-ico {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--brand-accent);
      color: #FFFFFF;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .prepared-box p { margin: 0; font-size: var(--text-sm); color: var(--text-secondary); }
    .summary-pre {
      margin: 0;
      padding: 0.9rem;
      border-radius: var(--radius-sm);
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      font-family: inherit;
      font-size: var(--text-xs);
      white-space: pre-wrap;
      line-height: 1.7;
    }
    .prepared-actions { display: flex; flex-wrap: wrap; gap: 0.65rem; }
    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; gap: 0.85rem; }
    }
    @media (max-width: 560px) {
      .direct-card { padding: 0.9rem 0.85rem; border-radius: var(--radius-md); }
      .form-card { padding: 1.05rem 0.9rem; border-radius: var(--radius-md); }
      .direct-head { margin-bottom: 0.65rem; }
      .direct-card h3 { font-size: 0.92rem; }
      .direct-card .muted { font-size: 0.74rem; }
      .phone-list { gap: 0.42rem; margin-bottom: 0.7rem; }
      .phone-row { padding: 0.46rem 0.55rem; gap: 0.4rem; }
      .phone-ico { width: 28px; height: 28px; }
      .phone-num { font-size: 0.84rem; }
      .mini-btn { padding: 0.32rem 0.58rem; font-size: 0.7rem; }
      .mini-btn--icon { width: 28px; height: 28px; padding: 0; }
      .wa-box { padding-top: 0.65rem; }
      .wa-btn { padding: 0.6rem 0.85rem; font-size: 0.8rem; }
      .wa-hint { font-size: 0.68rem; }
      .contact-form { gap: 0.78rem; }
      .form-row { grid-template-columns: 1fr; gap: 0.78rem; }
      .field input, .field textarea { padding: 0.66rem 0.82rem; font-size: 0.82rem; }
      .submit-btn { width: 100%; }
      .prepared-actions { flex-direction: column; }
      .prepared-actions .qs-btn { width: 100%; }
    }
  `,
})
export class ContactComponent {
  readonly lang = inject(LanguageService);
  readonly contactService = inject(ContactService);
  private readonly fb = inject(FormBuilder);

  readonly prefillSubject = input<string>('');
  readonly copiedPhone = signal<string | null>(null);
  readonly copiedSummary = signal(false);
  readonly submitting = signal(false);
  readonly preparedResult = signal<ContactSubmissionResult | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(12)]],
  });

  constructor() {
    effect(() => {
      const subj = this.prefillSubject();
      if (subj) {
        this.preparedResult.set(null);
        this.form.controls.subject.setValue(subj);
      }
    });
  }

  genericWhatsappHref(): string {
    const text = this.lang.isRtl()
      ? 'مرحباً فريق كويك سوفت، أرغب في الاستفسار عن بناء حل برمجي.'
      : 'Hello Quick Soft team, I would like to discuss a software project.';
    return this.contactService.buildWhatsappUrl(text);
  }

  isInvalid(controlName: 'name' | 'phone' | 'message'): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const result = this.contactService.prepareInquiry(
      this.form.getRawValue(),
      this.lang.lang()
    );
    this.preparedResult.set(result);
    if (typeof window !== 'undefined') {
      window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  }

  resetForm(): void {
    this.preparedResult.set(null);
    this.copiedSummary.set(false);
    this.form.reset();
  }

  copyPhone(num: string): void {
    navigator.clipboard?.writeText(num).catch(() => undefined);
    this.copiedPhone.set(num);
    setTimeout(() => this.copiedPhone.set(null), 1800);
  }

  copySummary(text: string): void {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    this.copiedSummary.set(true);
    setTimeout(() => this.copiedSummary.set(false), 1800);
  }
}
