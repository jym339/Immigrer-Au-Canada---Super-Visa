import heroCanadaImg from '../assets/images/hero_canada_international_1798683986070.jpg';
import expressEntryImg from '../assets/images/express_entry_francophone_1798683986449.jpg';
import studyPermitImg from '../assets/images/study_permit_campus_1798683986024.jpg';
import workPermitImg from '../assets/images/work_permit_professionals_1798683987499.jpg';
import superVisaImg from '../assets/images/super_visa_family_1798683989226.jpg';
import workspaceImg from '../assets/images/about_document_organization_1798683987692.jpg';

export const IMAGES = {
  hero: heroCanadaImg,
  expressEntry: expressEntryImg,
  studyPermit: studyPermitImg,
  workPermit: workPermitImg,
  superVisa: superVisaImg,
  workspace: workspaceImg,
};

export const UI_COPY = {
  FR: {
    nav: {
      home: 'Accueil',
      services: 'Nos services',
      expressEntry: 'Entrée express',
      howItWorks: 'Comment ça marche',
      about: 'À propos',
      faq: 'FAQ',
      contact: 'Nous contacter',
      cta: 'Parler à notre équipe',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      allServices: 'Tous nos services',
      adminSupport: 'Assistance administrative',
    },
    hero: {
      badge: 'Accompagnement administratif · Immigration canadienne',
      title: 'Votre projet au Canada commence par une bonne préparation.',
      description:
        'Que vous souhaitiez étudier, travailler, visiter le Canada ou vous y établir de façon permanente, nous vous aidons à mieux comprendre les démarches publiques et à organiser vos documents pour que vous puissiez préparer et soumettre vous-même votre demande.',
      primaryCta: 'Découvrir nos services',
      secondaryCta: 'Discuter sur WhatsApp',
      reassurance: 'Vous gardez le contrôle de votre demande, du début à la fin.',
      disclosure:
        'Service indépendant d’information générale et d’assistance administrative. Nous ne sommes pas des représentants autorisés en immigration.',
      imageAlt:
        'Groupe diversifié de jeunes professionnels, d’étudiants et d’une famille souriante marchant sur une promenade urbaine canadienne ensoleillée.',
    },
    expressEntrySection: {
      badge: 'Notre domaine de prédilection',
      title: 'Vous parlez français ? Découvrez les possibilités offertes par Entrée express.',
      description:
        'Le Canada organise des rondes d’invitations destinées notamment aux candidats possédant de solides compétences linguistiques en français. Découvrez le fonctionnement de cette catégorie, les exigences linguistiques publiées et les documents généralement associés au processus.',
      noticeTitle: 'Point d’attention essentiel',
      noticeBody:
        'La catégorie de compétence linguistique en français requiert actuellement un niveau minimal NCLC 7 dans les quatre compétences en français, sous réserve de vérification sur Canada.ca. Le candidat doit aussi répondre aux critères d’un programme admissible dans Entrée express. Atteindre ce seuil ne garantit ni une invitation ni la résidence permanente.',
      abilitiesTitle: 'Les quatre compétences linguistiques évaluées',
      abilitiesSubtitle:
        'Les résultats doivent provenir d’un examen officiel reconnu par IRCC (TEF Canada ou TCF Canada) et atteindre le niveau minimal publié dans chaque compétence.',
      abilities: [
        { code: 'CO', title: 'Compréhension orale', desc: 'Comprendre le français parlé dans des échanges et contextes courants.' },
        { code: 'CE', title: 'Compréhension écrite', desc: 'Analyser des textes, courriels et documents écrits en français.' },
        { code: 'EO', title: 'Expression orale', desc: 'S’exprimer clairement à l’oral dans des situations variées.' },
        { code: 'EE', title: 'Expression écrite', desc: 'Rédiger des textes structurés et précis en français.' },
      ],
      topicsTitle: 'Notions clés publiées par IRCC',
      topics: [
        {
          title: 'Système Entrée express et sélection axée sur les catégories',
          desc: 'Système de gestion des demandes de résidence permanente pour certains travailleurs qualifiés, incluant des rondes ciblant la maîtrise du français.',
        },
        {
          title: 'Examens TEF Canada et TCF Canada (NCLC)',
          desc: 'Deux tests officiels reconnus par IRCC pour convertir vos résultats sur l’échelle canadienne NCLC. Les résultats ont une validité limitée (vérifiez Canada.ca).',
        },
        {
          title: 'Évaluation des diplômes d’études (EDE)',
          desc: 'Rapport délivré par un organisme désigné permettant d’établir la correspondance entre un diplôme obtenu hors du Canada et le système canadien.',
        },
        {
          title: 'Système de classement global (SCG / CRS)',
          desc: 'Outil officiel de classement fondé sur des facteurs comme l’âge, la scolarité, les langues et l’expérience professionnelle. Utilisez l’outil officiel d’IRCC.',
        },
        {
          title: 'Expérience professionnelle et CNP',
          desc: 'Correspondance entre les tâches exercées et la Classification nationale des professions (CNP) utilisée par le gouvernement du Canada.',
        },
        {
          title: 'Preuve de fonds et documents après invitation',
          desc: 'Lorsque requise selon le programme, preuve de fonds suffisants, suivie des pièces justificatives demandées après une éventuelle invitation à présenter une demande.',
        },
      ],
      timelineTitle: 'Les étapes générales d’Entrée express',
      timeline: [
        { step: '01', title: 'Comprendre le fonctionnement d’Entrée express' },
        { step: '02', title: 'Consulter les exigences officielles' },
        { step: '03', title: 'Passer les examens linguistiques requis' },
        { step: '04', title: 'Obtenir les évaluations nécessaires' },
        { step: '05', title: 'Rassembler et organiser ses documents' },
        { step: '06', title: 'Créer soi-même son profil' },
        { step: '07', title: 'Attendre une éventuelle invitation' },
        { step: '08', title: 'Préparer et soumettre sa demande' },
      ],
      primaryCta: 'Comprendre Entrée express',
      officialCta: 'Consulter les critères officiels',
      supportCta: 'Obtenir une aide administrative',
      crsLinkLabel: 'Outil officiel SCG / CRS (IRCC)',
    },
    servicesSection: {
      title: 'Quel est votre projet au Canada ?',
      subtitle:
        'Découvrez les principales démarches et les ressources disponibles pour mieux préparer votre projet.',
      featuredLabel: 'Service vedette',
      learnMore: 'En savoir plus',
    },
    whatWeDo: {
      title: 'Concrètement, comment pouvons-nous vous aider ?',
      subtitle:
        'Un soutien administratif clair, méthodique et respectueux de votre autonomie.',
      items: [
        {
          num: '01',
          title: 'Recherche d’information publique',
          desc: 'Nous vous aidons à retrouver les instructions, les formulaires et les ressources officielles accessibles au public.',
        },
        {
          num: '02',
          title: 'Organisation documentaire',
          desc: 'Nous vous aidons à classer, nommer et organiser les documents que vous avez réunis.',
        },
        {
          num: '03',
          title: 'Assistance technique',
          desc: 'Numérisation, conversion en PDF, compression, fusion et organisation de fichiers numériques.',
        },
        {
          num: '04',
          title: 'Listes de contrôle',
          desc: 'Nous mettons à votre disposition des listes de contrôle fondées sur les instructions publiques des autorités canadiennes.',
        },
        {
          num: '05',
          title: 'Soutien administratif',
          desc: 'Nous vous aidons à suivre vos tâches, vos échéances et les documents que vous souhaitez rassembler.',
        },
        {
          num: '06',
          title: 'Autonomie numérique',
          desc: 'Nous vous expliquons le fonctionnement général des outils numériques afin que vous puissiez effectuer vous-même vos démarches.',
        },
      ],
    },
    rolesComparison: {
      title: 'Vous restez maître de votre demande.',
      subtitle:
        'Pour garantir une transparence totale, voici la répartition exacte entre notre assistance administrative et vos responsabilités personnelles.',
      ourRoleTitle: 'Notre rôle',
      ourRoleItems: [
        'Présenter les ressources publiques',
        'Organiser vos fichiers',
        'Fournir une assistance technique',
        'Faciliter le suivi administratif',
        'Expliquer les étapes générales publiées',
      ],
      yourRoleTitle: 'Votre rôle',
      yourRoleItems: [
        'Choisir votre programme',
        'Vérifier votre admissibilité',
        'Déterminer les renseignements à déclarer',
        'Remplir vos formulaires',
        'Vérifier vos documents',
        'Accéder à votre compte personnel',
        'Signer et soumettre votre demande',
        'Communiquer directement avec IRCC',
      ],
      recommendation:
        'Si vous avez besoin d’un avis juridique, d’une évaluation personnalisée de votre admissibilité ou d’une représentation auprès d’IRCC, veuillez consulter un professionnel dûment autorisé.',
      verifyLink: 'Vérifier le registre officiel des représentants autorisés',
    },
    howItWorks: {
      title: 'Un accompagnement simple et transparent.',
      subtitle:
        'Quatre étapes claires, sans frais cachés ni promesse irréaliste.',
      steps: [
        {
          num: '01',
          title: 'Premier échange',
          desc: 'Expliquez-nous le type d’assistance administrative que vous recherchez.',
        },
        {
          num: '02',
          title: 'Définition du service',
          desc: 'Nous précisons les tâches administratives que nous pouvons effectuer, les limites de notre intervention et les frais applicables avant tout engagement.',
        },
        {
          num: '03',
          title: 'Organisation et préparation',
          desc: 'Nous vous aidons à organiser vos fichiers et à utiliser les ressources publiques nécessaires.',
        },
        {
          num: '04',
          title: 'Soumission autonome',
          desc: 'Vous vérifiez personnellement vos renseignements, prenez vos décisions et soumettez vous-même votre demande.',
        },
      ],
      note: 'Les frais administratifs sont précisés avant tout engagement. Les frais gouvernementaux, d’examens ou de traduction sont distincts.',
    },
    whyChooseUs: {
      title: 'Pourquoi choisir Immigrer Au Canada ?',
      subtitle:
        'Une approche internationale fondée sur la clarté, l’organisation et le respect strict du cadre réglementaire.',
      items: [
        'Accompagnement en français et en anglais',
        'Services accessibles à distance',
        'Attention particulière aux démarches francophones',
        'Transparence sur nos services et leurs limites',
        'Respect de votre autonomie',
        'Organisation méthodique de vos documents',
      ],
    },
    faqPreview: {
      title: 'Questions fréquentes',
      subtitle:
        'Des réponses franches sur notre rôle, nos limites et les notions publiques clés.',
      viewAll: 'Voir toutes les questions (17)',
    },
    contact: {
      title: 'Parlons de votre projet au Canada.',
      subtitle:
        'Contactez-nous pour préciser l’assistance administrative dont vous avez besoin. Aucun document sensible n’est requis sur ce formulaire.',
      whatsappLabel: 'WhatsApp direct',
      phoneLabel: 'Téléphone',
      emailLabel: 'Courriel',
      remoteNote: 'Accompagnement à distance à l’international · Français et anglais',
      formTitle: 'Préparer votre demande de contact',
      formHint:
        'Ce formulaire prépare un message prêt à être envoyé via WhatsApp ou votre messagerie courriel. Aucune donnée n’est stockée sur un serveur tiers.',
      fields: {
        firstName: 'Prénom',
        firstNamePlaceholder: 'Votre prénom',
        email: 'Adresse courriel',
        emailPlaceholder: 'vous@exemple.com',
        whatsapp: 'Numéro WhatsApp',
        whatsappPlaceholder: '+XX XXX XXX XXX',
        country: 'Pays de résidence',
        countryPlaceholder: 'Ex. : France, Sénégal, Maroc, Côte d’Ivoire, Canada…',
        subject: 'Sujet de votre demande',
        subjectPlaceholder: 'Sélectionnez un sujet',
        assistanceType: 'Type d’assistance administrative recherchée',
        assistanceTypePlaceholder: 'Ex. : organisation PDF, liste de contrôle, repérage de ressources publiques',
        message: 'Message',
        messagePlaceholder:
          'Décrivez brièvement votre besoin administratif (ne partagez pas de numéro de passeport, donnée bancaire ou mot de passe).',
      },
      acknowledgements: {
        scope:
          'Je comprends qu’Immigrer Au Canada offre des services d’information générale et d’assistance administrative et ne fournit pas de conseils personnalisés en immigration ni de représentation auprès d’IRCC.',
        privacy:
          'J’accepte d’utiliser ces coordonnées uniquement pour échanger au sujet de ma demande d’assistance administrative et j’ai pris connaissance de la politique de confidentialité.',
      },
      sensitiveWarning:
        'Important : ne transmettez jamais de numéro de passeport, d’information bancaire, de dossier médical, de numéro d’identification gouvernemental ni de mot de passe de compte.',
      sendWhatsapp: 'Continuer sur WhatsApp',
      sendEmail: 'Préparer un courriel',
      handoffTitle: 'Message prêt pour envoi direct',
      handoffBody:
        'Votre navigateur n’a pas envoyé le formulaire automatiquement : utilisez l’un des liens ci-dessous pour transmettre directement votre message via WhatsApp ou votre messagerie courriel.',
      validationError:
        'Veuillez remplir tous les champs requis, saisir une adresse courriel valide et cocher les deux cases de confirmation.',
      copyMessage: 'Copier le message',
      copied: 'Message copié',
      privacyLinkLabel: 'politique de confidentialité',
    },
    about: {
      badge: 'À propos de nous',
      title: 'Une approche transparente, organisée et internationale.',
      subtitle:
        'Immigrer Au Canada accompagne à distance les personnes du monde entier qui souhaitent mieux comprendre les informations publiques canadiennes et structurer leurs documents par elles-mêmes.',
      imageAlt:
        'Bureau lumineux avec dossiers classés, liste de contrôle, ordinateur portable et fournitures soigneusement organisées.',
      missionTitle: 'Notre mission',
      missionBody:
        'Préparer un dossier lié au Canada demande du temps, de la rigueur et une bonne lecture des instructions publiques. Notre mission est d’aider les personnes francophones et anglophones à y voir plus clair dans l’organisation administrative de leurs fichiers, tout en respectant pleinement leur autonomie et les règles canadiennes.',
      audienceTitle: 'Une ouverture internationale',
      audienceBody:
        'Nos services ne sont limités à aucune nationalité ni à aucun pays. Nous échangeons à distance avec des personnes situées en Afrique, en Europe, en Asie, en Amérique latine, en Amérique du Nord et ailleurs, avec une attention éditoriale particulière portée aux démarches francophones.',
      whatWeAreTitle: 'Ce que nous sommes',
      whatWeAre: [
        'Une entreprise indépendante d’information générale et d’assistance administrative',
        'Un appui méthodique pour classer, nommer et formater vos fichiers numériques',
        'Un service bilingue (français et anglais) accessible à distance',
        'Un facilitateur pour retrouver les sources officielles publiques sur Canada.ca',
      ],
      whatWeAreNotTitle: 'Ce que nous ne sommes pas',
      whatWeAreNot: [
        'Ni avocats, ni notaires, ni consultants réglementés en immigration canadienne',
        'Ni représentants autorisés auprès d’IRCC',
        'Ni une agence gouvernementale ou un partenaire d’IRCC',
        'Ni une agence de recrutement ou de placement d’emploi',
      ],
    },
    servicePage: {
      backToServices: 'Retour aux services',
      audienceTitle: 'À qui s’adresse cette démarche ?',
      conditionsTitle: 'Conditions générales publiées par IRCC',
      documentsTitle: 'Documents généralement demandés',
      stepsTitle: 'Étapes principales',
      attentionTitle: 'Points d’attention fréquents',
      ourSupportTitle: 'Notre assistance administrative',
      clientTitle: 'Ce que vous devez faire vous-même',
      faqTitle: 'Questions fréquentes sur cette démarche',
      sourcesTitle: 'Sources officielles',
      sourcesNote:
        'Consultez systématiquement Canada.ca pour vérifier les exigences, formulaires, frais et délais en vigueur avant toute démarche.',
      whatsappTitle: 'Besoin d’aide pour organiser vos documents ?',
      whatsappDesc:
        'Échangez avec notre équipe pour préciser l’assistance administrative souhaitée. Nous ne fournissons pas de conseils personnalisés en immigration ni de représentation.',
      whatsappBtn: 'Discuter sur WhatsApp',
      contactBtn: 'Accéder au formulaire',
    },
    footer: {
      tagline:
        'Information générale et assistance administrative pour la préparation de vos documents liés au Canada. Services offerts à distance en français et en anglais.',
      servicesTitle: 'Démarches',
      companyTitle: 'Plateforme',
      legalTitle: 'Informations légales',
      contactTitle: 'Contact',
      links: {
        mentions: 'Mentions légales',
        privacy: 'Politique de confidentialité',
        terms: 'Conditions d’utilisation',
        disclaimer: 'Avis de non-responsabilité',
        officialIrcc: 'Site officiel Canada.ca',
        ciccRegister: 'Registre des représentants autorisés',
      },
      rights: '© 2026 Immigrer Au Canada. Tous droits réservés.',
    },
  },
  EN: {
    nav: {
      home: 'Home',
      services: 'Our services',
      expressEntry: 'Express Entry',
      howItWorks: 'How it works',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact us',
      cta: 'Speak with our team',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      allServices: 'All services',
      adminSupport: 'Administrative assistance',
    },
    hero: {
      badge: 'Administrative assistance · Canadian immigration',
      title: 'Your journey to Canada starts with solid preparation.',
      description:
        'Whether you plan to study, work, visit Canada, or settle permanently, we help you understand publicly available procedures and organize your documents so you can prepare and submit your own application.',
      primaryCta: 'Explore our services',
      secondaryCta: 'Chat on WhatsApp',
      reassurance: 'You stay in full control of your application, from start to finish.',
      disclosure:
        'Independent general information and administrative assistance service. We are not authorized immigration representatives.',
      imageAlt:
        'Diverse group of young professionals, students, and a smiling family walking along a sunlit Canadian waterfront promenade.',
    },
    expressEntrySection: {
      badge: 'Our core educational focus',
      title: 'Do you speak French? Explore opportunities through Express Entry.',
      description:
        'Canada holds invitation rounds notably for candidates with strong French-language proficiency. Learn how this category works, the published language requirements, and the documents commonly associated with the process.',
      noticeTitle: 'Important notice',
      noticeBody:
        'The French-language proficiency category currently requires a minimum NCLC 7 across all four French abilities, subject to verification on Canada.ca. Candidates must also qualify for an eligible Express Entry program. Meeting a language threshold does not guarantee an invitation or permanent residence.',
      abilitiesTitle: 'The four assessed language abilities',
      abilitiesSubtitle:
        'Results must come from an official IRCC-approved test (TEF Canada or TCF Canada) and meet the published minimum level in each ability.',
      abilities: [
        { code: 'CO', title: 'Listening', desc: 'Understanding spoken French in everyday and professional contexts.' },
        { code: 'CE', title: 'Reading', desc: 'Interpreting French texts, emails, and written documents.' },
        { code: 'EO', title: 'Speaking', desc: 'Communicating clearly aloud across varied situations.' },
        { code: 'EE', title: 'Writing', desc: 'Writing structured and accurate texts in French.' },
      ],
      topicsTitle: 'Key concepts published by IRCC',
      topics: [
        {
          title: 'Express Entry & category-based selection',
          desc: 'An application management system for certain skilled workers seeking permanent residence, including rounds targeting strong French skills.',
        },
        {
          title: 'TEF Canada & TCF Canada exams (NCLC)',
          desc: 'Two official French tests recognized by IRCC to convert scores onto the Canadian NCLC benchmark scale. Results carry a validity period (verify on Canada.ca).',
        },
        {
          title: 'Educational Credential Assessment (ECA)',
          desc: 'A report issued by a designated organization showing how a degree obtained outside Canada compares to the Canadian education system.',
        },
        {
          title: 'Comprehensive Ranking System (CRS / SCG)',
          desc: 'Official ranking framework based on factors such as age, education, languages, and work experience. Always use the official IRCC tool.',
        },
        {
          title: 'Work experience & NOC',
          desc: 'Matching actual job duties to Canada’s National Occupational Classification (NOC) system.',
        },
        {
          title: 'Proof of funds & post-invitation documents',
          desc: 'Where required by the program, proof of settlement funds, followed by supporting records requested after a potential Invitation to Apply.',
        },
      ],
      timelineTitle: 'General Express Entry steps',
      timeline: [
        { step: '01', title: 'Understand how Express Entry works' },
        { step: '02', title: 'Review official requirements' },
        { step: '03', title: 'Take required language tests' },
        { step: '04', title: 'Obtain necessary assessments' },
        { step: '05', title: 'Gather and organize documents' },
        { step: '06', title: 'Create your own profile' },
        { step: '07', title: 'Await a possible invitation' },
        { step: '08', title: 'Prepare and submit your application' },
      ],
      primaryCta: 'Understand Express Entry',
      officialCta: 'View official criteria',
      supportCta: 'Get administrative help',
      crsLinkLabel: 'Official CRS Tool (IRCC)',
    },
    servicesSection: {
      title: 'What is your project in Canada?',
      subtitle:
        'Explore the main pathways and public resources available to help prepare your project.',
      featuredLabel: 'Featured focus',
      learnMore: 'Learn more',
    },
    whatWeDo: {
      title: 'In practice, how can we help you?',
      subtitle:
        'Clear, methodical administrative support that respects your independence.',
      items: [
        {
          num: '01',
          title: 'Public information research',
          desc: 'We help you locate publicly available official instructions, forms, and resources.',
        },
        {
          num: '02',
          title: 'Document organization',
          desc: 'We help you classify, name, and organize the documents you have gathered.',
        },
        {
          num: '03',
          title: 'Technical assistance',
          desc: 'Scanning, PDF conversion, compression, merging, and digital file organization.',
        },
        {
          num: '04',
          title: 'Checklists',
          desc: 'We provide checklists based on publicly available instructions from Canadian authorities.',
        },
        {
          num: '05',
          title: 'Administrative support',
          desc: 'We help you track your tasks, deadlines, and the documents you wish to collect.',
        },
        {
          num: '06',
          title: 'Digital autonomy',
          desc: 'We explain how general digital tools work so you can carry out your procedures yourself.',
        },
      ],
    },
    rolesComparison: {
      title: 'You remain in charge of your application.',
      subtitle:
        'For complete transparency, here is the exact distinction between our administrative assistance and your personal responsibilities.',
      ourRoleTitle: 'Our role',
      ourRoleItems: [
        'Present public resources',
        'Organize your files',
        'Provide technical assistance',
        'Support administrative tracking',
        'Explain general published steps',
      ],
      yourRoleTitle: 'Your role',
      yourRoleItems: [
        'Choose your program',
        'Verify your eligibility',
        'Decide what information to declare',
        'Complete your forms',
        'Verify your documents',
        'Access your personal account',
        'Sign and submit your application',
        'Communicate directly with IRCC',
      ],
      recommendation:
        'If you need legal advice, a personalized eligibility assessment, or representation before IRCC, please consult a duly authorized professional.',
      verifyLink: 'Check the official register of authorized representatives',
    },
    howItWorks: {
      title: 'Simple and transparent support.',
      subtitle:
        'Four clear steps, with no hidden fees and no unrealistic promises.',
      steps: [
        {
          num: '01',
          title: 'Initial conversation',
          desc: 'Tell us what type of administrative assistance you are looking for.',
        },
        {
          num: '02',
          title: 'Service scope',
          desc: 'We clarify the administrative tasks we can handle, the boundaries of our support, and any applicable fees before any commitment.',
        },
        {
          num: '03',
          title: 'Organization and preparation',
          desc: 'We help you organize your files and navigate the required public resources.',
        },
        {
          num: '04',
          title: 'Independent submission',
          desc: 'You personally verify your information, make your own decisions, and submit your application yourself.',
        },
      ],
      note: 'Administrative fees are clarified before any commitment. Government, testing, and translation fees are separate.',
    },
    whyChooseUs: {
      title: 'Why choose Immigrer Au Canada?',
      subtitle:
        'An international approach grounded in clarity, organization, and strict respect for regulatory boundaries.',
      items: [
        'Support in French and English',
        'Services available remotely',
        'Special focus on Francophone pathways',
        'Transparency on our services and limits',
        'Respect for your independence',
        'Methodical organization of your documents',
      ],
    },
    faqPreview: {
      title: 'Frequently asked questions',
      subtitle:
        'Straightforward answers about our role, our limits, and key public concepts.',
      viewAll: 'View all questions (17)',
    },
    contact: {
      title: 'Let’s talk about your project in Canada.',
      subtitle:
        'Contact us to describe the administrative assistance you need. No sensitive documents are requested on this form.',
      whatsappLabel: 'Direct WhatsApp',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      remoteNote: 'International remote assistance · French and English',
      formTitle: 'Prepare your contact inquiry',
      formHint:
        'This form prepares a message ready to send via WhatsApp or your email client. No data is stored on a third-party server.',
      fields: {
        firstName: 'First name',
        firstNamePlaceholder: 'Your first name',
        email: 'Email address',
        emailPlaceholder: 'you@example.com',
        whatsapp: 'WhatsApp number',
        whatsappPlaceholder: '+XX XXX XXX XXX',
        country: 'Country of residence',
        countryPlaceholder: 'E.g., France, Senegal, Morocco, Côte d’Ivoire, Canada…',
        subject: 'Subject of your inquiry',
        subjectPlaceholder: 'Select a subject',
        assistanceType: 'Type of administrative assistance sought',
        assistanceTypePlaceholder: 'E.g., PDF organization, checklist, locating public resources',
        message: 'Message',
        messagePlaceholder:
          'Briefly describe your administrative need (do not share passport numbers, banking details, or passwords).',
      },
      acknowledgements: {
        scope:
          'I understand that Immigrer Au Canada provides general information and administrative assistance services and does not provide personalized immigration advice or representation before IRCC.',
        privacy:
          'I agree to use these contact details solely to communicate about my administrative assistance inquiry and I have reviewed the privacy policy.',
      },
      sensitiveWarning:
        'Important: never share passport numbers, banking details, medical records, government ID numbers, or account passwords.',
      sendWhatsapp: 'Continue on WhatsApp',
      sendEmail: 'Prepare an email',
      handoffTitle: 'Message ready for direct sending',
      handoffBody:
        'Your browser did not send the form automatically: use one of the buttons below to send your message directly via WhatsApp or your email app.',
      validationError:
        'Please complete all required fields, enter a valid email address, and check both confirmation boxes.',
      copyMessage: 'Copy message',
      copied: 'Message copied',
      privacyLinkLabel: 'privacy policy',
    },
    about: {
      badge: 'About us',
      title: 'A transparent, organized, international approach.',
      subtitle:
        'Immigrer Au Canada supports individuals worldwide remotely who want to better understand Canadian public information and organize their documents independently.',
      imageAlt:
        'Bright organized desk with cream file folders, checklist sheet, laptop, and neatly arranged supplies.',
      missionTitle: 'Our mission',
      missionBody:
        'Preparing a Canada-related file requires time, care, and close reading of public instructions. Our mission is to help French- and English-speaking individuals gain clarity in organizing their administrative files while fully respecting their independence and Canadian rules.',
      audienceTitle: 'International reach',
      audienceBody:
        'Our services are not restricted to any nationality or country. We work remotely with people in Africa, Europe, Asia, Latin America, North America, and elsewhere, with particular editorial attention to Francophone pathways.',
      whatWeAreTitle: 'Who we are',
      whatWeAre: [
        'An independent general information and administrative assistance business',
        'Methodical support for classifying, naming, and formatting digital files',
        'A bilingual service (French and English) delivered remotely',
        'A guide to locating official public sources on Canada.ca',
      ],
      whatWeAreNotTitle: 'Who we are not',
      whatWeAreNot: [
        'Not lawyers, notaries, or regulated Canadian immigration consultants',
        'Not authorized representatives before IRCC',
        'Not a government agency or IRCC partner',
        'Not a recruitment or job-placement agency',
      ],
    },
    servicePage: {
      backToServices: 'Back to services',
      audienceTitle: 'Who is this pathway for?',
      conditionsTitle: 'General conditions published by IRCC',
      documentsTitle: 'Commonly requested documents',
      stepsTitle: 'Main steps',
      attentionTitle: 'Common points of attention',
      ourSupportTitle: 'Our administrative assistance',
      clientTitle: 'What you must do yourself',
      faqTitle: 'Frequently asked questions about this pathway',
      sourcesTitle: 'Official sources',
      sourcesNote:
        'Always check Canada.ca to verify current requirements, forms, fees, and processing times before taking any step.',
      whatsappTitle: 'Need help organizing your documents?',
      whatsappDesc:
        'Speak with our team to outline the administrative assistance you need. We do not provide personalized immigration advice or representation.',
      whatsappBtn: 'Chat on WhatsApp',
      contactBtn: 'Open contact form',
    },
    footer: {
      tagline:
        'General information and administrative assistance for organizing your Canada-related documents. Services delivered remotely in French and English.',
      servicesTitle: 'Pathways',
      companyTitle: 'Platform',
      legalTitle: 'Legal information',
      contactTitle: 'Contact',
      links: {
        mentions: 'Legal notice',
        privacy: 'Privacy policy',
        terms: 'Terms of use',
        disclaimer: 'Disclaimer',
        officialIrcc: 'Official Canada.ca site',
        ciccRegister: 'Authorized representatives register',
      },
      rights: '© 2026 Immigrer Au Canada. All rights reserved.',
    },
  },
};
