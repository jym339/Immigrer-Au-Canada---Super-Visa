import { FaqItem } from '../../types';

export const FAQ_CATEGORIES: Array<{
  key: 'all' | FaqItem['category'];
  label: { FR: string; EN: string };
}> = [
  { key: 'all', label: { FR: 'Toutes les questions', EN: 'All questions' } },
  { key: 'role', label: { FR: 'Notre rôle et nos limites', EN: 'Our role & limits' } },
  { key: 'express-entry', label: { FR: 'Entrée express & français', EN: 'Express Entry & French' } },
  { key: 'programs', label: { FR: 'Programmes et démarches', EN: 'Programs & pathways' } },
  { key: 'fees-privacy', label: { FR: 'Frais et confidentialité', EN: 'Fees & privacy' } },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'consultants-reglementes',
    category: 'role',
    question: {
      FR: 'Êtes-vous des consultants réglementés en immigration canadienne ?',
      EN: 'Are you regulated Canadian immigration consultants?',
    },
    answer: {
      FR: 'Non. Immigrer Au Canada est une entreprise indépendante d’information générale et d’assistance administrative. Nous ne sommes ni avocats, ni notaires, ni consultants réglementés en immigration canadienne (CRIC), ni représentants autorisés auprès d’IRCC.',
      EN: 'No. Immigrer Au Canada is an independent general information and administrative assistance business. We are not lawyers, notaries, Regulated Canadian Immigration Consultants (RCICs), or authorized representatives before IRCC.',
    },
  },
  {
    id: 'affiliation-gouvernement',
    category: 'role',
    question: {
      FR: 'Êtes-vous affiliés au gouvernement du Canada ?',
      EN: 'Are you affiliated with the Government of Canada?',
    },
    answer: {
      FR: 'Non. Nous n’avons aucune affiliation avec le gouvernement du Canada, IRCC ou un gouvernement provincial ou territorial. Pour les formulaires, frais et critères officiels, consultez toujours Canada.ca.',
      EN: 'No. We are not affiliated with the Government of Canada, IRCC, or any provincial or territorial government. For official forms, fees, and criteria, always consult Canada.ca.',
    },
  },
  {
    id: 'soumettre-demande',
    category: 'role',
    question: {
      FR: 'Pouvez-vous soumettre ma demande à ma place ?',
      EN: 'Can you submit my application on my behalf?',
    },
    answer: {
      FR: 'Non. Nous ne soumettons aucune demande à votre place, nous n’accédons jamais à vos comptes gouvernementaux et nous ne demandons jamais vos mots de passe. Vous préparez, vérifiez, signez et soumettez personnellement votre demande.',
      EN: 'No. We do not submit applications on your behalf, we never access your government accounts, and we never ask for your passwords. You personally prepare, verify, sign, and submit your own application.',
    },
  },
  {
    id: 'choisir-programme',
    category: 'role',
    question: {
      FR: 'Pouvez-vous me dire quel programme choisir ?',
      EN: 'Can you tell me which program to choose?',
    },
    answer: {
      FR: 'Non. Recommander un programme ou évaluer votre admissibilité constitue un conseil personnalisé en immigration, réservé aux professionnels autorisés. Nous vous aidons à repérer les renseignements publics afin que vous puissiez vous informer et décider vous-même ou consulter un professionnel réglementé.',
      EN: 'No. Recommending a program or assessing your eligibility constitutes personalized immigration advice, which is reserved for authorized professionals. We help you locate publicly available information so you can inform yourself and decide on your own or consult a regulated professional.',
    },
  },
  {
    id: 'garantie-visa',
    category: 'role',
    question: {
      FR: 'Pouvez-vous garantir l’obtention de mon visa ?',
      EN: 'Can you guarantee approval of my visa?',
    },
    answer: {
      FR: 'Non. Personne ne peut garantir une invitation, une approbation, la délivrance d’un visa, d’un permis ou de la résidence permanente, ni un délai de traitement. Toute décision appartient exclusivement aux autorités canadiennes compétentes.',
      EN: 'No. No one can guarantee an invitation, approval, issuance of a visa, permit, or permanent residence, or a specific processing time. Every decision belongs exclusively to the competent Canadian authorities.',
    },
  },
  {
    id: 'demande-sans-intermediaire',
    category: 'role',
    question: {
      FR: 'Puis-je faire ma demande sans intermédiaire ?',
      EN: 'Can I apply on my own without an intermediary?',
    },
    answer: {
      FR: 'Oui. Le gouvernement du Canada rappelle qu’il n’est pas obligatoire d’engager un intermédiaire pour présenter une demande d’immigration ou de visa. Tous les guides et formulaires officiels sont accessibles gratuitement sur Canada.ca.',
      EN: 'Yes. The Government of Canada states that hiring an intermediary is not required to submit an immigration or visa application. All official guides and forms are freely available on Canada.ca.',
    },
  },
  {
    id: 'hors-rdc',
    category: 'programs',
    question: {
      FR: 'Accompagnez-vous les personnes vivant en dehors de la RDC ?',
      EN: 'Do you assist people living outside the DRC?',
    },
    answer: {
      FR: 'Oui. Nos services d’information générale et d’assistance administrative s’adressent à des personnes situées partout dans le monde : Afrique, Europe, Asie, Amérique latine, Amérique du Nord et ailleurs, sans restriction de nationalité.',
      EN: 'Yes. Our general information and administrative assistance services are available to individuals worldwide—across Africa, Europe, Asia, Latin America, North America, and elsewhere—with no nationality restriction.',
    },
  },
  {
    id: 'services-a-distance',
    category: 'process',
    question: {
      FR: 'Vos services sont-ils accessibles à distance ?',
      EN: 'Are your services available remotely?',
    },
    answer: {
      FR: 'Oui. L’ensemble de nos échanges et de notre assistance administrative (recherche de ressources publiques, listes de contrôle, organisation et mise en forme de fichiers numériques) s’effectue à distance, en français ou en anglais.',
      EN: 'Yes. All communication and administrative assistance (finding public resources, checklists, and organizing or formatting digital files) are provided remotely in French or English.',
    },
  },
  {
    id: 'tef-vs-tcf',
    category: 'express-entry',
    question: {
      FR: 'Quelle est la différence entre le TEF Canada et le TCF Canada ?',
      EN: 'What is the difference between TEF Canada and TCF Canada?',
    },
    answer: {
      FR: 'Le TEF Canada et le TCF Canada sont deux examens officiels de français reconnus par IRCC pour Entrée express. Tous deux évaluent quatre compétences (compréhension orale, compréhension écrite, expression orale et expression écrite), mais leurs formats, grilles de notation et organismes administrateurs diffèrent. Consultez les tableaux officiels d’équivalence sur Canada.ca.',
      EN: 'TEF Canada and TCF Canada are both official French language tests recognized by IRCC for Express Entry. Both assess four abilities (listening, reading, speaking, and writing), though their formats, scoring scales, and administering bodies differ. Always consult the official equivalency tables on Canada.ca.',
    },
  },
  {
    id: 'nclc-7',
    category: 'express-entry',
    question: {
      FR: 'Qu’est-ce que le NCLC 7 ?',
      EN: 'What is NCLC 7?',
    },
    answer: {
      FR: 'Les Niveaux de compétence linguistique canadiens (NCLC) constituent l’échelle utilisée au Canada pour mesurer la maîtrise du français. Le niveau NCLC 7 correspond au seuil minimal actuellement publié par IRCC dans chacune des quatre compétences pour la catégorie de compétence linguistique en français d’Entrée express, sous réserve des mises à jour officielles.',
      EN: 'The Niveaux de compétence linguistique canadiens (NCLC) is Canada’s benchmark scale for measuring French proficiency. NCLC 7 is the minimum threshold currently published by IRCC in each of the four abilities for the Express Entry French-language proficiency category, subject to official updates.',
    },
  },
  {
    id: 'francais-garantit-invitation',
    category: 'express-entry',
    question: {
      FR: 'Est-ce que parler français garantit une invitation ?',
      EN: 'Does speaking French guarantee an invitation?',
    },
    answer: {
      FR: 'Non. Atteindre le seuil linguistique requis ne garantit ni une invitation à présenter une demande ni l’obtention de la résidence permanente. Les candidats doivent également répondre aux critères d’un programme admissible dans Entrée express et se conformer aux règles des rondes d’invitations publiées par IRCC.',
      EN: 'No. Reaching the required language threshold guarantees neither an invitation to apply nor permanent residence. Candidates must also qualify for an eligible Express Entry program and meet the rules of invitation rounds published by IRCC.',
    },
  },
  {
    id: 'super-visa-vs-visiteur',
    category: 'programs',
    question: {
      FR: 'Quelle est la différence entre un Super Visa et un visa visiteur ?',
      EN: 'What is the difference between a Super Visa and a visitor visa?',
    },
    answer: {
      FR: 'En termes généraux, le visa visiteur s’adresse à un large public pour des séjours temporaires (tourisme, famille, affaires). Le Super Visa est réservé aux parents et grands-parents de citoyens canadiens ou de résidents permanents et permet des séjours prolongés sous réserve de conditions spécifiques, notamment des preuves financières de la personne qui invite et une assurance médicale privée admissible.',
      EN: 'In general terms, a visitor visa is open to a broad audience for temporary stays (tourism, family, business). The Super Visa is specifically for parents and grandparents of Canadian citizens or permanent residents and allows extended stays subject to specific requirements, including the host’s financial proof and eligible private medical insurance.',
    },
  },
  {
    id: 'trouver-employeur',
    category: 'programs',
    question: {
      FR: 'Aidez-vous à trouver un employeur au Canada ?',
      EN: 'Do you help find an employer in Canada?',
    },
    answer: {
      FR: 'Non. Nous ne sommes pas une agence de recrutement. Nous ne vendons aucune offre d’emploi, ne garantissons aucun poste et ne mettons pas les candidats en relation avec des employeurs.',
      EN: 'No. We are not a recruitment agency. We do not sell job offers, guarantee employment, or match candidates with employers.',
    },
  },
  {
    id: 'frais-services',
    category: 'fees-privacy',
    question: {
      FR: 'Quels sont les frais de vos services ?',
      EN: 'What are your service fees?',
    },
    answer: {
      FR: 'Nos frais dépendent du type et de l’étendue de l’assistance administrative souhaitée (par exemple, l’organisation de fichiers ou la préparation de listes de contrôle). Nous précisons toujours la nature exacte des tâches et les frais applicables par écrit avant tout engagement.',
      EN: 'Our fees depend on the type and scope of administrative assistance requested (for example, file organization or checklist preparation). We always clarify the exact tasks and applicable fees in writing before any commitment.',
    },
  },
  {
    id: 'frais-gouvernementaux',
    category: 'fees-privacy',
    question: {
      FR: 'Les frais gouvernementaux sont-ils inclus ?',
      EN: 'Are government fees included?',
    },
    answer: {
      FR: 'Non. Les frais exigés par IRCC, les centres de réception des demandes, les examens linguistiques, l’évaluation des diplômes ou les examens médicaux sont entièrement distincts et doivent être payés directement aux organismes concernés.',
      EN: 'No. Fees charged by IRCC, visa application centres, language tests, credential assessments, or medical exams are completely separate and must be paid directly to the relevant organizations.',
    },
  },
  {
    id: 'protection-renseignements',
    category: 'fees-privacy',
    question: {
      FR: 'Comment protégez-vous mes renseignements ?',
      EN: 'How do you protect my information?',
    },
    answer: {
      FR: 'Nous limitons les renseignements demandés au strict nécessaire pour votre demande d’assistance administrative. Notre formulaire en ligne ne demande aucun numéro de passeport, renseignement bancaire, dossier médical ou mot de passe de compte gouvernemental. Nous ne proposons pas de téléversement de documents sensibles sur ce site.',
      EN: 'We limit the information requested to what is strictly necessary for your administrative assistance inquiry. Our online form does not ask for passport numbers, banking information, medical records, or government account passwords. We do not collect sensitive document uploads on this website.',
    },
  },
  {
    id: 'quand-consulter-representant',
    category: 'role',
    question: {
      FR: 'Quand devrais-je consulter un représentant autorisé ?',
      EN: 'When should I consult an authorized representative?',
    },
    answer: {
      FR: 'Dès que vous avez besoin d’un avis juridique, d’une évaluation personnalisée de votre admissibilité, du choix d’une stratégie d’immigration, d’aide pour répondre à des questions de fond, d’une représentation auprès d’IRCC ou face à une situation complexe (refus antérieur, interdiction de territoire, délais critiques). Vous pouvez vérifier l’autorisation d’un professionnel dans les registres officiels du Canada.',
      EN: 'Whenever you need legal advice, a personalized eligibility assessment, help selecting an immigration strategy, assistance answering substantive application questions, representation before IRCC, or guidance on a complex situation (previous refusal, inadmissibility, critical deadlines). You can verify a professional’s authorization in Canada’s official registers.',
    },
  },
];
