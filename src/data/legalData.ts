import { LocalizedText, OfficialSource } from '../../types';
import { OFFICIAL_LINKS } from './siteConfig';

export const SHORT_FOOTER_DISCLOSURE: LocalizedText = {
  FR: 'Immigrer Au Canada est une entreprise indépendante offrant des services d’information générale et d’assistance administrative. Nous ne sommes ni avocats, ni notaires, ni consultants réglementés en immigration canadienne, ni représentants autorisés auprès d’Immigration, Réfugiés et Citoyenneté Canada (IRCC).',
  EN: 'Immigrer Au Canada is an independent business providing general information and administrative assistance services. We are not lawyers, notaries, regulated Canadian immigration consultants, or authorized representatives before Immigration, Refugees and Citizenship Canada (IRCC).',
};

export const FULL_DISCLAIMER_PARAGRAPHS: Record<'FR' | 'EN', string[]> = {
  FR: [
    'Les renseignements publiés sur ce site sont fournis à titre informatif et éducatif uniquement. Ils ne constituent pas un avis juridique ni un conseil personnalisé en immigration.',
    'Nos services se limitent à l’assistance administrative, à l’organisation documentaire, au soutien technique et à l’accès aux renseignements publics.',
    'Nous ne déterminons pas votre admissibilité, ne choisissons pas votre programme d’immigration et ne vous représentons pas auprès des autorités canadiennes.',
    'Chaque demandeur demeure responsable de ses décisions, de l’exactitude et de l’exhaustivité des renseignements fournis, de ses déclarations, de la signature et de la soumission de sa demande.',
    'Toute décision relative à une demande relève exclusivement des autorités canadiennes compétentes. Nous ne garantissons aucune invitation, approbation, délivrance de visa, obtention de permis, résidence permanente ou délai de traitement.',
    'Les règles d’immigration peuvent être modifiées sans préavis. Nous vous invitons à consulter les sources gouvernementales officielles avant toute démarche.',
    'Pour obtenir des conseils personnalisés en immigration ou une représentation officielle, veuillez consulter un professionnel dûment autorisé.',
    'Aucune disposition du présent avis ne vise à exclure les responsabilités qui ne peuvent légalement être exclues.',
  ],
  EN: [
    'The information published on this website is provided for informational and educational purposes only. It does not constitute legal advice or personalized immigration advice.',
    'Our services are limited to administrative assistance, document organization, technical support, and helping locate publicly available information.',
    'We do not determine your eligibility, choose your immigration program, or represent you before Canadian authorities.',
    'Each applicant remains responsible for their decisions, the accuracy and completeness of the information provided, their declarations, signing, and submitting their own application.',
    'Any decision regarding an application rests exclusively with the competent Canadian authorities. We do not guarantee any invitation, approval, visa issuance, permit, permanent residence, or processing time.',
    'Immigration rules may change without notice. We invite you to consult official government sources before taking any action.',
    'For personalized immigration advice or official representation, please consult a duly authorized professional.',
    'Nothing in this notice is intended to exclude liabilities that cannot legally be excluded.',
  ],
};

export interface LegalPageContent {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    paragraphs: LocalizedText[];
    bullets?: LocalizedText[];
  }>;
  sources: OfficialSource[];
}

export const LEGAL_PAGES: Record<string, LegalPageContent> = {
  'mentions-legales': {
    slug: 'mentions-legales',
    title: {
      FR: 'Mentions légales',
      EN: 'Legal notice',
    },
    subtitle: {
      FR: 'Présentation générale de la plateforme immigreraucanada.net et coordonnées de contact.',
      EN: 'General overview of the immigreraucanada.net platform and contact details.',
    },
    sections: [
      {
        heading: { FR: 'Éditeur du site', EN: 'Site publisher' },
        paragraphs: [
          {
            FR: 'Le site immigreraucanada.net est exploité sous la dénomination commerciale IMMIGRER AU CANADA.',
            EN: 'The website immigreraucanada.net operates under the business name IMMIGRER AU CANADA.',
          },
          {
            FR: 'Courriel : immigreraucanada4@gmail.com | Téléphone et WhatsApp : +1 438 794 6736.',
            EN: 'Email: immigreraucanada4@gmail.com | Phone and WhatsApp: +1 438 794 6736.',
          },
        ],
      },
      {
        heading: { FR: 'Nature des activités', EN: 'Nature of services' },
        paragraphs: [
          {
            FR: 'IMMIGRER AU CANADA est une entreprise indépendante offrant des services d’information générale et d’assistance administrative à distance. Elle n’est pas affiliée au gouvernement du Canada ni à Immigration, Réfugiés et Citoyenneté Canada (IRCC).',
            EN: 'IMMIGRER AU CANADA is an independent business providing remote general information and administrative assistance services. It is not affiliated with the Government of Canada or Immigration, Refugees and Citizenship Canada (IRCC).',
          },
          {
            FR: 'Nous n’exerçons pas d’activités réservées aux avocats, notaires ou consultants réglementés en immigration canadienne et nous ne représentons aucun client devant les autorités.',
            EN: 'We do not perform activities reserved for lawyers, notaries, or regulated Canadian immigration consultants, and we do not represent any client before authorities.',
          },
        ],
      },
      {
        heading: { FR: 'Propriété intellectuelle', EN: 'Intellectual property' },
        paragraphs: [
          {
            FR: 'Les textes, la structure, l’identité visuelle et les éléments originaux présentés sur immigreraucanada.net sont réservés à l’usage de l’éditeur. Les noms de programmes publics et liens gouvernementaux appartiennent à leurs autorités respectives.',
            EN: 'The texts, structure, visual identity, and original elements presented on immigreraucanada.net are reserved for the publisher’s use. Public program names and government links belong to their respective authorities.',
          },
        ],
      },
      {
        heading: { FR: 'Liens externes', EN: 'External links' },
        paragraphs: [
          {
            FR: 'Ce site renvoie vers des ressources officielles publiques (notamment Canada.ca et le registre du Collège des consultants en immigration et en citoyenneté). Nous ne contrôlons pas le contenu ni les mises à jour de ces sites externes.',
            EN: 'This website links to official public resources (including Canada.ca and the College of Immigration and Citizenship Consultants register). We do not control the content or updates of those external websites.',
          },
        ],
      },
    ],
    sources: [
      {
        label: { FR: 'Immigration, Réfugiés et Citoyenneté Canada (Canada.ca)', EN: 'Immigration, Refugees and Citizenship Canada (Canada.ca)' },
        url: OFFICIAL_LINKS.irccHome.FR,
      },
      {
        label: { FR: 'Vérifier si un représentant est autorisé (IRCC)', EN: 'Verify whether a representative is authorized (IRCC)' },
        url: OFFICIAL_LINKS.chooseRepresentative.FR,
      },
    ],
  },
  confidentialite: {
    slug: 'confidentialite',
    title: {
      FR: 'Politique de confidentialité',
      EN: 'Privacy policy',
    },
    subtitle: {
      FR: 'Principes de collecte minimale et de protection des renseignements lors de vos échanges avec notre équipe.',
      EN: 'Minimal collection and information protection principles during your communications with our team.',
    },
    sections: [
      {
        heading: { FR: 'Renseignements recueillis via le site', EN: 'Information collected via the website' },
        paragraphs: [
          {
            FR: 'Ce site ne dispose pas de compte client, ne propose aucun téléversement de documents sensibles et ne collecte aucun numéro de passeport, identifiant gouvernemental, donnée bancaire, dossier médical ou mot de passe.',
            EN: 'This website has no client account portal, does not offer sensitive document uploads, and does not collect passport numbers, government ID numbers, banking information, medical records, or passwords.',
          },
          {
            FR: 'Lorsque vous utilisez le formulaire de contact, les informations saisies servent uniquement à préparer un message que vous choisissez d’envoyer vous-même par WhatsApp ou par courriel afin de décrire l’assistance administrative recherchée.',
            EN: 'When you use the contact form, the information entered is only used to prepare a message that you choose to send yourself via WhatsApp or email to describe the administrative assistance you are seeking.',
          },
        ],
      },
      {
        heading: { FR: 'Utilisation des renseignements', EN: 'Use of information' },
        paragraphs: [
          {
            FR: 'Les informations que vous choisissez de nous transmettre par courriel ou WhatsApp sont utilisées exclusivement pour répondre à votre demande de renseignements, préciser les limites de notre assistance administrative et convenir éventuellement d’un mandat administratif clair.',
            EN: 'The information you choose to send us by email or WhatsApp is used exclusively to respond to your inquiry, clarify the limits of our administrative assistance, and if appropriate agree on a clear administrative scope.',
          },
          {
            FR: 'Nous ne vendons ni ne louons vos coordonnées à des tiers.',
            EN: 'We do not sell or rent your contact details to third parties.',
          },
        ],
      },
      {
        heading: { FR: 'Outils tiers et stockage local', EN: 'Third-party tools and local storage' },
        paragraphs: [
          {
            FR: 'Votre choix de langue d’affichage (FR ou EN) peut être conservé localement dans votre navigateur. Lorsque vous cliquez sur un lien WhatsApp, courriel ou Canada.ca, les politiques de confidentialité de ces services externes s’appliquent.',
            EN: 'Your display language preference (FR or EN) may be stored locally in your browser. When you click a WhatsApp, email, or Canada.ca link, the privacy policies of those external services apply.',
          },
        ],
      },
      {
        heading: { FR: 'Vos questions sur vos données', EN: 'Questions about your information' },
        paragraphs: [
          {
            FR: 'Pour toute question relative aux renseignements que vous nous avez transmis ou pour demander leur suppression de nos échanges courants, vous pouvez nous écrire à immigreraucanada4@gmail.com.',
            EN: 'For any questions regarding information you have sent us or to request its removal from our active correspondence, you may write to us at immigreraucanada4@gmail.com.',
          },
        ],
      },
    ],
    sources: [
      {
        label: { FR: 'Site officiel du gouvernement du Canada', EN: 'Official Government of Canada website' },
        url: OFFICIAL_LINKS.irccHome.FR,
      },
    ],
  },
  'conditions-utilisation': {
    slug: 'conditions-utilisation',
    title: {
      FR: 'Conditions d’utilisation',
      EN: 'Terms of use',
    },
    subtitle: {
      FR: 'Règles d’utilisation du site et cadre de nos services d’information générale et d’assistance administrative.',
      EN: 'Rules governing use of this site and the framework for our general information and administrative assistance services.',
    },
    sections: [
      {
        heading: { FR: 'Objet du site', EN: 'Purpose of the site' },
        paragraphs: [
          {
            FR: 'Le site immigreraucanada.net a pour objet de présenter des renseignements généraux à caractère éducatif sur diverses démarches canadiennes et de décrire nos services d’assistance administrative et d’organisation documentaire.',
            EN: 'The website immigreraucanada.net aims to present general educational information about various Canadian procedures and to describe our administrative assistance and document organization services.',
          },
        ],
      },
      {
        heading: { FR: 'Absence de relation avocat-client ou de représentation', EN: 'No legal relationship or representation' },
        paragraphs: [
          {
            FR: 'La consultation de ce site ou l’envoi d’un message ne crée aucune relation avocat-client ni mandat de représentation en immigration. Nous ne représentons aucun utilisateur auprès d’IRCC et ne soumettons aucune demande au nom d’autrui.',
            EN: 'Browsing this site or sending a message does not create a lawyer-client relationship or an immigration representation mandate. We do not represent any user before IRCC and do not submit applications on anyone’s behalf.',
          },
        ],
      },
      {
        heading: { FR: 'Responsabilité de l’utilisateur', EN: 'User responsibility' },
        paragraphs: [
          {
            FR: 'Vous vous engagez à ne pas transmettre de renseignements faux, illégaux ou de données sensibles inutiles (mots de passe, coordonnées bancaires, documents d’identité) via le formulaire de contact.',
            EN: 'You agree not to send false, unlawful, or unnecessary sensitive data (passwords, banking details, identity documents) through the contact form.',
          },
          {
            FR: 'Avant de prendre une décision ou de soumettre une demande, il vous appartient de vérifier les critères, frais et instructions en vigueur sur les sources gouvernementales officielles.',
            EN: 'Before making a decision or submitting an application, it is your responsibility to verify current criteria, fees, and instructions on official government sources.',
          },
        ],
      },
      {
        heading: { FR: 'Évolution du contenu', EN: 'Content updates' },
        paragraphs: [
          {
            FR: 'Les présentes conditions et le contenu informatif peuvent être modifiés en tout temps afin de refléter l’évolution de nos services ou des ressources publiques.',
            EN: 'These terms and the informational content may be updated at any time to reflect changes in our services or public resources.',
          },
        ],
      },
    ],
    sources: [
      {
        label: { FR: 'Immigration, Réfugiés et Citoyenneté Canada', EN: 'Immigration, Refugees and Citizenship Canada' },
        url: OFFICIAL_LINKS.irccHome.FR,
      },
      {
        label: { FR: 'Frais officiels IRCC', EN: 'Official IRCC fees' },
        url: OFFICIAL_LINKS.feesIrcc.FR,
      },
    ],
  },
  'avis-de-non-responsabilite': {
    slug: 'avis-de-non-responsabilite',
    title: {
      FR: 'Avis de non-responsabilité',
      EN: 'Disclaimer',
    },
    subtitle: {
      FR: 'Précisions complètes sur le caractère informatif du site et les limites de notre assistance administrative.',
      EN: 'Full clarification on the informational nature of the site and the boundaries of our administrative assistance.',
    },
    sections: [
      {
        heading: { FR: 'Déclaration complète', EN: 'Full statement' },
        paragraphs: FULL_DISCLAIMER_PARAGRAPHS.FR.map((frText, i) => ({
          FR: frText,
          EN: FULL_DISCLAIMER_PARAGRAPHS.EN[i],
        })),
      },
      {
        heading: { FR: 'Où trouver un professionnel autorisé ?', EN: 'Where to find an authorized professional' },
        paragraphs: [
          {
            FR: 'Si votre situation exige un avis personnalisé, une stratégie d’immigration ou une représentation officielle devant IRCC, consultez un avocat inscrit à un barreau canadien, un notaire du Québec (selon le cadre applicable) ou un consultant réglementé membre du Collège des consultants en immigration et en citoyenneté (CCIC).',
            EN: 'If your situation requires personalized advice, an immigration strategy, or official representation before IRCC, consult a lawyer licensed by a Canadian law society, a Quebec notary (where applicable), or a regulated consultant registered with the College of Immigration and Citizenship Consultants (CICC).',
          },
        ],
      },
    ],
    sources: [
      {
        label: { FR: 'Registre public du CCIC — Trouver un consultant', EN: 'CICC Public Register — Find a consultant' },
        url: OFFICIAL_LINKS.ciccRegister.FR,
      },
      {
        label: { FR: 'Vérifier si un représentant est autorisé (IRCC)', EN: 'Check if your representative is authorized (IRCC)' },
        url: OFFICIAL_LINKS.chooseRepresentative.FR,
      },
      {
        label: { FR: 'Site officiel d’IRCC (Canada.ca)', EN: 'Official IRCC website (Canada.ca)' },
        url: OFFICIAL_LINKS.irccHome.FR,
      },
    ],
  },
};
