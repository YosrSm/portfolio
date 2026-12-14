/**
 * ============================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE ONLY
 * ============================================================================
 *  Every piece of text, link and image on the site comes from this file.
 *  Text is bilingual: { en: '...', fr: '...' }. Edit both when you change something.
 *  (Labels of buttons/menus are in src/app/i18n/ui.i18n.ts.)
 *
 *  >>> GitHub repositories for each project: search for "githubUrl" below.
 *      Paste the full repository URL, e.g. 'https://github.com/YosrSm/smart-beehive-iot'.
 *      While a githubUrl is empty (''), the GitHub button on that project page
 *      opens Yosr's GitHub profile instead, so the live site never shows a 404.
 *
 *  >>> Project images (PCB layouts, 3D views, schematics, photos):
 *      put files in public/images/projects/<folder>/ and list them in `images`.
 *      They are shown only on the project's detail page (/projects/<id>).
 *
 *  Content source: Yosr SMAOUI's CV. Nothing here goes beyond what the CV states.
 *  Fields marked TODO need real information.
 * ============================================================================
 */

export type Lang = 'en' | 'fr';

/** A piece of text in both languages. */
export interface Txt {
  en: string;
  fr: string;
}

export interface SocialLinks {
  email: string;
  ieeeEmail: string;
  phone: string;
  /** Set to true to show the phone number publicly on the site. */
  showPhone: boolean;
  linkedin: string;
  github: string;
  cv: string;
}

export interface Profile {
  name: string;
  title: Txt;
  tagline: Txt;
  location: string;
  photo: string;
  availability: Txt;
  aboutHeadline: Txt;
  summary: Txt[];
  quickFacts: { label: Txt; value: Txt }[];
  links: SocialLinks;
}

export interface SkillGroup {
  title: Txt;
  icon: 'chip' | 'code' | 'radio' | 'globe';
  items: Txt[];
}

export interface Experience {
  role: Txt;
  organization: string;
  type: Txt;
  period: Txt;
  highlights: Txt[];
  /** id of the matching project, so the timeline can link to its detail page */
  projectId?: string;
}

export interface ProjectImage {
  src: string;
  caption: Txt;
}

export interface Project {
  /** Used in the URL: /projects/<id> */
  id: string;
  icon: 'board' | 'brain' | 'rfid';
  title: Txt;
  subtitle: Txt;
  context: Txt;
  organization: string;
  period: Txt;
  /** Short text on the home-page card */
  summary: Txt;
  /** Full text on the detail page */
  overview: Txt;
  /** "What was done" list on the detail page */
  contributions: Txt[];
  tags: string[];
  /** Paste the repository URL here. Empty string = falls back to the GitHub profile. */
  githubUrl: string;
  /** Shown only on the detail page, as a thumbnail strip at the top. */
  images: ProjectImage[];
}

export interface Education {
  degree: Txt;
  school: Txt;
  location: string;
  period: string;
}

export interface Leadership {
  year: string;
  roles: Txt[];
}

// ---------------------------------------------------------------------------
// PROFILE
// ---------------------------------------------------------------------------
export const PROFILE: Profile = {
  name: 'Yosr Smaoui',
  title: {
    en: 'Electronic Communication Systems Engineer',
    fr: 'Ingénieure en Électronique des Systèmes de Communication',
  },
  tagline: {
    en: 'Embedded systems · PCB design · IoT & Edge AI hardware',
    fr: 'Systèmes embarqués · Conception PCB · IoT & Edge AI',
  },
  location: 'Sfax, Tunisia',
  photo: 'images/profile/yosr-smaoui.webp',
  availability: { en: 'Open to opportunities', fr: 'Ouverte aux opportunités' },
  aboutHeadline: {
    en: 'Hardware engineer who takes a board from power budget to working prototype',
    fr: 'Ingénieure hardware, du bilan de puissance jusqu’au prototype fonctionnel',
  },
  summary: [
    {
      en: 'Graduate engineer from ENET’Com (National School of Electronics and Telecommunications of Sfax) with strong expertise in embedded systems, PCB design and intelligent electronic solutions.',
      fr: 'Ingénieure diplômée de l’ENET’Com (École Nationale d’Électronique et des Télécommunications de Sfax), avec une solide expertise en systèmes embarqués, conception de PCB et solutions électroniques intelligentes.',
    },
    {
      en: 'Practical experience built through academic projects and internships focused on hardware design, real-time monitoring and system integration: embedded hardware, electronic prototyping, schematic/PCB development and a solid foundation in hardware–software co-design.',
      fr: 'Une expérience pratique acquise à travers des projets académiques et des stages axés sur la conception hardware, la supervision en temps réel et l’intégration système : hardware embarqué, prototypage électronique, développement de schémas et de PCB, et de solides bases en co-conception matériel–logiciel.',
    },
    {
      en: 'Student leadership in IEEE strengthened communication, teamwork, stress management and leadership. Proactive and constantly looking for opportunities to make a meaningful impact.',
      fr: 'L’engagement associatif au sein de l’IEEE a renforcé la communication, le travail en équipe, la gestion du stress et le leadership. Proactive, toujours à la recherche de nouvelles opportunités pour avoir un impact concret.',
    },
  ],
  quickFacts: [
    {
      label: { en: 'Based in', fr: 'Localisation' },
      value: { en: 'Sfax, Tunisia', fr: 'Sfax, Tunisie' },
    },
    {
      label: { en: 'Degree', fr: 'Diplôme' },
      value: {
        en: 'Engineering, Electronics of Communication Systems (ENET’Com, 2026)',
        fr: 'Ingénieur en Électronique des Systèmes de Communication (ENET’Com, 2026)',
      },
    },
    {
      label: { en: 'Focus', fr: 'Domaines' },
      value: {
        en: 'Embedded hardware, KiCad PCB design, IoT',
        fr: 'Hardware embarqué, conception PCB sous KiCad, IoT',
      },
    },
    {
      label: { en: 'Languages', fr: 'Langues' },
      value: {
        en: 'Arabic (native) · French (fluent) · English (advanced)',
        fr: 'Arabe (maternelle) · Français (courant) · Anglais (avancé)',
      },
    },
  ],
  links: {
    email: 'smaouiyosr80@gmail.com',
    ieeeEmail: 'smaouiyosr@ieee.org',
    phone: '+216 92 592 040',
    showPhone: false,
    linkedin: 'https://www.linkedin.com/in/yosr-smaoui-863591295/',
    github: 'https://github.com/YosrSm',
    cv: 'Yosr-Smaoui-CV.pdf',
  },
};

// ---------------------------------------------------------------------------
// SKILLS
// ---------------------------------------------------------------------------
const same = (s: string): Txt => ({ en: s, fr: s });

export const SKILLS: SkillGroup[] = [
  {
    title: { en: 'Embedded Platforms', fr: 'Plateformes embarquées' },
    icon: 'chip',
    items: ['STM32', 'ESP32', 'Raspberry Pi', 'Arduino', 'FPGA'].map(same),
  },
  {
    title: { en: 'Hardware Design & Tools', fr: 'Conception hardware & outils' },
    icon: 'radio',
    items: [
      { en: 'KiCad (schematic & PCB)', fr: 'KiCad (schéma & PCB)' },
      { en: 'Power budget & power tree design', fr: 'Bilan de puissance & arbre d’alimentation' },
      { en: 'FreeCAD (3D enclosures)', fr: 'FreeCAD (boîtiers 3D)' },
      same('LabVIEW'),
      { en: 'RFID systems', fr: 'Systèmes RFID' },
    ],
  },
  {
    title: { en: 'Programming & Software', fr: 'Programmation & logiciel' },
    icon: 'code',
    items: ['C / C++', 'Python', 'VHDL', 'VHDL-AMS', 'ROS2', 'Firebase', 'CNN / Edge AI'].map(same),
  },
  {
    title: { en: 'Languages', fr: 'Langues' },
    icon: 'globe',
    items: [
      { en: 'Arabic — Native', fr: 'Arabe — Maternelle' },
      { en: 'French — Fluent', fr: 'Français — Courant' },
      { en: 'English — Advanced', fr: 'Anglais — Avancé' },
    ],
  },
];

// ---------------------------------------------------------------------------
// EXPERIENCE (timeline, newest first)
// ---------------------------------------------------------------------------
const PFE: Txt = { en: 'End-of-Studies Project', fr: 'Projet de Fin d’Études' };
const INTERNSHIP: Txt = { en: 'Internship', fr: 'Stage' };
const ACADEMIC: Txt = { en: 'Academic Project', fr: 'Projet académique' };

export const EXPERIENCE: Experience[] = [
  {
    role: { en: 'End-of-Studies Project (PFE)', fr: 'Projet de Fin d’Études (PFE)' },
    organization: 'LAB619 (Six-Nineteen Lab)',
    type: PFE,
    period: { en: 'Feb 2026 – May 2026', fr: 'Févr. 2026 – Mai 2026' },
    highlights: [
      {
        en: 'IoT device for monitoring and controlling a smart beehive with a venom harvesting system and Edge AI.',
        fr: 'Dispositif IoT de supervision et de contrôle d’une ruche intelligente avec système de récolte de venin et Edge AI.',
      },
      {
        en: 'Full system power budget analysis and multi-source power tree design.',
        fr: 'Analyse complète du bilan de puissance et conception d’un arbre d’alimentation multi-sources.',
      },
      {
        en: 'Two custom PCBs designed from scratch in KiCad: the End Device and the Gateway.',
        fr: 'Deux PCB conçus de A à Z sous KiCad : le End Device et la Gateway.',
      },
      {
        en: 'Edge AI model trained to classify bee colony health from acoustic signals.',
        fr: 'Entraînement d’un modèle Edge AI pour classifier la santé de la colonie à partir de signaux acoustiques.',
      },
    ],
    projectId: 'smart-beehive',
  },
  {
    role: {
      en: 'Intern — Industry Server Room Monitoring',
      fr: 'Stagiaire — Supervision de salles serveurs industrielles',
    },
    organization: 'LAB619 (Six-Nineteen Lab)',
    type: INTERNSHIP,
    period: { en: 'Summer 2025', fr: 'Été 2025' },
    highlights: [
      {
        en: 'Designed a KiCad PCB for remote monitoring of industrial server rooms.',
        fr: 'Conception d’un PCB sous KiCad pour la supervision à distance de salles serveurs industrielles.',
      },
      {
        en: 'Humidity and temperature measurement, room-access detection and camera-based surveillance.',
        fr: 'Mesure de l’humidité et de la température, détection d’accès et surveillance par caméra.',
      },
    ],
    projectId: 'server-room',
  },
  {
    role: {
      en: 'End-of-Year Project — Driver Drowsiness Detection',
      fr: 'Projet de Fin d’Année — Détection de somnolence du conducteur',
    },
    organization: 'ENET’Com',
    type: ACADEMIC,
    period: { en: 'Feb 2025 – Mar 2025', fr: 'Févr. 2025 – Mars 2025' },
    highlights: [
      {
        en: 'Real-time driver drowsiness detection using a CNN that analyses eye status from a live webcam.',
        fr: 'Détection en temps réel de la somnolence du conducteur par un CNN analysant l’état des yeux via une webcam.',
      },
      {
        en: 'Model optimised and deployed on a Raspberry Pi.',
        fr: 'Modèle optimisé et déployé sur Raspberry Pi.',
      },
    ],
    projectId: 'drowsiness',
  },
  {
    role: { en: 'Intern — Controlled Tablet Case', fr: 'Stagiaire — Boîtier de tablette contrôlé' },
    organization: 'Hyo-Tec',
    type: INTERNSHIP,
    period: { en: 'Summer 2024', fr: 'Été 2024' },
    highlights: [
      {
        en: 'FreeCAD 3D design of a protective tablet cage adaptable to various sizes.',
        fr: 'Conception 3D sous FreeCAD d’une cage de protection adaptable à différentes tailles de tablettes.',
      },
      {
        en: 'RFID access control for authorised users with usage tracking.',
        fr: 'Contrôle d’accès RFID pour les utilisateurs autorisés avec suivi d’utilisation.',
      },
      {
        en: 'Firebase storage of data and access logs with real-time sync to a mobile application.',
        fr: 'Stockage des données et des journaux d’accès sur Firebase, synchronisés en temps réel avec une application mobile.',
      },
    ],
    projectId: 'tablet-case',
  },
];

// ---------------------------------------------------------------------------
// PROJECTS  (order here = order on the site)
// ---------------------------------------------------------------------------
export const PROJECTS: Project[] = [
  {
    id: 'smart-beehive',
    icon: 'board',
    title: {
      en: 'Smart Beehive IoT System with Edge AI',
      fr: 'Système IoT de ruche intelligente avec Edge AI',
    },
    subtitle: {
      en: 'Monitoring & control of a smart beehive with a venom harvesting system',
      fr: 'Supervision et contrôle d’une ruche intelligente avec système de récolte de venin',
    },
    context: PFE,
    organization: 'LAB619 (Six-Nineteen Lab)',
    period: { en: 'Feb – May 2026', fr: 'Févr. – Mai 2026' },
    summary: {
      en: 'Power architecture, two custom KiCad boards (End Device + Gateway) and an on-device AI model for colony health.',
      fr: 'Architecture d’alimentation, deux cartes KiCad sur mesure (End Device + Gateway) et un modèle d’IA embarqué pour la santé de la colonie.',
    },
    overview: {
      en: 'An IoT system that monitors and controls a smart beehive equipped with a venom harvesting system. The work covered the full hardware chain: power analysis, power architecture, two custom boards and an on-device AI model.',
      fr: 'Un système IoT qui supervise et contrôle une ruche intelligente équipée d’un système de récolte de venin. Le travail a couvert toute la chaîne hardware : analyse de puissance, architecture d’alimentation, deux cartes sur mesure et un modèle d’IA embarqué.',
    },
    contributions: [
      {
        en: 'Full system power budget analysis and multi-source power tree design',
        fr: 'Analyse complète du bilan de puissance et conception d’un arbre d’alimentation multi-sources',
      },
      {
        en: 'End Device PCB designed from scratch in KiCad',
        fr: 'PCB du End Device conçu de A à Z sous KiCad',
      },
      {
        en: 'Gateway PCB designed from scratch in KiCad',
        fr: 'PCB de la Gateway conçu de A à Z sous KiCad',
      },
      {
        en: 'Edge AI model trained to classify bee colony health from acoustic signals',
        fr: 'Modèle Edge AI entraîné pour classifier la santé de la colonie à partir de signaux acoustiques',
      },
    ],
    tags: ['KiCad', 'PCB Design', 'Power Tree', 'IoT', 'Edge AI', 'Embedded Hardware'],
    githubUrl: '', // TODO: e.g. 'https://github.com/YosrSm/smart-beehive-iot'
    images: [
      {
        src: 'images/projects/beehive/end-device-assembled.webp',
        caption: { en: 'End Device — assembled board', fr: 'End Device — carte assemblée' },
      },
      {
        src: 'images/projects/beehive/end-device-3d-top.webp',
        caption: { en: 'End Device PCB — 3D view, top side', fr: 'PCB End Device — vue 3D, face supérieure' },
      },
      {
        src: 'images/projects/beehive/end-device-3d-bottom.webp',
        caption: { en: 'End Device PCB — 3D view, bottom side', fr: 'PCB End Device — vue 3D, face inférieure' },
      },
      {
        src: 'images/projects/beehive/gateway-3d-top.webp',
        caption: { en: 'Gateway PCB — 3D view, top side', fr: 'PCB Gateway — vue 3D, face supérieure' },
      },
      {
        src: 'images/projects/beehive/gateway-3d-bottom.webp',
        caption: { en: 'Gateway PCB — 3D view, bottom side', fr: 'PCB Gateway — vue 3D, face inférieure' },
      },
      {
        src: 'images/projects/beehive/gateway-layout-top.webp',
        caption: { en: 'Gateway PCB — copper layout (KiCad)', fr: 'PCB Gateway — routage cuivre (KiCad)' },
      },
    ],
  },
  {
    id: 'server-room',
    icon: 'board',
    title: { en: 'Server Room Monitoring Board', fr: 'Carte de supervision de salle serveurs' },
    subtitle: {
      en: 'Remote environmental and access monitoring for industrial server rooms',
      fr: 'Supervision à distance de l’environnement et des accès de salles serveurs industrielles',
    },
    context: INTERNSHIP,
    organization: 'LAB619 (Six-Nineteen Lab)',
    period: { en: 'Summer 2025', fr: 'Été 2025' },
    summary: {
      en: 'KiCad board measuring humidity and temperature, detecting room access and integrating a surveillance camera.',
      fr: 'Carte KiCad mesurant l’humidité et la température, détectant les accès et intégrant une caméra de surveillance.',
    },
    overview: {
      en: 'A custom PCB for remote monitoring of industrial server rooms: it measures humidity and temperature, detects room access and integrates a camera system for surveillance.',
      fr: 'Un PCB sur mesure pour la supervision à distance de salles serveurs industrielles : il mesure l’humidité et la température, détecte les accès à la salle et intègre un système de caméra pour la surveillance.',
    },
    contributions: [
      { en: 'PCB designed in KiCad', fr: 'PCB conçu sous KiCad' },
      { en: 'Humidity and temperature measurement', fr: 'Mesure de l’humidité et de la température' },
      { en: 'Room-access detection', fr: 'Détection d’accès à la salle' },
      { en: 'Camera system integration for surveillance', fr: 'Intégration d’un système de caméra de surveillance' },
    ],
    tags: ['KiCad', 'PCB Design', 'Sensors', 'Remote Monitoring'],
    githubUrl: '', // TODO: e.g. 'https://github.com/YosrSm/server-room-monitoring'
    images: [
      {
        src: 'images/projects/server-room/server-room-pcb-3d.webp',
        caption: { en: 'Monitoring PCB — 3D view (KiCad)', fr: 'PCB de supervision — vue 3D (KiCad)' },
      },
    ],
  },
  {
    id: 'drowsiness',
    icon: 'brain',
    title: { en: 'Driver Drowsiness Detection', fr: 'Détection de somnolence du conducteur' },
    subtitle: {
      en: 'Real-time deep learning on embedded Linux',
      fr: 'Deep learning temps réel sur Linux embarqué',
    },
    context: ACADEMIC,
    organization: 'ENET’Com',
    period: { en: 'Feb – Mar 2025', fr: 'Févr. – Mars 2025' },
    summary: {
      en: 'CNN that classifies eye status from a live webcam, optimised and deployed on a Raspberry Pi.',
      fr: 'CNN qui classifie l’état des yeux depuis une webcam, optimisé et déployé sur Raspberry Pi.',
    },
    overview: {
      en: 'A real-time driver drowsiness detection system that uses a convolutional neural network to analyse eye status from a live webcam feed, optimised and deployed on a Raspberry Pi.',
      fr: 'Un système de détection de somnolence du conducteur en temps réel, utilisant un réseau de neurones convolutif pour analyser l’état des yeux à partir d’une webcam, optimisé et déployé sur Raspberry Pi.',
    },
    contributions: [
      {
        en: 'CNN model developed to classify eye status in real time',
        fr: 'Développement d’un modèle CNN classifiant l’état des yeux en temps réel',
      },
      { en: 'Live webcam input', fr: 'Acquisition vidéo en direct par webcam' },
      { en: 'Model optimised and deployed on a Raspberry Pi', fr: 'Modèle optimisé et déployé sur Raspberry Pi' },
    ],
    tags: ['Python', 'Deep Learning', 'CNN', 'Raspberry Pi', 'Computer Vision'],
    githubUrl: '', // TODO: e.g. 'https://github.com/YosrSm/driver-drowsiness-detection'
    images: [], // TODO: add a block diagram or demo screenshot
  },
  {
    id: 'tablet-case',
    icon: 'rfid',
    title: { en: 'RFID-Controlled Tablet Case', fr: 'Boîtier de tablette contrôlé par RFID' },
    subtitle: {
      en: 'Secure tablet cage with access control and cloud logging',
      fr: 'Cage de tablette sécurisée avec contrôle d’accès et journalisation cloud',
    },
    context: INTERNSHIP,
    organization: 'Hyo-Tec',
    period: { en: 'Summer 2024', fr: 'Été 2024' },
    summary: {
      en: 'FreeCAD cage adaptable to tablet sizes, RFID access control and Firebase logs synced to a mobile app.',
      fr: 'Cage FreeCAD adaptable aux tailles de tablettes, contrôle d’accès RFID et journaux Firebase synchronisés avec une application mobile.',
    },
    overview: {
      en: 'A protective tablet cage adaptable to various tablet sizes, with RFID access control so only authorised users can use it, and usage logs synchronised in real time with a mobile application.',
      fr: 'Une cage de protection adaptable à différentes tailles de tablettes, avec contrôle d’accès RFID réservé aux utilisateurs autorisés, et des journaux d’utilisation synchronisés en temps réel avec une application mobile.',
    },
    contributions: [
      {
        en: '3D design of the cage in FreeCAD, adaptable to various sizes',
        fr: 'Conception 3D de la cage sous FreeCAD, adaptable à différentes tailles',
      },
      { en: 'RFID access control with usage tracking', fr: 'Contrôle d’accès RFID avec suivi d’utilisation' },
      { en: 'Firebase storage of data and access logs', fr: 'Stockage des données et des journaux d’accès sur Firebase' },
      {
        en: 'Real-time synchronisation with a mobile application',
        fr: 'Synchronisation en temps réel avec une application mobile',
      },
    ],
    tags: ['FreeCAD', 'RFID', 'Firebase', 'Embedded Systems'],
    githubUrl: '', // TODO: e.g. 'https://github.com/YosrSm/rfid-tablet-case'
    images: [], // TODO: add the FreeCAD render or a photo of the prototype
  },
];

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------
export const EDUCATION: Education[] = [
  {
    degree: {
      en: 'Engineering Degree — Electronics of Communication Systems',
      fr: 'Diplôme d’ingénieur — Électronique des Systèmes de Communication',
    },
    school: {
      en: 'National School of Electronics and Telecommunications of Sfax (ENET’Com)',
      fr: 'École Nationale d’Électronique et des Télécommunications de Sfax (ENET’Com)',
    },
    location: 'Sfax, Tunisia',
    period: '2023 – 2026',
  },
  {
    degree: {
      en: 'Preparatory Cycle — Physics and Chemistry',
      fr: 'Cycle préparatoire — Physique-Chimie',
    },
    school: { en: 'Faculty of Sciences of Sfax', fr: 'Faculté des Sciences de Sfax' },
    location: 'Sfax, Tunisia',
    period: '2021 – 2023',
  },
  {
    degree: { en: 'Baccalaureate in Science', fr: 'Baccalauréat en Sciences' },
    school: { en: '15 November 1955 High School', fr: 'Lycée 15 Novembre 1955' },
    location: 'Sfax, Tunisia',
    period: '2020 – 2021',
  },
];

// ---------------------------------------------------------------------------
// LEADERSHIP & VOLUNTEERING
// ---------------------------------------------------------------------------
export const LEADERSHIP: Leadership[] = [
  {
    year: '2025',
    roles: [
      {
        en: 'IEEE Tunisian RAS SYP 2.0 — Secretary & Funding Manager',
        fr: 'IEEE Tunisian RAS SYP 2.0 — Secrétaire & Responsable financement',
      },
    ],
  },
  {
    year: '2024',
    roles: [
      { en: 'IEEE ENET’Com Student Branch — Secretary', fr: 'Branche étudiante IEEE ENET’Com — Secrétaire' },
      {
        en: 'Manager — TSYP 12, PES TGM 5.0, WICAS 2.0, IEEE Day, IEEEXtreme 18.0',
        fr: 'Responsable — TSYP 12, PES TGM 5.0, WICAS 2.0, IEEE Day, IEEEXtreme 18.0',
      },
    ],
  },
];
