import { Language, OfficialSource, SeoMeta } from '../../types';

export const SITE_URL = 'https://immigreraucanada.net';

export const BRAND = {
  name: 'IMMIGRER AU CANADA',
  domain: 'immigreraucanada.net',
  defaultLanguage: 'FR' as Language,
};

export const CONTACT_INFO = {
  whatsappDisplay: '+1 438 794 6736',
  whatsappDigits: '14387946736',
  phoneDisplay: '+1 438 794 6736',
  phoneHref: 'tel:+14387946736',
  email: 'immigreraucanada4@gmail.com',
  emailHref: 'mailto:immigreraucanada4@gmail.com',
};

export const DEFAULT_WHATSAPP_MESSAGES: Record<Language, string> = {
  FR: 'Bonjour, je souhaite obtenir des renseignements sur vos services d’information générale et d’assistance administrative pour préparer un dossier lié au Canada.',
  EN: 'Hello, I would like information about your general information and administrative assistance services for preparing a Canada-related file.',
};

export const ROUTE_WHATSAPP_MESSAGES: Record<string, Record<Language, string>> = {
  '/entree-express': {
    FR: 'Bonjour, je souhaite obtenir des renseignements sur votre service d’assistance administrative pour la préparation de documents liés à Entrée express, notamment la catégorie de compétence linguistique en français.',
    EN: 'Hello, I would like information about your administrative assistance service for organizing documents related to Express Entry, particularly the French-language proficiency category.',
  },
  '/super-visa': {
    FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour l’organisation des documents liés au Super Visa pour parents et grands-parents.',
    EN: 'Hello, I would like information about your administrative assistance for organizing documents related to the Super Visa for parents and grandparents.',
  },
  '/permis-etudes': {
    FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour préparer et organiser les documents d’un projet de permis d’études au Canada.',
    EN: 'Hello, I would like information about your administrative assistance for organizing documents for a Canadian study permit project.',
  },
  '/permis-travail': {
    FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour organiser les documents liés à une démarche de permis de travail au Canada.',
    EN: 'Hello, I would like information about your administrative assistance for organizing documents related to a Canadian work permit process.',
  },
  '/travailler-pendant-etudes': {
    FR: 'Bonjour, je souhaite des renseignements sur les ressources publiques et votre assistance administrative concernant le travail pendant ou après les études au Canada.',
    EN: 'Hello, I would like information about public resources and your administrative assistance regarding working during or after studies in Canada.',
  },
  '/visa-visiteur': {
    FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour organiser les documents liés à une demande de visa visiteur pour le Canada.',
    EN: 'Hello, I would like information about your administrative assistance for organizing documents related to a Canadian visitor visa application.',
  },
  '/mobilite-francophone': {
    FR: 'Bonjour, je souhaite des renseignements sur les ressources publiques et votre assistance administrative documentaire concernant la Mobilité francophone.',
    EN: 'Hello, I would like information about public resources and your administrative document assistance regarding Francophone Mobility.',
  },
  '/accompagnement-administratif': {
    FR: 'Bonjour, je souhaite en savoir plus sur vos services d’organisation documentaire et d’assistance technique.',
    EN: 'Hello, I would like to learn more about your document organization and technical assistance services.',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

// Centralized verified official Canadian government URLs (Canada.ca / IRCC / CICC)
export const OFFICIAL_LINKS = {
  irccHome: {
    FR: 'https://www.canada.ca/fr/services/immigration-citoyennete.html',
    EN: 'https://www.canada.ca/en/services/immigration-citizenship.html',
  },
  expressEntryOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
  },
  expressEntryCategories: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/rondes-invitations/selection-axee-categories.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html',
  },
  expressEntryFrench: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/travailler-multilingue/francophones.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/working-multilingual/french-speakers.html',
  },
  expressEntryLanguageTests: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/documents/examens-linguistiques.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-tests.html',
  },
  expressEntryCrsTool: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/verifier-pointage.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score.html',
  },
  expressEntryEca: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/documents/evaluation-diplomes-etudes.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrer-canada/express-entry/documents/education-assessment.html',
  },
  expressEntryProofOfFunds: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/documents/preuve-fonds.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html',
  },
  expressEntryNoc: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/trouver-classification-nationale-professions.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/find-national-occupation-code.html',
  },
  superVisaOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/visiter-canada/visa-parents-grands-parents.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html',
  },
  superVisaFinancial: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/visiter-canada/visa-parents-grands-parents/admissibilite.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/eligibility.html',
  },
  superVisaInsurance: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/visiter-canada/visa-parents-grands-parents/admissibilite.html#assurance',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/eligibility.html#insurance',
  },
  studyPermitOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
  },
  studyPermitDli: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/preparer/liste-etablissements-enseignement-designes.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
  },
  studyPermitDocuments: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/obtenir-documents.html',
    EN: 'https://www.canada.ca/en/immigration-refugies-citizenship/services/study-canada/study-permit/get-documents.html',
  },
  workPermitOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/travailler-canada/permis.html',
    EN: 'https://www.canada.ca/en/immigration-refugies-citizenship/services/work-canada/permit.html',
  },
  workPermitTemporary: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/travailler-canada/permis/temporaire/permis-travail.html',
    EN: 'https://www.canada.ca/en/immigration-refugies-citizenship/services/work-canada/permit/temporary/work-permit.html',
  },
  workDuringStudy: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travailler.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html',
  },
  pgwpOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travailler/apres-obtention-diplome.html',
    EN: 'https://www.canada.ca/en/immigration-refugies-citizenship/services/study-canada/work/after-graduation.html',
  },
  visitorVisaOverview: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/visiter-canada.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html',
  },
  francophoneMobility: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/travailler-canada/embaucher-travailleur-etranger-temporaire/mobilite-francophone.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign/francophone-mobility.html',
  },
  processingTimes: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/demande/verifier-delais-traitement.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html',
  },
  feesIrcc: {
    FR: 'https://ircc.canada.ca/francais/information/frais/index.asp',
    EN: 'https://ircc.canada.ca/english/information/fees/index.asp',
  },
  chooseRepresentative: {
    FR: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/representant-immigration-citoyennete/choisir/verifier-autorisation.html',
    EN: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose/authorized.html',
  },
  ciccRegister: {
    FR: 'https://college-ic.ca/proteger-le-public/trouver-un-consultant-en-immigration?l=fr-CA',
    EN: 'https://college-ic.ca/protecting-the-public/find-an-immigration-consultant',
  },
  quebecImmigration: {
    FR: 'https://www.quebec.ca/immigration',
    EN: 'https://www.quebec.ca/en/immigration',
  },
};

export const GLOBAL_OFFICIAL_SOURCES: OfficialSource[] = [
  {
    label: {
      FR: 'Immigration, Réfugiés et Citoyenneté Canada (Canada.ca)',
      EN: 'Immigration, Refugees and Citizenship Canada (Canada.ca)',
    },
    url: OFFICIAL_LINKS.irccHome.FR,
  },
  {
    label: {
      FR: 'Vérifier si un représentant est autorisé (IRCC)',
      EN: 'Find out if your representative is authorized (IRCC)',
    },
    url: OFFICIAL_LINKS.chooseRepresentative.FR,
  },
  {
    label: {
      FR: 'Registre public du Collège des consultants en immigration et en citoyenneté (CCIC)',
      EN: 'Public Register of the College of Immigration and Citizenship Consultants (CICC)',
    },
    url: OFFICIAL_LINKS.ciccRegister.FR,
  },
];

export const ROUTE_SEO: Record<string, SeoMeta> = {
  '/': {
    title: {
      FR: 'Immigrer Au Canada | Entrée express et assistance administrative',
      EN: 'Immigrer Au Canada | Express Entry & Administrative Assistance',
    },
    description: {
      FR: 'Découvrez les démarches pour étudier, travailler, visiter ou immigrer au Canada. Information générale et assistance administrative pour organiser vos documents.',
      EN: 'Explore pathways to study, work, visit, or immigrate to Canada. General information and administrative assistance to organize your documents.',
    },
  },
  '/entree-express': {
    title: {
      FR: 'Entrée express francophone | NCLC 7, TEF, TCF et préparation',
      EN: 'French-Language Express Entry | NCLC 7, TEF, TCF & Preparation',
    },
    description: {
      FR: 'Guide éducatif sur Entrée express et la catégorie de compétence linguistique en français : TEF Canada, TCF Canada, NCLC 7, EDE, SCG et documents.',
      EN: 'Educational guide on Express Entry and the French-language proficiency category: TEF Canada, TCF Canada, NCLC 7, ECA, CRS, and documents.',
    },
  },
  '/super-visa': {
    title: {
      FR: 'Super Visa Canada | Parents et grands-parents — Guide administratif',
      EN: 'Canada Super Visa | Parents & Grandparents — Administrative Guide',
    },
    description: {
      FR: 'Informations générales sur le Super Visa pour parents et grands-parents : lettre d’invitation, assurance médicale, preuves financières et liens familiaux.',
      EN: 'General information on the Super Visa for parents and grandparents: invitation letter, medical insurance, financial proof, and family relationship records.',
    },
  },
  '/permis-etudes': {
    title: {
      FR: 'Permis d’études au Canada | Documents et étapes générales',
      EN: 'Canada Study Permit | Documents & General Steps',
    },
    description: {
      FR: 'Découvrez les notions clés du permis d’études : EED, lettre d’acceptation, LAP, CAQ pour le Québec, preuves financières et données biométriques.',
      EN: 'Learn key study permit concepts: DLIs, letter of acceptance, PAL, CAQ for Quebec, financial proof, and biometrics.',
    },
  },
  '/permis-travail': {
    title: {
      FR: 'Permis de travail au Canada | Ouvert, lié à un employeur et EIMT',
      EN: 'Canada Work Permit | Open, Employer-Specific & LMIA',
    },
    description: {
      FR: 'Information générale sur les permis de travail au Canada : permis ouvert, permis lié à un employeur, EIMT, dispenses et documents professionnels.',
      EN: 'General information on Canadian work permits: open permits, employer-specific permits, LMIAs, exemptions, and professional documents.',
    },
  },
  '/travailler-pendant-etudes': {
    title: {
      FR: 'Travailler pendant et après les études au Canada | PTPD',
      EN: 'Working During & After Studies in Canada | PGWP',
    },
    description: {
      FR: 'Comprenez les règles générales sur le travail sur et hors campus, les stages coopératifs et le permis de travail postdiplôme (PTPD).',
      EN: 'Understand general rules on on-campus and off-campus work, co-op placements, and the Post-Graduation Work Permit (PGWP).',
    },
  },
  '/visa-visiteur': {
    title: {
      FR: 'Visa visiteur Canada | Tourisme, famille et affaires',
      EN: 'Canada Visitor Visa | Tourism, Family & Business',
    },
    description: {
      FR: 'Préparez votre séjour temporaire au Canada : documents généralement demandés, objet du voyage, hébergement et lettre d’invitation.',
      EN: 'Prepare for a temporary stay in Canada: commonly requested documents, purpose of travel, accommodation, and invitation letters.',
    },
  },
  '/mobilite-francophone': {
    title: {
      FR: 'Mobilité francophone Canada | Travailleurs hors Québec',
      EN: 'Francophone Mobility Canada | Workers Outside Quebec',
    },
    description: {
      FR: 'Découvrez le programme Mobilité francophone : emploi à l’extérieur du Québec, dispense d’EIMT, exigences linguistiques et responsabilités de l’employeur.',
      EN: 'Explore the Francophone Mobility program: jobs outside Quebec, LMIA exemption, language requirements, and employer responsibilities.',
    },
  },
  '/accompagnement-administratif': {
    title: {
      FR: 'Assistance administrative et organisation documentaire | Immigrer Au Canada',
      EN: 'Administrative Assistance & Document Organization | Immigrer Au Canada',
    },
    description: {
      FR: 'Découvrez nos services d’assistance administrative, d’organisation de fichiers PDF, de listes de contrôle et d’autonomie numérique.',
      EN: 'Discover our administrative assistance, PDF file organization, checklists, and digital autonomy support services.',
    },
  },
  '/a-propos': {
    title: {
      FR: 'À propos | Immigrer Au Canada',
      EN: 'About Us | Immigrer Au Canada',
    },
    description: {
      FR: 'Notre mission, notre indépendance et notre approche transparente d’assistance administrative pour vos projets au Canada.',
      EN: 'Our mission, independence, and transparent administrative assistance approach for your Canada projects.',
    },
  },
  '/faq': {
    title: {
      FR: 'Foire aux questions (FAQ) | Immigrer Au Canada',
      EN: 'Frequently Asked Questions (FAQ) | Immigrer Au Canada',
    },
    description: {
      FR: 'Réponses claires sur notre rôle, nos limites, Entrée express, le TEF et le TCF Canada, le NCLC 7, le Super Visa et la confidentialité.',
      EN: 'Clear answers about our role, limitations, Express Entry, TEF and TCF Canada, NCLC 7, Super Visa, and privacy.',
    },
  },
  '/contact': {
    title: {
      FR: 'Nous contacter | Immigrer Au Canada',
      EN: 'Contact Us | Immigrer Au Canada',
    },
    description: {
      FR: 'Parlez à notre équipe sur WhatsApp, par téléphone ou par courriel pour toute demande d’assistance administrative liée au Canada.',
      EN: 'Speak with our team via WhatsApp, phone, or email for any administrative assistance inquiry related to Canada.',
    },
  },
  '/mentions-legales': {
    title: {
      FR: 'Mentions légales | Immigrer Au Canada',
      EN: 'Legal Notice | Immigrer Au Canada',
    },
    description: {
      FR: 'Informations d’identification, coordonnées officielles et nature indépendante de la plateforme Immigrer Au Canada.',
      EN: 'Identification information, official contact details, and independent status of the Immigrer Au Canada platform.',
    },
  },
  '/confidentialite': {
    title: {
      FR: 'Politique de confidentialité | Immigrer Au Canada',
      EN: 'Privacy Policy | Immigrer Au Canada',
    },
    description: {
      FR: 'Découvrez comment nous traitons les informations partagées lors de vos demandes d’assistance administrative.',
      EN: 'Learn how we handle information shared during your administrative assistance requests.',
    },
  },
  '/conditions-utilisation': {
    title: {
      FR: 'Conditions d’utilisation | Immigrer Au Canada',
      EN: 'Terms of Use | Immigrer Au Canada',
    },
    description: {
      FR: 'Conditions générales d’utilisation du site immigreraucanada.net et limites de nos services d’information et d’assistance administrative.',
      EN: 'General terms of use for immigreraucanada.net and boundaries of our information and administrative assistance services.',
    },
  },
  '/avis-de-non-responsabilite': {
    title: {
      FR: 'Avis de non-responsabilité | Immigrer Au Canada',
      EN: 'Disclaimer | Immigrer Au Canada',
    },
    description: {
      FR: 'Avis complet précisant l’absence de conseil juridique, de représentation auprès d’IRCC et les liens vers les registres officiels.',
      EN: 'Complete disclaimer clarifying no legal advice, no IRCC representation, and links to official registries.',
    },
  },
};

export const FORM_SUBJECT_OPTIONS: Array<{ value: string; label: { FR: string; EN: string } }> = [
  { value: 'entree-express-fr', label: { FR: 'Entrée express — Français', EN: 'Express Entry — French' } },
  { value: 'super-visa', label: { FR: 'Super Visa', EN: 'Super Visa' } },
  { value: 'permis-etudes', label: { FR: 'Permis d’études', EN: 'Study Permit' } },
  { value: 'permis-travail', label: { FR: 'Permis de travail', EN: 'Work Permit' } },
  { value: 'travail-etudes', label: { FR: 'Travail pendant ou après les études', EN: 'Working during or after studies' } },
  { value: 'visa-visiteur', label: { FR: 'Visa visiteur', EN: 'Visitor Visa' } },
  { value: 'mobilite-francophone', label: { FR: 'Mobilité francophone', EN: 'Francophone Mobility' } },
  { value: 'organisation-documents', label: { FR: 'Organisation de documents', EN: 'Document organization' } },
  { value: 'autre', label: { FR: 'Autre demande administrative', EN: 'Other administrative request' } },
];

export const LAST_VERIFIED_NOTE = {
  FR: 'Sources officielles consultables en tout temps sur Canada.ca. Les critères, seuils financiers, délais et frais peuvent changer sans préavis.',
  EN: 'Official sources are available at any time on Canada.ca. Criteria, financial thresholds, processing times, and fees may change without notice.',
};
