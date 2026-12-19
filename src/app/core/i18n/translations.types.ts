export type LangCode = 'ar' | 'en';

export type ThemeId =
  | 'signature'
  | 'obsidian'
  | 'sandstone'
  | 'slate'
  | 'forest'
  | 'monochrome';

export interface ThemeMeta {
  id: ThemeId;
  nameEn: string;
  nameAr: string;
  isDark: boolean;
  swatchPrimary: string;
  swatchAccent: string;
  swatchBg: string;
}

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ServiceCategory = 'all' | 'build' | 'systems' | 'experience';

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  icon: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  outcomeLabel: string;
}

export interface ProductSpec {
  id: 'healthcare' | 'education' | 'zimmah' | 'travel';
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  capabilities: string[];
  highlightLabel?: string;
  voicePrompt?: string;
  voiceResultTitle?: string;
  voiceResultMeta?: string;
  customerAppTitle?: string;
  customerAppItems?: string[];
  ctaLabel: string;
  images: { src: string; alt: string; caption: string; kind: 'web' | 'mobile' }[];
}

export interface PortfolioItem {
  id: string;
  category: 'healthcare' | 'education' | 'finance' | 'travel';
  title: string;
  caption: string;
  src: string;
  aspect: 'wide' | 'tall';
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  brand: {
    name: string;
    tagline: string;
    philosophy: string;
    shortDesc: string;
  };
  nav: {
    home: string;
    services: string;
    products: string;
    work: string;
    contact: string;
    themeLabel: string;
    langSwitchLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    philosophyLabel: string;
    stageLabel: string;
    stageTabs: { id: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    blueprintBadge: string;
    deliverablesHeading: string;
    requestCta: string;
    prevLabel: string;
    nextLabel: string;
    categories: { id: ServiceCategory; label: string }[];
    lifecycle: { step: string; title: string; detail: string }[];
    items: ServiceItem[];
  };
  products: {
    eyebrow: string;
    title: string;
    lead: string;
    capabilitiesHeading: string;
    closeModal: string;
    inquireProduct: string;
    livePreviewLabel: string;
    fullscreenLabel: string;
    webViewLabel: string;
    mobileViewLabel: string;
    officeTabLabel: string;
    customerAppTabLabel: string;
    voiceTryBtn: string;
    voiceListening: string;
    voiceNextBtn: string;
    voiceSamples: { prompt: string; account: string; amount: string; kind: string }[];
    travelTrackerTitle: string;
    travelTrackerSteps: string[];
    items: ProductSpec[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    lead: string;
    filters: { id: 'all' | 'healthcare' | 'education' | 'finance' | 'travel'; label: string }[];
    inspectLabel: string;
    items: PortfolioItem[];
  };
  cta: {
    eyebrow: string;
    headline: string;
    description: string;
    button: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    directHeading: string;
    directNote: string;
    callAction: string;
    copyAction: string;
    copiedLabel: string;
    whatsappAction: string;
    whatsappHint: string;
    formHeading: string;
    formNote: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    errors: {
      nameRequired: string;
      phoneRequired: string;
      messageRequired: string;
      messageMin: string;
    };
    submitButton: string;
    submittingButton: string;
    validationSuccessTitle: string;
    validationSuccessBody: string;
    copySummaryButton: string;
    resetButton: string;
  };
  footer: {
    directTitle: string;
    startCta: string;
    navHeading: string;
    servicesHeading: string;
    productsHeading: string;
    philosophyLabel: string;
    backToTop: string;
    copyright: string;
  };
}
