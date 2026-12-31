import { ServiceDetailData } from '../../types';
import { OFFICIAL_LINKS } from './siteConfig';
import { IMAGES } from './uiCopy';

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: 'entree-express',
    path: '/entree-express',
    iconKey: 'compass',
    featured: true,
    image: IMAGES.expressEntry,
    imageAlt: {
      FR: 'Deux professionnels francophones examinant des dossiers classés et des listes de contrôle sur un bureau lumineux.',
      EN: 'Two French-speaking professionals reviewing organized file folders and checklists at a sunlit desk.',
    },
    badge: {
      FR: 'Service vedette · Résidence permanente',
      EN: 'Featured focus · Permanent residence',
    },
    title: {
      FR: 'Entrée express',
      EN: 'Express Entry',
    },
    cardDescription: {
      FR: 'Découvrez les démarches vers la résidence permanente, notamment la sélection axée sur la compétence linguistique en français.',
      EN: 'Explore permanent residence pathways, particularly category-based selection for French-language proficiency.',
    },
    heroSummary: {
      FR: 'Entrée express est le système en ligne utilisé par le Canada pour gérer certaines demandes de résidence permanente des travailleurs qualifiés, incluant les rondes axées sur la compétence linguistique en français.',
      EN: 'Express Entry is the online system Canada uses to manage certain skilled worker permanent residence applications, including rounds focused on French-language proficiency.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite obtenir des renseignements sur votre service d’assistance administrative pour la préparation de documents liés à Entrée express, notamment la catégorie de compétence linguistique en français.',
      EN: 'Hello, I would like information about your administrative assistance service for organizing documents related to Express Entry, particularly the French-language proficiency category.',
    },
    overviewTitle: {
      FR: 'Entrée express en bref',
      EN: 'Express Entry at a glance',
    },
    overviewParagraphs: [
      {
        FR: 'Entrée express gère trois programmes fédéraux principaux : le Programme des travailleurs qualifiés (fédéral), le Programme des travailleurs de métiers spécialisés (fédéral) et la Catégorie de l’expérience canadienne. Certaines provinces l’utilisent également pour le Programme des candidats des provinces.',
        EN: 'Express Entry manages three primary federal programs: the Federal Skilled Worker Program, the Federal Skilled Trades Program, and the Canadian Experience Class. Some provinces also use it for parts of the Provincial Nominee Program.',
      },
      {
        FR: 'Le Canada organise des rondes d’invitations générales, par programme et axées sur des catégories, dont la compétence linguistique en français. Pour en relever, le candidat doit d’abord répondre aux critères d’un programme admissible et atteindre les seuils linguistiques officiels publiés par IRCC.',
        EN: 'Canada conducts general, program-specific, and category-based invitation rounds, including for French-language proficiency. To qualify for a round, candidates must first meet the criteria of an eligible program and reach the official language thresholds published by IRCC.',
      },
    ],
    audienceItems: [
      {
        FR: 'Travailleurs qualifiés francophones ou bilingues souhaitant comprendre les démarches fédérales de résidence permanente.',
        EN: 'French-speaking or bilingual skilled workers seeking to understand federal permanent residence pathways.',
      },
      {
        FR: 'Candidats vivant au Canada ou à l’étranger qui préparent leurs examens TEF Canada ou TCF Canada.',
        EN: 'Candidates living inside or outside Canada preparing for TEF Canada or TCF Canada exams.',
      },
      {
        FR: 'Personnes déjà engagées dans leurs recherches qui veulent structurer leurs preuves d’études, d’expérience et d’identité.',
        EN: 'Individuals already researching their options who want to organize their education, work, and identity records.',
      },
    ],
    conditionsIntro: {
      FR: 'Les critères détaillés et seuils varient selon le programme admissible et peuvent évoluer. Consultez toujours Canada.ca avant toute démarche.',
      EN: 'Detailed criteria and thresholds vary by eligible program and may evolve. Always verify on Canada.ca before taking action.',
    },
    conditionsItems: [
      {
        title: { FR: 'Admissibilité à un programme', EN: 'Eligibility for an underlying program' },
        description: {
          FR: 'La compétence linguistique en français seule ne suffit pas : il faut d’abord répondre aux critères de l’un des programmes gérés par Entrée express.',
          EN: 'French-language proficiency alone is not enough: you must also meet the criteria of one of the programs managed under Express Entry.',
        },
      },
      {
        title: { FR: 'Seuil linguistique NCLC 7 (catégorie française)', EN: 'NCLC 7 threshold (French category)' },
        description: {
          FR: 'La catégorie de compétence linguistique en français exige actuellement un niveau minimal NCLC 7 dans les quatre compétences (compréhension orale, compréhension écrite, expression orale et expression écrite), sous réserve des directives IRCC en vigueur.',
          EN: 'The French-language proficiency category currently requires a minimum NCLC 7 in all four abilities (listening, reading, speaking, and writing), subject to current IRCC guidelines.',
        },
      },
      {
        title: { FR: 'Évaluation des diplômes d’études (EDE)', EN: 'Educational Credential Assessment (ECA)' },
        description: {
          FR: 'Requise pour de nombreux profils ayant étudié à l’extérieur du Canada afin d’établir l’équivalence canadienne auprès d’un organisme désigné.',
          EN: 'Required for many profiles educated outside Canada to verify Canadian equivalency through a designated organization.',
        },
      },
      {
        title: { FR: 'Expérience professionnelle et CNP', EN: 'Work experience & NOC' },
        description: {
          FR: 'Votre parcours doit correspondre aux catégories de la Classification nationale des professions (CNP) reconnues pour le programme visé.',
          EN: 'Your experience must align with the National Occupational Classification (NOC) categories recognized for the targeted program.',
        },
      },
      {
        title: { FR: 'Preuve de fonds (lorsque requise)', EN: 'Proof of funds (when required)' },
        description: {
          FR: 'Selon le programme et votre situation (par exemple sans offre d’emploi valide ou hors Catégorie de l’expérience canadienne), IRCC publie des seuils annuels actualisés sur Canada.ca.',
          EN: 'Depending on the program and your situation (for instance outside the Canadian Experience Class or without a valid job offer), IRCC publishes updated annual thresholds on Canada.ca.',
        },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide et pièces d’état civil', EN: 'Valid passport and civil status records' },
      { FR: 'Résultats officiels valides du TEF Canada ou du TCF Canada (et, le cas échéant, examen d’anglais reconnu)', EN: 'Valid official TEF Canada or TCF Canada results (and approved English test if applicable)' },
      { FR: 'Rapport d’évaluation des diplômes d’études (EDE) et diplômes/relevés de notes', EN: 'Educational Credential Assessment (ECA) report and diplomas/transcripts' },
      { FR: 'Attestations et preuves d’expérience professionnelle décrivant les tâches exercées', EN: 'Employment reference letters and records describing duties performed' },
      { FR: 'Preuve de fonds d’établissement, lorsque requise par le programme', EN: 'Proof of settlement funds, when required by the program' },
      { FR: 'Après une éventuelle invitation : certificats de police, examen médical et autres justificatifs demandés par IRCC', EN: 'After a potential invitation: police certificates, medical exam, and other evidence requested by IRCC' },
    ],
    stepsItems: [
      { title: { FR: '01 — Comprendre le fonctionnement d’Entrée express', EN: '01 — Understand how Express Entry works' }, description: { FR: 'Lire la présentation officielle des trois programmes et des catégories de sélection.', EN: 'Review the official overview of the three programs and selection categories.' } },
      { title: { FR: '02 — Consulter les exigences officielles', EN: '02 — Review official requirements' }, description: { FR: 'Vérifier les critères en vigueur sur Canada.ca et estimer soi-même son score dans l’outil SCG/CRS officiel.', EN: 'Check current criteria on Canada.ca and explore your score using the official CRS tool.' } },
      { title: { FR: '03 — Passer les examens linguistiques requis', EN: '03 — Take required language tests' }, description: { FR: 'Passer le TEF Canada ou le TCF Canada auprès d’un centre agréé.', EN: 'Complete TEF Canada or TCF Canada through an approved testing centre.' } },
      { title: { FR: '04 — Obtenir les évaluations nécessaires', EN: '04 — Obtain necessary assessments' }, description: { FR: 'Commander l’EDE pour les diplômes étrangers lorsque requis.', EN: 'Order an ECA for foreign credentials when required.' } },
      { title: { FR: '05 — Rassembler et organiser ses documents', EN: '05 — Gather and organize documents' }, description: { FR: 'Classer les preuves d’identité, de langue, d’études et d’emploi en fichiers PDF lisibles.', EN: 'Sort identity, language, education, and employment records into clear PDF files.' } },
      { title: { FR: '06 — Créer soi-même son profil', EN: '06 — Create your own profile' }, description: { FR: 'Ouvrir son compte personnel sécurisé directement sur Canada.ca.', EN: 'Open your personal secure account directly on Canada.ca.' } },
      { title: { FR: '07 — Attendre une éventuelle invitation', EN: '07 — Await a possible invitation' }, description: { FR: 'Suivre les rondes d’invitations publiées par IRCC sans aucune garantie de sélection.', EN: 'Monitor invitation rounds published by IRCC with no guarantee of selection.' } },
      { title: { FR: '08 — Préparer et soumettre sa demande', EN: '08 — Prepare and submit your application' }, description: { FR: 'En cas d’invitation, rassembler les pièces finales et soumettre soi-même le dossier dans les délais impartis.', EN: 'If invited, gather final records and submit your application yourself within the stated deadline.' } },
    ],
    attentionPoints: [
      { FR: 'Atteindre NCLC 7 ne garantit ni une invitation à présenter une demande ni l’obtention de la résidence permanente.', EN: 'Reaching NCLC 7 guarantees neither an Invitation to Apply nor permanent residence.' },
      { FR: 'Les résultats de tests linguistiques et rapports d’EDE ont une durée de validité limitée : vérifiez toujours les dates exactes.', EN: 'Language test results and ECA reports have limited validity periods: always check exact dates.' },
      { FR: 'Les tableaux de correspondance entre les notes TEF/TCF et les niveaux NCLC doivent être consultés uniquement sur Canada.ca.', EN: 'Score conversion tables between TEF/TCF scores and NCLC levels must always be checked on Canada.ca.' },
      { FR: 'Nous ne fournissons aucun calcul personnalisé de chances de sélection ni aucune stratégie de programme.', EN: 'We do not provide personalized selection odds or program-selection strategies.' },
    ],
    ourSupportItems: [
      { FR: 'Repérage guidé des pages officielles IRCC (catégories, tests, CNP, EDE, SCG/CRS)', EN: 'Guided location of official IRCC pages (categories, tests, NOC, ECA, CRS)' },
      { FR: 'Listes de contrôle documentaires fondées sur les instructions publiques', EN: 'Document checklists based on publicly available instructions' },
      { FR: 'Nommage, classement, conversion, compression et fusion de vos fichiers PDF', EN: 'Naming, sorting, converting, compressing, and merging your PDF files' },
      { FR: 'Suivi administratif de vos échéances documentaires (dates de validité des pièces que vous notez)', EN: 'Administrative tracking of your document timelines (validity dates you note)' },
    ],
    clientResponsibilityItems: [
      { FR: 'Vérifier votre admissibilité à un programme admissible et décider de déposer un profil', EN: 'Verify your eligibility for an underlying program and decide whether to create a profile' },
      { FR: 'Choisir les codes CNP correspondant réellement à vos fonctions', EN: 'Select the NOC codes that accurately reflect your duties' },
      { FR: 'Créer et sécuriser votre compte personnel IRCC (sans partager vos identifiants)', EN: 'Create and protect your personal IRCC account (without sharing credentials)' },
      { FR: 'Vérifier, signer et soumettre personnellement votre profil et toute demande finale', EN: 'Personally verify, sign, and submit your profile and any final application' },
    ],
    specialNotice: {
      title: { FR: 'Note sur le Québec', EN: 'Note regarding Quebec' },
      body: {
        FR: 'Entrée express s’adresse aux personnes qui souhaitent s’établir au Canada à l’extérieur du Québec. Le Québec dispose de ses propres programmes et critères d’immigration publiés sur Quebec.ca.',
        EN: 'Express Entry is intended for individuals planning to live in Canada outside Quebec. Quebec operates its own immigration programs and criteria published on Quebec.ca.',
      },
    },
    faqs: [
      {
        question: { FR: 'Le français garantit-il une invitation dans Entrée express ?', EN: 'Does French guarantee an invitation under Express Entry?' },
        answer: { FR: 'Non. La maîtrise du français au niveau publié ouvre la possibilité d’être considéré dans certaines rondes, sous réserve de répondre à un programme admissible et aux critères de la ronde. Aucune invitation n’est garantie.', EN: 'No. Reaching the published French level allows consideration in certain rounds, provided you also qualify for an eligible program and meet the round’s criteria. No invitation is guaranteed.' },
      },
      {
        question: { FR: 'Est-ce que vous créez mon profil Entrée express à ma place ?', EN: 'Do you create my Express Entry profile for me?' },
        answer: { FR: 'Non. Vous créez et gérez vous-même votre compte personnel sur Canada.ca. Nous vous accompagnons uniquement sur l’organisation documentaire, les listes de contrôle et les repères publics.', EN: 'No. You create and manage your own personal account on Canada.ca. We only assist with document organization, checklists, and public references.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Entrée express — Page officielle (IRCC)', EN: 'Express Entry — Official page (IRCC)' }, url: OFFICIAL_LINKS.expressEntryOverview.FR },
      { label: { FR: 'Sélection axée sur les catégories (IRCC)', EN: 'Category-based selection (IRCC)' }, url: OFFICIAL_LINKS.expressEntryCategories.FR },
      { label: { FR: 'Entrée express pour candidats francophones (IRCC)', EN: 'Express Entry for French-speaking candidates (IRCC)' }, url: OFFICIAL_LINKS.expressEntryFrench.FR },
      { label: { FR: 'Examens linguistiques reconnus et tableaux NCLC (IRCC)', EN: 'Approved language tests and NCLC tables (IRCC)' }, url: OFFICIAL_LINKS.expressEntryLanguageTests.FR },
      { label: { FR: 'Outil officiel du Système de classement global (SCG/CRS)', EN: 'Official Comprehensive Ranking System (CRS) tool' }, url: OFFICIAL_LINKS.expressEntryCrsTool.FR },
      { label: { FR: 'Évaluation des diplômes d’études — EDE (IRCC)', EN: 'Educational Credential Assessment — ECA (IRCC)' }, url: OFFICIAL_LINKS.expressEntryEca.FR },
      { label: { FR: 'Preuve de fonds (IRCC)', EN: 'Proof of funds (IRCC)' }, url: OFFICIAL_LINKS.expressEntryProofOfFunds.FR },
      { label: { FR: 'Trouver votre CNP (IRCC)', EN: 'Find your NOC (IRCC)' }, url: OFFICIAL_LINKS.expressEntryNoc.FR },
    ],
  },
  {
    slug: 'super-visa',
    path: '/super-visa',
    iconKey: 'users',
    image: IMAGES.superVisa,
    imageAlt: {
      FR: 'Famille multigénérationnelle réunie dans un salon canadien lumineux autour d’un thé.',
      EN: 'Multigenerational diverse family gathered warmly in a bright sunlit Canadian living room.',
    },
    badge: {
      FR: 'Regroupement familial temporaire · Toutes nationalités',
      EN: 'Temporary family visit · All nationalities',
    },
    title: {
      FR: 'Super Visa',
      EN: 'Super Visa',
    },
    cardDescription: {
      FR: 'Retrouvez vos parents et grands-parents au Canada. Découvrez les exigences générales concernant les revenus, l’assurance médicale et les documents justificatifs.',
      EN: 'Welcome your parents and grandparents to Canada. Learn about general income, medical insurance, and supporting document requirements.',
    },
    heroSummary: {
      FR: 'Le Super Visa s’adresse aux parents et grands-parents de citoyens canadiens ou de résidents permanents du Canada, quelle que soit leur nationalité ou leur pays de résidence.',
      EN: 'The Super Visa is designed for parents and grandparents of Canadian citizens or permanent residents of Canada, regardless of nationality or country of residence.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour l’organisation des documents liés au Super Visa pour parents et grands-parents.',
      EN: 'Hello, I would like information about your administrative assistance for organizing documents related to the Super Visa for parents and grandparents.',
    },
    overviewTitle: {
      FR: 'Le Super Visa en bref',
      EN: 'Super Visa at a glance',
    },
    overviewParagraphs: [
      {
        FR: 'Le Super Visa permet aux parents et grands-parents admissibles de visiter leurs enfants ou petits-enfants au Canada pour des séjours prolongés (actuellement jusqu’à 5 ans par entrée selon les directives publiques en vigueur, sous réserve de la décision de l’agent à l’arrivée).',
        EN: 'The Super Visa allows eligible parents and grandparents to visit their children or grandchildren in Canada for extended stays (currently up to 5 years per entry under published guidelines, subject to the officer’s decision upon arrival).',
      },
      {
        FR: 'Contrairement à notre ancienne page centrée sur un seul pays, nos services d’information générale et d’organisation documentaire s’adressent désormais aux familles du monde entier, sans restriction géographique ni nationalité.',
        EN: 'Unlike our previous single-country focus, our general information and document organization services are now open to families worldwide, with no geographic or nationality restriction.',
      },
    ],
    audienceItems: [
      { FR: 'Parents et grands-parents de citoyens canadiens ou de résidents permanents résidant à l’extérieur du Canada.', EN: 'Parents and grandparents of Canadian citizens or permanent residents residing outside Canada.' },
      { FR: 'Hôtes au Canada souhaitant classer proprement leurs justificatifs financiers et leur lettre d’invitation.', EN: 'Hosts in Canada wishing to neatly organize their financial records and invitation letter.' },
    ],
    conditionsIntro: {
      FR: 'Les seuils financiers (basés sur la taille de la famille et les barèmes officiels publiés par IRCC) évoluent régulièrement. Nous n’affichons plus d’anciens barèmes ni de calculateur d’admissibilité : consultez directement les pages officielles d’IRCC.',
      EN: 'Financial thresholds (based on family size and official tables published by IRCC) change periodically. We no longer display outdated tables or eligibility calculators: consult IRCC’s official pages directly.',
    },
    conditionsItems: [
      {
        title: { FR: 'Personne qui invite (l’hôte au Canada)', EN: 'Host in Canada' },
        description: { FR: 'Doit être l’enfant ou le petit-enfant du demandeur, être citoyen canadien, résident permanent ou personne inscrite au titre de la Loi sur les Indiens, et résider au Canada.', EN: 'Must be the applicant’s child or grandchild, a Canadian citizen, permanent resident, or registered Indian, and live in Canada.' },
      },
      {
        title: { FR: 'Lettre d’invitation signée', EN: 'Signed letter of invitation' },
        description: { FR: 'Promesse de soutien financier pour la durée du séjour, liste et nombre de personnes dans le ménage, ainsi qu’une copie du statut de l’hôte au Canada.', EN: 'A promise of financial support for the length of the visit, the list and number of people in the household, and proof of the host’s status in Canada.' },
      },
      {
        title: { FR: 'Exigences financières (seuils actuels IRCC)', EN: 'Financial requirements (current IRCC thresholds)' },
        description: { FR: 'L’hôte doit satisfaire au revenu minimal publié par IRCC selon la taille de la famille (vérifiez les montants et preuves acceptées en vigueur directement sur Canada.ca).', EN: 'The host must meet IRCC’s published minimum income based on family size (verify current figures and accepted proofs directly on Canada.ca).' },
      },
      {
        title: { FR: 'Assurance médicale privée admissible', EN: 'Eligible private medical insurance' },
        description: { FR: 'Couverture minimale publiée d’au moins 100 000 $ CAD incluant soins de santé, hospitalisation et rapatriement, valide au moins un an à compter de la date d’entrée et émise par un assureur canadien ou approuvé par le ministre. Une simple soumission n’est pas suffisante.', EN: 'Published minimum coverage of at least $100,000 CAD covering health care, hospitalization, and repatriation, valid for at least 1 year from entry, issued by a Canadian or minister-approved insurer. Quotes alone are not accepted.' },
      },
      {
        title: { FR: 'Examen médical aux fins de l’immigration', EN: 'Immigration medical exam' },
        description: { FR: 'Les demandeurs doivent généralement passer un examen médical auprès d’un médecin désigné selon les instructions d’IRCC.', EN: 'Applicants generally must undergo a medical exam with an IRCC-designated panel physician as instructed.' },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide du parent ou grand-parent', EN: 'Valid passport of the parent or grandparent' },
      { FR: 'Preuves officielles du lien familial (ex. actes de naissance)', EN: 'Official proof of family relationship (e.g., birth certificates)' },
      { FR: 'Lettre d’invitation signée de l’enfant ou petit-enfant au Canada', EN: 'Signed invitation letter from the child or grandchild in Canada' },
      { FR: 'Preuve de statut au Canada de la personne qui invite', EN: 'Proof of the host’s status in Canada' },
      { FR: 'Justificatifs financiers de l’hôte (avis de cotisation, T4/T1, relevés d’emploi ou autres preuves acceptées selon Canada.ca)', EN: 'Host’s financial proofs (Notices of Assessment, T4/T1, employment letters, or other proofs accepted on Canada.ca)' },
      { FR: 'Attestation et preuve de paiement d’une assurance médicale privée admissible', EN: 'Policy certificate and proof of payment for eligible private medical insurance' },
    ],
    stepsItems: [
      { title: { FR: '01 — Vérifier les exigences et seuils actuels sur Canada.ca', EN: '01 — Check current requirements and thresholds on Canada.ca' }, description: { FR: 'Consulter la page officielle du Super Visa pour les montants de revenu et assureurs admissibles.', EN: 'Review the official Super Visa page for income figures and eligible insurers.' } },
      { title: { FR: '02 — Rassembler les documents de l’hôte et du demandeur', EN: '02 — Gather host and applicant records' }, description: { FR: 'Réunir preuves de lien familial, lettre d’invitation, justificatifs financiers et assurance.', EN: 'Collect relationship proofs, invitation letter, financial documents, and insurance.' } },
      { title: { FR: '03 — Organiser les fichiers numériques', EN: '03 — Organize digital files' }, description: { FR: 'Numériser, nommer clairement et convertir en PDF lisibles dans un dossier structuré.', EN: 'Scan, clearly name, and convert records into legible PDFs inside a structured folder.' } },
      { title: { FR: '04 — Déposer soi-même la demande sur le portail IRCC', EN: '04 — Submit your own application on the IRCC portal' }, description: { FR: 'Remplir les formulaires officiels, payer les frais gouvernementaux et suivre les instructions biométriques/médicales.', EN: 'Complete official forms, pay government fees, and follow biometrics/medical instructions.' } },
    ],
    attentionPoints: [
      { FR: 'Nous avons retiré les anciens calculateurs d’éligibilité et barèmes 2024/2025 pour éviter toute information dépassée.', EN: 'We removed outdated 2024/2025 tables and eligibility calculators to prevent reliance on obsolete figures.' },
      { FR: 'Les délais de traitement varient selon le pays et la période : consultez l’outil officiel d’IRCC sans présumer d’un délai raccourci.', EN: 'Processing times vary by country and period: check the official IRCC tool rather than assuming expedited timelines.' },
      { FR: 'Seul un agent d’IRCC peut statuer sur une demande de Super Visa.', EN: 'Only an IRCC officer can make a decision on a Super Visa application.' },
    ],
    ourSupportItems: [
      { FR: 'Liste de contrôle documentaire alignée sur les instructions publiques du Super Visa', EN: 'Document checklist aligned with public Super Visa instructions' },
      { FR: 'Organisation, fusion et compression des fichiers PDF (actes, justificatifs financiers, attestations)', EN: 'Organizing, merging, and compressing PDF files (certificates, financial records, policies)' },
      { FR: 'Orientation vers les pages officielles d’IRCC sur les seuils financiers et l’assurance médicale', EN: 'Pointing to official IRCC pages on financial thresholds and medical insurance' },
    ],
    clientResponsibilityItems: [
      { FR: 'Vérifier le respect du revenu minimal actuel et des conditions d’assurance directement sur Canada.ca', EN: 'Verify current minimum income and insurance conditions directly on Canada.ca' },
      { FR: 'Rédiger et signer la lettre d’invitation exacte et choisir une police d’assurance conforme', EN: 'Draft and sign the accurate invitation letter and select a compliant insurance policy' },
      { FR: 'Remplir, vérifier, signer et soumettre la demande sur le compte personnel IRCC', EN: 'Complete, verify, sign, and submit the application via the personal IRCC account' },
    ],
    faqs: [
      {
        question: { FR: 'Proposez-vous encore un calculateur de revenu LICO ?', EN: 'Do you still offer a LICO income calculator?' },
        answer: { FR: 'Non. Afin d’éviter d’afficher des seuils obsolètes ou des verdicts personnalisés d’admissibilité, nous vous dirigeons directement vers le tableau officiel publié sur Canada.ca.', EN: 'No. To avoid displaying outdated thresholds or personalized eligibility verdicts, we direct you straight to the official table published on Canada.ca.' },
      },
      {
        question: { FR: 'Le Super Visa est-il réservé à un pays particulier ?', EN: 'Is the Super Visa restricted to a specific country?' },
        answer: { FR: 'Non. Toute famille admissible dans le monde peut explorer le Super Visa selon les directives d’IRCC.', EN: 'No. Any eligible family worldwide can explore the Super Visa under IRCC guidelines.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Super Visa pour parents et grands-parents (IRCC)', EN: 'Super Visa for parents and grandparents (IRCC)' }, url: OFFICIAL_LINKS.superVisaOverview.FR },
      { label: { FR: 'Critères d’admissibilité et seuils financiers (IRCC)', EN: 'Eligibility and financial thresholds (IRCC)' }, url: OFFICIAL_LINKS.superVisaFinancial.FR },
      { label: { FR: 'Vérifier les délais de traitement officiels (IRCC)', EN: 'Check official processing times (IRCC)' }, url: OFFICIAL_LINKS.processingTimes.FR },
      { label: { FR: 'Frais gouvernementaux officiels (IRCC)', EN: 'Official government fees (IRCC)' }, url: OFFICIAL_LINKS.feesIrcc.FR },
    ],
  },
  {
    slug: 'permis-etudes',
    path: '/permis-etudes',
    iconKey: 'graduation-cap',
    image: IMAGES.studyPermit,
    imageAlt: {
      FR: 'Étudiants internationaux diversifiés travaillant ensemble dans une bibliothèque universitaire canadienne lumineuse.',
      EN: 'Diverse international university students studying together in a bright contemporary Canadian library.',
    },
    badge: {
      FR: 'Études internationales',
      EN: 'International studies',
    },
    title: {
      FR: 'Permis d’études',
      EN: 'Study permit',
    },
    cardDescription: {
      FR: 'Préparez votre projet d’études au Canada et familiarisez-vous avec les documents scolaires, financiers et administratifs généralement demandés.',
      EN: 'Prepare your study project in Canada and get familiar with commonly requested academic, financial, and administrative documents.',
    },
    heroSummary: {
      FR: 'Comprendre la structure d’une demande de permis d’études au Canada : établissements désignés, lettre d’acceptation, preuves financières et documents provinciaux lorsque requis.',
      EN: 'Understand the structure of a Canadian study permit application: designated institutions, letter of acceptance, financial proof, and provincial documents where required.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour préparer et organiser les documents d’un projet de permis d’études au Canada.',
      EN: 'Hello, I would like information about your administrative assistance for organizing documents for a Canadian study permit project.',
    },
    overviewTitle: {
      FR: 'Le permis d’études en bref',
      EN: 'Study permit at a glance',
    },
    overviewParagraphs: [
      {
        FR: 'Un permis d’études est un document écrit autorisant un ressortissant étranger à étudier auprès d’un établissement d’enseignement désigné (EED) au Canada. Il ne remplace pas un visa de résident temporaire (VRT) ni une autorisation de voyage électronique (AVE) : ce sont deux éléments distincts.',
        EN: 'A study permit is a written authorization allowing a foreign national to study at a Designated Learning Institution (DLI) in Canada. It is not a travel document by itself: a temporary resident visa (TRV) or electronic travel authorization (eTA) is separate.',
      },
      {
        FR: 'Selon la province ou le territoire choisi et le niveau d’études, des démarches préalables supplémentaires peuvent s’appliquer (par exemple une lettre d’attestation provinciale ou territoriale, ou un CAQ pour étudier au Québec).',
        EN: 'Depending on the province or territory and level of study, additional prerequisite documents may apply (such as a provincial or territorial attestation letter, or a CAQ to study in Quebec).',
      },
    ],
    audienceItems: [
      { FR: 'Étudiants internationaux ayant reçu ou préparant une demande auprès d’un établissement désigné (EED).', EN: 'International students who hold or are preparing an admission to a Designated Learning Institution (DLI).' },
      { FR: 'Parents ou garants souhaitant organiser proprement les justificatifs scolaires et financiers.', EN: 'Parents or sponsors wishing to neatly organize academic and financial records.' },
    ],
    conditionsIntro: {
      FR: 'Les exigences (montant des preuves financières, plafonds, exemptions de lettre d’attestation) évoluent régulièrement. Vérifiez systématiquement les règles publiées sur Canada.ca et auprès de la province visée.',
      EN: 'Requirements (financial proof amounts, caps, attestation letter exemptions) change periodically. Always check published rules on Canada.ca and the target province.',
    },
    conditionsItems: [
      {
        title: { FR: 'Établissement d’enseignement désigné (EED)', EN: 'Designated Learning Institution (DLI)' },
        description: { FR: 'La lettre d’acceptation doit provenir d’un établissement figurant sur la liste officielle des EED publiée par le Canada.', EN: 'The letter of acceptance must come from a school listed on Canada’s official DLI list.' },
      },
      {
        title: { FR: 'Lettre d’acceptation (LA)', EN: 'Letter of acceptance' },
        description: { FR: 'Document officiel émis par l’établissement précisant le programme, les dates et les conditions d’admission.', EN: 'Official document issued by the institution stating the program, dates, and admission conditions.' },
      },
      {
        title: { FR: 'LAP ou CAQ (selon la province)', EN: 'PAL or CAQ (depending on province)' },
        description: { FR: 'Une lettre d’attestation provinciale ou territoriale (LAP) peut être exigée hors Québec. Pour étudier au Québec, un Certificat d’acceptation du Québec (CAQ) est généralement requis selon la durée et le programme.', EN: 'A provincial or territorial attestation letter (PAL) may be required outside Quebec. To study in Quebec, a Quebec Acceptance Certificate (CAQ) is generally required depending on duration and program.' },
      },
      {
        title: { FR: 'Preuves financières', EN: 'Financial support proofs' },
        description: { FR: 'Justificatifs démontrant des ressources suffisantes pour couvrir les frais de scolarité, les frais de subsistance et le transport selon les montants actualisés sur Canada.ca.', EN: 'Evidence of sufficient resources to cover tuition, living expenses, and transportation based on current figures on Canada.ca.' },
      },
      {
        title: { FR: 'Données biométriques et admissibilité générale', EN: 'Biometrics and general admissibility' },
        description: { FR: 'Selon la nationalité et l’historique, les données biométriques, un examen médical ou un certificat de police peuvent être demandés.', EN: 'Depending on nationality and history, biometrics, a medical exam, or police certificates may be requested.' },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide', EN: 'Valid passport' },
      { FR: 'Lettre d’acceptation d’un EED', EN: 'Letter of acceptance from a DLI' },
      { FR: 'Lettre d’attestation provinciale/territoriale (LAP) ou CAQ, lorsque requis', EN: 'Provincial/territorial attestation letter (PAL) or CAQ, when required' },
      { FR: 'Diplômes, relevés de notes et documents scolaires', EN: 'Diplomas, transcripts, and academic records' },
      { FR: 'Preuves financières (relevés bancaires, preuves de paiement de frais de scolarité, bourses, etc.)', EN: 'Proofs of funds (bank statements, tuition receipts, scholarship letters, etc.)' },
      { FR: 'Explication du projet d’études rédigée personnellement par le demandeur, si souhaitée', EN: 'Personal study plan letter written directly by the applicant, if desired' },
    ],
    stepsItems: [
      { title: { FR: '01 — Vérifier le statut EED de l’établissement', EN: '01 — Confirm the school’s DLI status' }, description: { FR: 'Consulter la liste officielle des établissements désignés sur Canada.ca.', EN: 'Check the official DLI list on Canada.ca.' } },
      { title: { FR: '02 — Obtenir l’acceptation et le document provincial requis', EN: '02 — Obtain acceptance and required provincial document' }, description: { FR: 'Réunir la lettre d’acceptation ainsi que le CAQ ou la LAP si applicable.', EN: 'Collect the letter of acceptance plus CAQ or PAL if applicable.' } },
      { title: { FR: '03 — Préparer et classer les preuves scolaires et financières', EN: '03 — Prepare and organize academic and financial proofs' }, description: { FR: 'Regrouper et formater chaque catégorie en fichiers PDF clairs et lisibles.', EN: 'Group and format each category into clear, legible PDF files.' } },
      { title: { FR: '04 — Déposer sa demande et fournir ses données biométriques', EN: '04 — Submit your application and complete biometrics' }, description: { FR: 'Créer son compte IRCC, soumettre la demande et suivre les instructions officielles.', EN: 'Create your IRCC account, submit the application, and follow official instructions.' } },
    ],
    attentionPoints: [
      { FR: 'Distinction essentielle : le permis d’études autorise à étudier, tandis que le visa (VRT) ou l’AVE permet de voyager jusqu’au Canada.', EN: 'Key distinction: a study permit authorizes studying, while a visa (TRV) or eTA allows travel to Canada.' },
      { FR: 'Nous ne choisissons ni votre école ni votre programme d’études et ne rédigeons pas vos déclarations de fond.', EN: 'We do not choose your school or program and do not draft substantive application statements.' },
    ],
    ourSupportItems: [
      { FR: 'Repérage de la liste officielle des EED, des guides provinciaux et des instructions IRCC', EN: 'Locating the official DLI list, provincial guides, and IRCC instructions' },
      { FR: 'Création de listes de contrôle pour vos documents scolaires et financiers', EN: 'Checklists for your academic and financial documents' },
      { FR: 'Numérisation, fusion, compression et nommage structuré des fichiers PDF', EN: 'Scanning, merging, compressing, and structured naming of PDF files' },
    ],
    clientResponsibilityItems: [
      { FR: 'Choisir votre établissement, votre programme et vérifier votre admissibilité', EN: 'Select your institution, program, and verify your eligibility' },
      { FR: 'Rédiger vos propres explications et décider des preuves financières à soumettre', EN: 'Write your own statements and decide which financial proofs to provide' },
      { FR: 'Accéder à votre compte IRCC, payer les frais et soumettre la demande', EN: 'Access your IRCC account, pay fees, and submit the application' },
    ],
    faqs: [
      {
        question: { FR: 'Un permis d’études remplace-t-il le visa pour entrer au Canada ?', EN: 'Does a study permit replace a visa to enter Canada?' },
        answer: { FR: 'Non. Le permis d’études et le document de voyage (VRT ou AVE) sont distincts. Consultez Canada.ca pour vérifier le document de voyage requis selon votre passeport.', EN: 'No. A study permit and a travel document (TRV or eTA) are separate. Check Canada.ca to confirm which travel document applies to your passport.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Étudier au Canada — Permis d’études (IRCC)', EN: 'Study in Canada — Study permit (IRCC)' }, url: OFFICIAL_LINKS.studyPermitOverview.FR },
      { label: { FR: 'Liste officielle des établissements désignés (EED)', EN: 'Official Designated Learning Institutions (DLI) list' }, url: OFFICIAL_LINKS.studyPermitDli.FR },
      { label: { FR: 'Documents nécessaires pour un permis d’études (IRCC)', EN: 'Documents needed for a study permit (IRCC)' }, url: OFFICIAL_LINKS.studyPermitDocuments.FR },
      { label: { FR: 'Immigration Québec — Études (Quebec.ca)', EN: 'Quebec Immigration — Studying (Quebec.ca)' }, url: OFFICIAL_LINKS.quebecImmigration.FR },
    ],
  },
  {
    slug: 'permis-travail',
    path: '/permis-travail',
    iconKey: 'briefcase',
    image: IMAGES.workPermit,
    imageAlt: {
      FR: 'Professionnels internationaux discutant dans une salle de réunion lumineuse avec vue sur une ville canadienne.',
      EN: 'Diverse international professionals collaborating in a bright modern Canadian office meeting room.',
    },
    badge: {
      FR: 'Travail temporaire',
      EN: 'Temporary work',
    },
    title: {
      FR: 'Permis de travail',
      EN: 'Work permit',
    },
    cardDescription: {
      FR: 'Découvrez les différentes catégories de permis de travail et les ressources officielles permettant de comprendre les démarches.',
      EN: 'Learn about the main categories of Canadian work permits and the official resources that explain each pathway.',
    },
    heroSummary: {
      FR: 'Tour d’horizon structuré des permis de travail au Canada : permis ouvert, permis lié à un employeur donné, EIMT, dispenses et responsabilités de l’employeur.',
      EN: 'Structured overview of Canadian work permits: open permits, employer-specific permits, LMIAs, exemptions, and employer responsibilities.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour organiser les documents liés à une démarche de permis de travail au Canada.',
      EN: 'Hello, I would like information about your administrative assistance for organizing documents related to a Canadian work permit process.',
    },
    overviewTitle: {
      FR: 'Comprendre les grandes catégories de permis de travail',
      EN: 'Understanding main work permit categories',
    },
    overviewParagraphs: [
      {
        FR: 'Le Canada distingue principalement deux types de permis de travail : le permis de travail ouvert (qui permet, dans certaines situations précises, de travailler pour la plupart des employeurs admissibles) et le permis de travail lié à un employeur donné (qui précise le nom de l’employeur, la durée et parfois le lieu de travail).',
        EN: 'Canada primarily distinguishes two types of work permits: the open work permit (allowing work for most eligible employers in specific circumstances) and the employer-specific work permit (specifying the employer, duration, and sometimes work location).',
      },
      {
        FR: 'Selon la situation, l’employeur canadien peut devoir obtenir une Étude d’impact sur le marché du travail (EIMT) positive ou neutre, ou soumettre une offre d’emploi dans le cadre d’une dispense d’EIMT (comme certains accords internationaux ou la Mobilité francophone).',
        EN: 'Depending on the case, a Canadian employer may need to obtain a positive or neutral Labour Market Impact Assessment (LMIA), or submit an employment offer under an LMIA-exempt stream (such as certain international agreements or Francophone Mobility).',
      },
    ],
    audienceItems: [
      { FR: 'Travailleurs ayant déjà une offre d’emploi valide d’un employeur canadien.', EN: 'Workers who already hold a valid job offer from a Canadian employer.' },
      { FR: 'Personnes souhaitant se renseigner sur la distinction entre permis ouvert, permis fermé, EIMT et dispenses.', EN: 'Individuals seeking general clarity on open permits, employer-specific permits, LMIAs, and exemptions.' },
    ],
    conditionsIntro: {
      FR: 'Chaque sous-catégorie obéit à des conditions précises qui dépendent de l’employeur, du poste et de la situation du demandeur. Vérifiez toujours les pages officielles d’IRCC.',
      EN: 'Each sub-category carries specific conditions tied to the employer, occupation, and applicant situation. Always verify on official IRCC pages.',
    },
    conditionsItems: [
      {
        title: { FR: 'Permis de travail ouvert', EN: 'Open work permit' },
        description: { FR: 'Réservé à des situations précises définies par IRCC (par exemple certains conjoints admissibles ou diplômés admissibles).', EN: 'Limited to specific situations defined by IRCC (for example certain eligible spouses or graduates).' },
      },
      {
        title: { FR: 'Permis lié à un employeur donné', EN: 'Employer-specific work permit' },
        description: { FR: 'Demande une offre d’emploi officielle et le respect par l’employeur de ses obligations administratives avant le dépôt.', EN: 'Requires an official job offer and the employer fulfilling its administrative obligations prior to submission.' },
      },
      {
        title: { FR: 'EIMT ou dispense d’EIMT', EN: 'LMIA or LMIA exemption' },
        description: { FR: 'L’EIMT évalue l’impact de l’embauche sur le marché du travail canadien. Certaines catégories spécifiques en sont dispensées sous conditions.', EN: 'An LMIA assesses the impact of hiring on the Canadian labour market. Specific categories are exempt subject to conditions.' },
      },
      {
        title: { FR: 'Obligations générales de l’employeur', EN: 'General employer obligations' },
        description: { FR: 'L’employeur doit transmettre les documents officiels requis (copie de l’EIMT ou numéro d’offre d’emploi via le Portail des employeurs) et respecter les normes applicables.', EN: 'The employer must provide required official documents (LMIA copy or offer-of-employment number via the Employer Portal) and comply with applicable standards.' },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide', EN: 'Valid passport' },
      { FR: 'Offre d’emploi écrite / contrat signé (lorsque applicable)', EN: 'Written job offer / signed contract (when applicable)' },
      { FR: 'Copie de la lettre d’EIMT ou numéro d’offre d’emploi dispensée d’EIMT (lorsque applicable)', EN: 'Copy of LMIA letter or LMIA-exempt offer-of-employment number (when applicable)' },
      { FR: 'Preuves d’expérience professionnelle, CV à jour et diplômes ou licences', EN: 'Work experience records, updated resume, and diplomas or licenses' },
      { FR: 'Documents d’état civil et autres pièces selon la catégorie', EN: 'Civil status records and other category-specific items' },
    ],
    stepsItems: [
      { title: { FR: '01 — Identifier les ressources officielles correspondant à votre situation', EN: '01 — Identify the official resources for your situation' }, description: { FR: 'Lire les guides d’IRCC distinguant permis ouvert, EIMT et dispenses.', EN: 'Read IRCC guides distinguishing open permits, LMIAs, and exemptions.' } },
      { title: { FR: '02 — Vérifier les démarches effectuées par l’employeur', EN: '02 — Confirm steps completed by the employer' }, description: { FR: 'Pour un permis lié à un employeur, s’assurer de disposer du document officiel émis à l’employeur.', EN: 'For an employer-specific permit, ensure you have the required employer-issued reference document.' } },
      { title: { FR: '03 — Organiser les preuves professionnelles et personnelles', EN: '03 — Organize professional and personal records' }, description: { FR: 'Classer diplômes, attestations d’emploi et contrats en fichiers PDF conformes.', EN: 'Sort diplomas, employment letters, and contracts into structured PDF files.' } },
      { title: { FR: '04 — Soumettre vous-même votre demande', EN: '04 — Submit your own application' }, description: { FR: 'Passer par votre compte personnel sur Canada.ca.', EN: 'Submit through your personal account on Canada.ca.' } },
    ],
    attentionPoints: [
      { FR: 'Nous ne sommes pas une agence de recrutement : nous ne fournissons pas d’offres d’emploi et ne mettons pas les candidats en contact avec des employeurs.', EN: 'We are not a recruitment agency: we do not provide job offers or connect candidates with employers.' },
      { FR: 'Méfiez-vous de toute promesse payante d’emploi garanti ou de permis approuvé.', EN: 'Be cautious of any paid promise guaranteeing a job or an approved permit.' },
    ],
    ourSupportItems: [
      { FR: 'Repérage des guides officiels sur les permis ouverts, EIMT et dispenses', EN: 'Locating official guides on open permits, LMIAs, and exemptions' },
      { FR: 'Organisation documentaire et conversion PDF de vos preuves professionnelles', EN: 'Document organization and PDF conversion of your professional records' },
      { FR: 'Listes de contrôle administratives adaptées aux pièces que vous souhaitez réunir', EN: 'Administrative checklists tailored to the documents you plan to compile' },
    ],
    clientResponsibilityItems: [
      { FR: 'Obtenir une offre d’emploi authentique et vérifier votre admissibilité (ou consulter un représentant autorisé)', EN: 'Secure a genuine job offer and verify eligibility (or consult an authorized representative)' },
      { FR: 'Confirmer avec l’employeur les démarches officielles liées à l’EIMT ou à la dispense', EN: 'Confirm official LMIA or exemption steps directly with the employer' },
      { FR: 'Remplir, signer et soumettre votre propre demande sur Canada.ca', EN: 'Complete, sign, and submit your own application on Canada.ca' },
    ],
    faqs: [
      {
        question: { FR: 'Pouvez-vous me trouver un employeur canadien ?', EN: 'Can you find me a Canadian employer?' },
        answer: { FR: 'Non. Nous n’offrons aucun service de recrutement, de placement ni de vente d’offres d’emploi.', EN: 'No. We offer no recruitment, placement, or job-offer services.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Permis de travail — Aperçu officiel (IRCC)', EN: 'Work permits — Official overview (IRCC)' }, url: OFFICIAL_LINKS.workPermitOverview.FR },
      { label: { FR: 'Permis de travail temporaire (IRCC)', EN: 'Temporary work permits (IRCC)' }, url: OFFICIAL_LINKS.workPermitTemporary.FR },
      { label: { FR: 'Vérifier les délais de traitement (IRCC)', EN: 'Check processing times (IRCC)' }, url: OFFICIAL_LINKS.processingTimes.FR },
    ],
  },
  {
    slug: 'travailler-pendant-etudes',
    path: '/travailler-pendant-etudes',
    iconKey: 'clock',
    badge: {
      FR: 'Étudiants internationaux et diplômés',
      EN: 'International students & graduates',
    },
    title: {
      FR: 'Travail pendant et après les études',
      EN: 'Working during & after studies',
    },
    cardDescription: {
      FR: 'Informez-vous sur les conditions de travail des étudiants étrangers, les stages et le permis de travail postdiplôme.',
      EN: 'Learn about work conditions for international students, co-op placements, and the Post-Graduation Work Permit.',
    },
    heroSummary: {
      FR: 'Repères publics essentiels sur le travail sur le campus, le travail hors campus, les stages coopératifs et le permis de travail postdiplôme (PTPD).',
      EN: 'Essential public references on on-campus work, off-campus work, co-op placements, and the Post-Graduation Work Permit (PGWP).',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur les ressources publiques et votre assistance administrative concernant le travail pendant ou après les études au Canada.',
      EN: 'Hello, I would like information about public resources and your administrative assistance regarding working during or after studies in Canada.',
    },
    overviewTitle: {
      FR: 'Travailler pendant et après un programme d’études',
      EN: 'Working during and after a study program',
    },
    overviewParagraphs: [
      {
        FR: 'Certains étudiants internationaux titulaires d’un permis d’études valide peuvent être autorisés à travailler sur le campus ou hors campus sans permis de travail distinct, à condition de respecter strictement les conditions inscrites sur leur permis et les règles en vigueur d’IRCC.',
        EN: 'Some international students holding a valid study permit may be authorized to work on campus or off campus without a separate work permit, provided they strictly meet the conditions on their permit and current IRCC rules.',
      },
      {
        FR: 'Cependant, chaque étudiant ne remplit pas automatiquement ces conditions : un stage obligatoire peut exiger un permis de travail coop, et l’admissibilité au permis de travail postdiplôme (PTPD) dépend notamment de l’établissement, du programme, de la durée, du domaine d’études et des exigences linguistiques applicables selon la date de demande.',
        EN: 'However, not every student automatically meets these conditions: a mandatory placement may require a co-op work permit, and eligibility for a Post-Graduation Work Permit (PGWP) depends on the institution, program, length, field of study, and language requirements applicable at the time of application.',
      },
    ],
    audienceItems: [
      { FR: 'Étudiants internationaux qui souhaitent retrouver les règles officielles figurant sur Canada.ca.', EN: 'International students looking to review official rules on Canada.ca.' },
      { FR: 'Diplômés récents qui préparent et organisent les documents liés à une éventuelle demande de PTPD.', EN: 'Recent graduates organizing documents for a potential PGWP application.' },
    ],
    conditionsIntro: {
      FR: 'Les plafonds d’heures hors campus, domaines d’études admissibles au PTPD et seuils linguistiques ont connu des mises à jour importantes. Vérifiez toujours la version la plus récente sur Canada.ca.',
      EN: 'Off-campus work-hour limits, PGWP-eligible fields of study, and language thresholds have undergone important updates. Always check the latest version on Canada.ca.',
    },
    conditionsItems: [
      {
        title: { FR: 'Travail sur le campus', EN: 'On-campus work' },
        description: { FR: 'Soumis à des conditions d’inscription à temps plein et de validité du permis d’études publiées par IRCC.', EN: 'Subject to full-time enrolment and study permit validity conditions published by IRCC.' },
      },
      {
        title: { FR: 'Travail hors campus', EN: 'Off-campus work' },
        description: { FR: 'Exige que la mention d’autorisation figure sur le permis d’études et impose de respecter les limites d’heures hebdomadaires publiées pendant les sessions régulières.', EN: 'Requires work authorization remarks on the study permit and strict adherence to published weekly hour limits during regular academic terms.' },
      },
      {
        title: { FR: 'Stages et programmes coopératifs', EN: 'Internships & co-op placements' },
        description: { FR: 'Lorsque le stage est une composante obligatoire du programme, un permis de travail coop peut être requis avant de commencer.', EN: 'When a work placement is a mandatory component of the program, a co-op work permit may be required before starting.' },
      },
      {
        title: { FR: 'Permis de travail postdiplôme (PTPD)', EN: 'Post-Graduation Work Permit (PGWP)' },
        description: { FR: 'Permet à certains diplômés admissibles d’acquérir une expérience de travail au Canada. Soumis à des conditions d’établissement, de domaine d’études et de compétences linguistiques selon les règles IRCC en vigueur.', EN: 'Allows certain eligible graduates to gain Canadian work experience, subject to institution, field-of-study, and language conditions under current IRCC rules.' },
      },
    ],
    documentsItems: [
      { FR: 'Permis d’études valide (et lecture attentive des conditions inscrites)', EN: 'Valid study permit (and careful review of printed conditions)' },
      { FR: 'Lettre d’inscription ou de fin d’études officielle et relevés de notes finaux', EN: 'Official enrolment or completion letter and final transcripts' },
      { FR: 'Lettre de l’établissement confirmant le caractère obligatoire du stage (pour coop)', EN: 'Institution letter confirming mandatory placement (for co-op)' },
      { FR: 'Résultats d’examen linguistique officiel, lorsque requis pour le PTPD', EN: 'Official language test results, when required for the PGWP' },
    ],
    stepsItems: [
      { title: { FR: '01 — Vérifier les mentions inscrites sur son permis d’études', EN: '01 — Check remarks printed on your study permit' }, description: { FR: 'Confirmer si le permis autorise déjà certaines formes de travail.', EN: 'Confirm whether your permit already lists work authorization remarks.' } },
      { title: { FR: '02 — Consulter les critères actualisés sur Canada.ca', EN: '02 — Review updated criteria on Canada.ca' }, description: { FR: 'Vérifier les plafonds d’heures, domaines admissibles et exigences linguistiques du PTPD.', EN: 'Verify hour limits, eligible fields, and PGWP language requirements.' } },
      { title: { FR: '03 — Organiser vos attestations scolaires et résultats', EN: '03 — Organize school letters and results' }, description: { FR: 'Assembler les preuves en fichiers PDF nets avant les échéances publiées.', EN: 'Assemble records into clean PDF files ahead of published deadlines.' } },
      { title: { FR: '04 — Soumettre soi-même toute demande requise', EN: '04 — Submit any required application yourself' }, description: { FR: 'Effectuer le dépôt directement via votre compte personnel IRCC.', EN: 'Submit directly via your personal IRCC account.' } },
    ],
    attentionPoints: [
      { FR: 'Tous les étudiants étrangers n’ont pas automatiquement besoin d’un permis de travail séparé pour travailler sur ou hors campus, mais tous ne sont pas automatiquement admissibles non plus.', EN: 'Not every international student automatically needs a separate work permit for on/off-campus work, nor is every student automatically eligible.' },
      { FR: 'L’obtention d’un diplôme canadien ne garantit pas automatiquement l’admissibilité au PTPD.', EN: 'Completing a Canadian credential does not automatically guarantee PGWP eligibility.' },
    ],
    ourSupportItems: [
      { FR: 'Accès guidé aux pages officielles d’IRCC sur le travail étudiant, le coop et le PTPD', EN: 'Guided access to official IRCC pages on student work, co-op, and PGWP' },
      { FR: 'Listes de contrôle documentaires et classement PDF de vos relevés et lettres officielles', EN: 'Document checklists and PDF sorting of your transcripts and official letters' },
    ],
    clientResponsibilityItems: [
      { FR: 'Vérifier personnellement vos conditions sur votre permis et auprès de votre établissement', EN: 'Personally verify your permit conditions and check with your institution' },
      { FR: 'Respecter les limites d’heures, les échéances et les conditions linguistiques applicables', EN: 'Comply with hour limits, deadlines, and applicable language conditions' },
      { FR: 'Soumettre personnellement toute demande de permis coop ou PTPD', EN: 'Personally submit any co-op permit or PGWP application' },
    ],
    faqs: [
      {
        question: { FR: 'Tout étudiant étranger a-t-il droit au PTPD ?', EN: 'Is every international student eligible for a PGWP?' },
        answer: { FR: 'Non. L’admissibilité au PTPD dépend de critères précis publiés par IRCC (établissement, programme, durée, domaine d’études et langue selon le cas). Vérifiez toujours votre programme sur Canada.ca.', EN: 'No. PGWP eligibility depends on specific criteria published by IRCC (institution, program, duration, field of study, and language where applicable). Always verify your program on Canada.ca.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Travailler pendant vos études au Canada (IRCC)', EN: 'Work while studying in Canada (IRCC)' }, url: OFFICIAL_LINKS.workDuringStudy.FR },
      { label: { FR: 'Permis de travail postdiplôme — PTPD (IRCC)', EN: 'Post-Graduation Work Permit — PGWP (IRCC)' }, url: OFFICIAL_LINKS.pgwpOverview.FR },
    ],
  },
  {
    slug: 'visa-visiteur',
    path: '/visa-visiteur',
    iconKey: 'plane',
    badge: {
      FR: 'Séjour temporaire',
      EN: 'Temporary stay',
    },
    title: {
      FR: 'Visa visiteur',
      EN: 'Visitor visa',
    },
    cardDescription: {
      FR: 'Préparez votre séjour touristique, familial ou professionnel au Canada en découvrant les documents généralement demandés.',
      EN: 'Prepare your tourism, family, or business visit to Canada by reviewing commonly requested documents.',
    },
    heroSummary: {
      FR: 'Informations générales et organisation documentaire pour les séjours touristiques, les visites familiales et les voyages d’affaires au Canada.',
      EN: 'General information and document organization for tourism, family visits, and business trips to Canada.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur votre assistance administrative pour organiser les documents liés à une demande de visa visiteur pour le Canada.',
      EN: 'Hello, I would like information about your administrative assistance for organizing documents related to a Canadian visitor visa application.',
    },
    overviewTitle: {
      FR: 'Le visa visiteur en bref',
      EN: 'Visitor visa at a glance',
    },
    overviewParagraphs: [
      {
        FR: 'Le visa de résident temporaire (couramment appelé visa visiteur) est destiné aux voyageurs soumis à l’obligation de visa qui souhaitent séjourner temporairement au Canada pour du tourisme, rendre visite à la famille ou à des amis, ou effectuer une visite d’affaires.',
        EN: 'A temporary resident visa (commonly called a visitor visa) is for visa-required travellers planning a temporary stay in Canada for tourism, visiting family or friends, or business visits.',
      },
      {
        FR: 'Selon votre passeport, vous pourriez avoir besoin d’une autorisation de voyage électronique (AVE) plutôt que d’un visa visiteur : vérifiez toujours l’outil officiel d’IRCC.',
        EN: 'Depending on your passport, you may need an electronic travel authorization (eTA) instead of a visitor visa: always check the official IRCC tool.',
      },
    ],
    audienceItems: [
      { FR: 'Voyageurs préparant un séjour touristique ou culturel au Canada.', EN: 'Travellers planning a tourism or cultural trip to Canada.' },
      { FR: 'Membres de famille et amis rendant visite à des proches au Canada.', EN: 'Family members and friends visiting loved ones in Canada.' },
      { FR: 'Professionnels se rendant au Canada pour des réunions, conférences ou visites d’affaires.', EN: 'Professionals travelling to Canada for meetings, conferences, or business visits.' },
    ],
    conditionsIntro: {
      FR: 'L’agent d’IRCC évalue chaque demande au cas par cas selon les critères officiels publiés. Aucune liste de documents ne garantit une approbation.',
      EN: 'IRCC officers assess each application individually under published official criteria. No document list guarantees approval.',
    },
    conditionsItems: [
      {
        title: { FR: 'Objet clair du voyage', EN: 'Clear purpose of travel' },
        description: { FR: 'Explication factuelle et cohérente du motif du séjour (tourisme, visite familiale, événement ou affaires) et des dates envisagées.', EN: 'Factual, consistent explanation of the reason for visiting (tourism, family, event, or business) and intended dates.' },
      },
      {
        title: { FR: 'Preuves financières', EN: 'Financial proof' },
        description: { FR: 'Éléments démontrant la capacité à couvrir le séjour, le transport et les dépenses quotidiennes.', EN: 'Records demonstrating ability to cover the stay, travel, and daily expenses.' },
      },
      {
        title: { FR: 'Hébergement et itinéraire', EN: 'Accommodation & itinerary' },
        description: { FR: 'Informations sur le lieu de séjour prévu ou lettre d’invitation lorsque pertinente.', EN: 'Details on planned accommodation or an invitation letter when relevant.' },
      },
      {
        title: { FR: 'Liens avec le pays de résidence', EN: 'Ties to country of residence' },
        description: { FR: 'Documents illustrant la situation professionnelle, familiale ou patrimoniale dans le pays de résidence habituel.', EN: 'Documents showing professional, family, or property ties to your usual country of residence.' },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide', EN: 'Valid passport' },
      { FR: 'Itinéraire ou description de l’objet du voyage (et preuve d’événement/réunion pour affaires)', EN: 'Itinerary or travel purpose summary (and event/meeting proof for business)' },
      { FR: 'Lettre d’invitation (lorsque vous rendez visite à un proche)', EN: 'Invitation letter (when visiting family or friends)' },
      { FR: 'Preuves d’hébergement', EN: 'Accommodation details' },
      { FR: 'Preuves financières (relevés bancaires, fiches de paie, etc.)', EN: 'Financial proofs (bank statements, pay stubs, etc.)' },
      { FR: 'Attestation d’emploi, d’études ou autres preuves de liens dans le pays de résidence', EN: 'Employment, enrolment, or other records of ties in your country of residence' },
    ],
    stepsItems: [
      { title: { FR: '01 — Vérifier le document de voyage requis (visa ou AVE)', EN: '01 — Check required travel document (visa or eTA)' }, description: { FR: 'Utiliser l’outil officiel sur Canada.ca selon votre passeport.', EN: 'Use the official tool on Canada.ca based on your passport.' } },
      { title: { FR: '02 — Rassembler les pièces justificatives pertinentes', EN: '02 — Gather relevant supporting records' }, description: { FR: 'Réunir preuves financières, hébergement, liens et invitation le cas échéant.', EN: 'Collect financial proof, accommodation, ties, and invitation if applicable.' } },
      { title: { FR: '03 — Mettre en ordre les fichiers numériques', EN: '03 — Organize digital files' }, description: { FR: 'Regrouper et nommer proprement chaque PDF dans un format lisible.', EN: 'Group and clearly label each PDF in a readable format.' } },
      { title: { FR: '04 — Soumettre sa demande directement sur le portail IRCC', EN: '04 — Submit directly on the IRCC portal' }, description: { FR: 'Remplir les formulaires officiels, payer les frais et effectuer la biométrie si demandée.', EN: 'Complete official forms, pay fees, and complete biometrics if requested.' } },
    ],
    attentionPoints: [
      { FR: 'Un visa visiteur ne permet pas de travailler ni d’entreprendre un programme d’études de longue durée sans autorisation appropriée.', EN: 'A visitor visa does not authorize working or undertaking long-term studies without proper authorization.' },
      { FR: 'Nous ne pouvons pas garantir l’issue ni la durée de traitement d’une demande de visa.', EN: 'We cannot guarantee the outcome or processing time of any visa application.' },
    ],
    ourSupportItems: [
      { FR: 'Listes de contrôle documentaires fondées sur les guides publics de visite', EN: 'Document checklists based on public visitor guides' },
      { FR: 'Mise en forme, fusion, compression et nommage de vos fichiers PDF', EN: 'Formatting, merging, compressing, and naming your PDF files' },
      { FR: 'Repérage des pages officielles d’IRCC pour le visa visiteur ou l’AVE', EN: 'Locating official IRCC pages for visitor visas or eTAs' },
    ],
    clientResponsibilityItems: [
      { FR: 'Décider des documents que vous souhaitez présenter et vérifier leur exactitude', EN: 'Decide which documents to present and verify their accuracy' },
      { FR: 'Répondre honnêtement aux formulaires officiels et soumettre votre demande vous-même', EN: 'Answer official forms truthfully and submit your application yourself' },
    ],
    faqs: [
      {
        question: { FR: 'Une lettre d’invitation est-elle obligatoire pour un visa visiteur ?', EN: 'Is an invitation letter mandatory for a visitor visa?' },
        answer: { FR: 'Elle est pertinente principalement lors d’une visite familiale ou amicale, mais peut ne pas s’appliquer à un simple voyage touristique. Consultez Canada.ca selon votre motif de visite.', EN: 'It is mainly relevant when visiting family or friends, and may not apply to general tourism. Check Canada.ca for your specific travel purpose.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Visiter le Canada — Page officielle (IRCC)', EN: 'Visit Canada — Official page (IRCC)' }, url: OFFICIAL_LINKS.visitorVisaOverview.FR },
      { label: { FR: 'Vérifier les délais de traitement (IRCC)', EN: 'Check processing times (IRCC)' }, url: OFFICIAL_LINKS.processingTimes.FR },
      { label: { FR: 'Frais gouvernementaux officiels (IRCC)', EN: 'Official government fees (IRCC)' }, url: OFFICIAL_LINKS.feesIrcc.FR },
    ],
  },
  {
    slug: 'mobilite-francophone',
    path: '/mobilite-francophone',
    iconKey: 'languages',
    badge: {
      FR: 'Emploi francophone hors Québec',
      EN: 'Francophone work outside Quebec',
    },
    title: {
      FR: 'Mobilité francophone',
      EN: 'Francophone Mobility',
    },
    cardDescription: {
      FR: 'Découvrez le programme facilitant l’embauche de travailleurs francophones par des employeurs canadiens à l’extérieur du Québec.',
      EN: 'Explore the program that facilitates hiring French-speaking workers by Canadian employers outside Quebec.',
    },
    heroSummary: {
      FR: 'Informations générales sur le volet Mobilité francophone du Programme de mobilité internationale (PMI), destiné à des emplois situés à l’extérieur du Québec.',
      EN: 'General information on the Francophone Mobility stream of the International Mobility Program (IMP), designed for jobs located outside Quebec.',
    },
    whatsappMessage: {
      FR: 'Bonjour, je souhaite des renseignements sur les ressources publiques et votre assistance administrative documentaire concernant la Mobilité francophone.',
      EN: 'Hello, I would like information about public resources and your administrative document assistance regarding Francophone Mobility.',
    },
    overviewTitle: {
      FR: 'La Mobilité francophone en bref',
      EN: 'Francophone Mobility at a glance',
    },
    overviewParagraphs: [
      {
        FR: 'La Mobilité francophone est une dispense d’Étude d’impact sur le marché du travail (EIMT) relevant du Programme de mobilité internationale. Elle facilite l’embauche de travailleurs étrangers francophones par des employeurs situés dans les provinces et territoires canadiens à l’extérieur du Québec.',
        EN: 'Francophone Mobility is a Labour Market Impact Assessment (LMIA) exemption under the International Mobility Program. It helps employers in Canadian provinces and territories outside Quebec hire French-speaking foreign workers.',
      },
      {
        FR: 'Pour y recourir, l’employeur doit d’abord soumettre une offre d’emploi admissible via le Portail des employeurs d’IRCC avant que le travailleur ne dépose lui-même sa demande de permis de travail.',
        EN: 'To use this stream, the employer must first submit an eligible job offer through IRCC’s Employer Portal before the worker applies for a work permit.',
      },
    ],
    audienceItems: [
      { FR: 'Travailleurs francophones souhaitant comprendre le cadre public d’une embauche à l’extérieur du Québec.', EN: 'French-speaking workers seeking to understand the public framework for employment outside Quebec.' },
      { FR: 'Candidats disposant déjà d’une offre d’emploi authentique et souhaitant organiser leurs documents linguistiques et professionnels.', EN: 'Candidates who already hold a genuine job offer and want to organize their language and career records.' },
    ],
    conditionsIntro: {
      FR: 'Les niveaux linguistiques minimaux, catégories CNP admissibles et exigences du Portail des employeurs peuvent être ajustés par IRCC. Consultez toujours Canada.ca.',
      EN: 'Minimum language levels, eligible NOC categories, and Employer Portal requirements may be updated by IRCC. Always consult Canada.ca.',
    },
    conditionsItems: [
      {
        title: { FR: 'Emploi à l’extérieur du Québec', EN: 'Job outside Quebec' },
        description: { FR: 'Le lieu de travail principal doit se trouver dans une province ou un territoire autre que le Québec.', EN: 'The primary work location must be in a Canadian province or territory other than Quebec.' },
      },
      {
        title: { FR: 'Exigences linguistiques en français', EN: 'French language requirements' },
        description: { FR: 'Le candidat doit démontrer une maîtrise fonctionnelle du français (oral et/ou compréhension selon les seuils NCLC actuels publiés par IRCC).', EN: 'The candidate must demonstrate functional French proficiency (speaking/listening under current NCLC thresholds published by IRCC).' },
      },
      {
        title: { FR: 'Offre d’emploi admissible et dispense d’EIMT', EN: 'Eligible job offer & LMIA exemption' },
        description: { FR: 'Le poste doit être couvert par les catégories admissibles publiées pour ce volet dispensé d’EIMT.', EN: 'The position must fall within the eligible categories published for this LMIA-exempt stream.' },
      },
      {
        title: { FR: 'Responsabilités de l’employeur (Portail des employeurs)', EN: 'Employer responsibilities (Employer Portal)' },
        description: { FR: 'L’employeur doit soumettre l’offre d’emploi officielle, payer les frais de conformité applicables et remettre le numéro d’offre au travailleur.', EN: 'The employer must submit the official offer, pay applicable compliance fees, and give the offer number to the worker.' },
      },
    ],
    documentsItems: [
      { FR: 'Passeport valide', EN: 'Valid passport' },
      { FR: 'Preuves de compétence en français (test reconnu ou autres justificatifs acceptés selon Canada.ca)', EN: 'Proof of French proficiency (recognized test or other proofs accepted on Canada.ca)' },
      { FR: 'Offre d’emploi officielle et numéro transmis par l’employeur via le Portail des employeurs', EN: 'Official job offer and Employer Portal offer number provided by the employer' },
      { FR: 'CV, diplômes et attestations d’expérience professionnelle', EN: 'Resume, diplomas, and employment reference letters' },
    ],
    stepsItems: [
      { title: { FR: '01 — Consulter la fiche officielle Mobilité francophone', EN: '01 — Read the official Francophone Mobility page' }, description: { FR: 'Vérifier les critères linguistiques et catégories professionnelles actuels sur Canada.ca.', EN: 'Check current language thresholds and occupation categories on Canada.ca.' } },
      { title: { FR: '02 — Démarche préalable de l’employeur', EN: '02 — Employer’s preliminary step' }, description: { FR: 'L’employeur canadien (hors Québec) soumet l’offre dans le Portail des employeurs.', EN: 'The Canadian employer (outside Quebec) submits the offer in the Employer Portal.' } },
      { title: { FR: '03 — Organiser vos documents professionnels et linguistiques', EN: '03 — Organize professional and language records' }, description: { FR: 'Mettre au propre vos preuves de langue, CV, diplômes et attestations.', EN: 'Prepare clean PDFs of language proofs, resume, diplomas, and references.' } },
      { title: { FR: '04 — Déposer soi-même la demande de permis de travail', EN: '04 — Submit your own work permit application' }, description: { FR: 'Effectuer la demande via votre compte personnel IRCC.', EN: 'Submit through your personal IRCC account.' } },
    ],
    attentionPoints: [
      { FR: 'Immigrer Au Canada ne vend aucune offre d’emploi, ne garantit aucun emploi et ne fournit aucun service de recrutement.', EN: 'Immigrer Au Canada does not sell job offers, guarantee employment, or provide recruitment services.' },
      { FR: 'Ce volet ne s’applique pas aux emplois situés au Québec.', EN: 'This stream does not apply to jobs located in Quebec.' },
    ],
    ourSupportItems: [
      { FR: 'Repérage guidé des pages officielles IRCC sur la Mobilité francophone', EN: 'Guided location of official IRCC pages on Francophone Mobility' },
      { FR: 'Organisation et mise en forme PDF de vos documents linguistiques et professionnels', EN: 'Organization and PDF formatting of your language and professional documents' },
      { FR: 'Listes de contrôle administratives pour suivre les pièces réunies', EN: 'Administrative checklists to track gathered records' },
    ],
    clientResponsibilityItems: [
      { FR: 'Trouver vous-même un employeur authentique à l’extérieur du Québec', EN: 'Find a genuine employer outside Quebec independently' },
      { FR: 'Vous assurer que l’employeur remplit ses obligations dans le Portail des employeurs', EN: 'Ensure the employer completes its obligations in the Employer Portal' },
      { FR: 'Vérifier votre admissibilité et soumettre personnellement votre demande', EN: 'Verify your eligibility and submit your application yourself' },
    ],
    specialNotice: {
      title: { FR: 'Avertissement recrutement', EN: 'Recruitment disclaimer' },
      body: {
        FR: 'Nous ne sommes pas une agence de placement ni de recrutement. Nous ne vendons aucune offre d’emploi, ne garantissons aucun poste et ne mettons pas les candidats en relation avec des employeurs.',
        EN: 'We are not a placement or recruitment agency. We do not sell job offers, guarantee jobs, or connect candidates with employers.',
      },
    },
    faqs: [
      {
        question: { FR: 'Vendez-vous des offres d’emploi pour la Mobilité francophone ?', EN: 'Do you sell job offers for Francophone Mobility?' },
        answer: { FR: 'Absolument pas. Nous ne sommes pas une agence de recrutement et nous ne fournissons ni ne vendons jamais d’offre d’emploi.', EN: 'Absolutely not. We are not a recruitment agency and we never provide or sell job offers.' },
      },
    ],
    officialSources: [
      { label: { FR: 'Mobilité francophone — Page officielle (IRCC)', EN: 'Francophone Mobility — Official page (IRCC)' }, url: OFFICIAL_LINKS.francophoneMobility.FR },
      { label: { FR: 'Permis de travail temporaire (IRCC)', EN: 'Temporary work permits (IRCC)' }, url: OFFICIAL_LINKS.workPermitTemporary.FR },
    ],
  },
];

export const getServiceBySlug = (slug: string): ServiceDetailData | undefined =>
  SERVICES_DATA.find((service) => service.slug === slug);
