import { Injectable } from '@angular/core';

export interface ContactInquiry {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  mode: 'prepared-local';
  formattedSummary: string;
  whatsappUrl: string;
}

export interface DirectPhone {
  display: string;
  telHref: string;
}

export interface SocialChannel {
  id: 'facebook' | 'linkedin' | 'whatsapp' | 'instagram' | 'x' | 'youtube';
  labelAr: string;
  labelEn: string;
  href: string;
  brandColor: string;
}

export const QUICK_SOFT_EMAIL = 'quicksoft99@gmail.com';
export const QUICK_SOFT_WHATSAPP_NUMBER = '966532023365';
export const QUICK_SOFT_WHATSAPP_DISPLAY = '+966 53 202 3365';

export const QUICK_SOFT_PHONES: readonly DirectPhone[] = [
  { display: '779341222', telHref: 'tel:779341222' },
  { display: '+966 53 202 3365', telHref: 'tel:+966532023365' },
] as const;

// Replace '#' with your official profile URLs whenever ready
export const QUICK_SOFT_SOCIALS: readonly SocialChannel[] = [
  { id: 'facebook', labelAr: 'فيسبوك', labelEn: 'Facebook', href: '#', brandColor: '#3B82F6' },
  { id: 'linkedin', labelAr: 'لينكدإن', labelEn: 'LinkedIn', href: '#', brandColor: '#38BDF8' },
  {
    id: 'whatsapp',
    labelAr: 'واتساب',
    labelEn: 'WhatsApp',
    href: `https://wa.me/${QUICK_SOFT_WHATSAPP_NUMBER}`,
    brandColor: '#25D366',
  },
  { id: 'instagram', labelAr: 'انستجرام', labelEn: 'Instagram', href: '#', brandColor: '#F472B6' },
  { id: 'x', labelAr: 'إكس', labelEn: 'X', href: '#', brandColor: '#FFFFFF' },
  { id: 'youtube', labelAr: 'يوتيوب', labelEn: 'YouTube', href: '#', brandColor: '#EF4444' },
] as const;

/**
 * Clean abstraction for project inquiries — routes directly to Quick Soft's official WhatsApp.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  readonly email = QUICK_SOFT_EMAIL;
  readonly emailHref = `mailto:${QUICK_SOFT_EMAIL}`;
  readonly whatsappNumber = QUICK_SOFT_WHATSAPP_NUMBER;
  readonly whatsappDisplay = QUICK_SOFT_WHATSAPP_DISPLAY;
  readonly phones = QUICK_SOFT_PHONES;
  readonly socials = QUICK_SOFT_SOCIALS;

  buildWhatsappUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  prepareInquiry(inquiry: ContactInquiry, lang: 'ar' | 'en'): ContactSubmissionResult {
    const lines =
      lang === 'ar'
        ? [
            'طلب مشروع جديد — Quick Soft | كويك سوفت',
            `الاسم: ${inquiry.name.trim()}`,
            `رقم التواصل: ${inquiry.phone.trim()}`,
            ...(inquiry.subject.trim() ? [`الحل المطلوب: ${inquiry.subject.trim()}`] : []),
            `التفاصيل: ${inquiry.message.trim()}`,
          ]
        : [
            'New Project Inquiry — Quick Soft',
            `Name: ${inquiry.name.trim()}`,
            `Phone: ${inquiry.phone.trim()}`,
            ...(inquiry.subject.trim() ? [`Topic: ${inquiry.subject.trim()}`] : []),
            `Brief: ${inquiry.message.trim()}`,
          ];

    const formattedSummary = lines.join('\n');
    const whatsappUrl = this.buildWhatsappUrl(formattedSummary);

    return {
      mode: 'prepared-local',
      formattedSummary,
      whatsappUrl,
    };
  }

  async submitInquiry(inquiry: ContactInquiry, lang: 'ar' | 'en'): Promise<ContactSubmissionResult> {
    return Promise.resolve(this.prepareInquiry(inquiry, lang));
  }
}
