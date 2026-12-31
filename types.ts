export type Language = 'FR' | 'EN';

export interface LocalizedText {
  FR: string;
  EN: string;
}

export interface OfficialSource {
  label: LocalizedText;
  url: string;
  note?: LocalizedText;
}

export interface FaqItem {
  id: string;
  category: 'role' | 'process' | 'express-entry' | 'programs' | 'fees-privacy';
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceSectionItem {
  title: LocalizedText;
  description: LocalizedText;
}

export type ServiceSlug =
  | 'entree-express'
  | 'super-visa'
  | 'permis-etudes'
  | 'permis-travail'
  | 'travailler-pendant-etudes'
  | 'visa-visiteur'
  | 'mobilite-francophone';

export type ServiceIconKey =
  | 'compass'
  | 'users'
  | 'graduation-cap'
  | 'briefcase'
  | 'clock'
  | 'plane'
  | 'languages';

export interface ServiceDetailData {
  slug: ServiceSlug;
  path: string;
  iconKey: ServiceIconKey;
  featured?: boolean;
  image?: string;
  imageAlt?: LocalizedText;
  badge: LocalizedText;
  title: LocalizedText;
  cardDescription: LocalizedText;
  heroSummary: LocalizedText;
  whatsappMessage: LocalizedText;
  overviewTitle: LocalizedText;
  overviewParagraphs: LocalizedText[];
  audienceItems: LocalizedText[];
  conditionsIntro: LocalizedText;
  conditionsItems: ServiceSectionItem[];
  documentsItems: LocalizedText[];
  stepsItems: ServiceSectionItem[];
  attentionPoints: LocalizedText[];
  ourSupportItems: LocalizedText[];
  clientResponsibilityItems: LocalizedText[];
  specialNotice?: {
    title: LocalizedText;
    body: LocalizedText;
  };
  faqs: ServiceFaqItem[];
  officialSources: OfficialSource[];
}

export interface SeoMeta {
  title: LocalizedText;
  description: LocalizedText;
}
