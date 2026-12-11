import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '../types/portfolio';

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'pfe-2027',
    degree: 'Objectif — Stage de Fin d’Études (PFE)',
    field: 'Génie Électrique, Installations BT/HTA, Énergies Renouvelables ou Automatisation',
    institution: 'Bureau d’études, Industriel ou Acteur Énergétique',
    location: 'Maroc / International',
    period: 'À partir de Février 2027 · 4 à 6 mois',
    status: 'Objectif',
    highlights: [
      'Disponibilité complète pour un stage ingénieur PFE de 4 à 6 mois dès février 2027.',
      'Domaines ciblés : études CFO/CFA & BT/HTA, ingénierie photovoltaïque & micro-réseaux, électronique de puissance, automatisme et efficacité énergétique.',
    ],
  },
  {
    id: 'enset-geer',
    degree: "Cycle Ingénieur d'État (Bac+5)",
    field: 'Génie Électrique et Énergies Renouvelables (GEER)',
    institution: 'ENSET Mohammedia',
    university: 'Université Hassan II de Casablanca',
    location: 'Mohammedia, Maroc',
    period: '2024 – Présent (Semestres S1 à S5)',
    status: 'En cours',
    highlights: [
      'Installations électriques MT/BT, protection des réseaux HT, calcul de flux de puissance (PowerWorld) et qualité d’énergie.',
      'Chaînes de conversion solaire PV et éolienne, micro-réseaux intelligents (PVsyst, HOMER Pro, V2G/G2V, Smart Meter) et audit énergétique.',
      'Électronique de puissance (alimentations à découpage, MPPT, onduleurs), modélisation et commande des machines électriques (Park dq).',
      'Automatisation industrielle (GRAFCET, Siemens S7-300 STEP 7, TIA Portal V18, FluidSIM), systèmes embarqués (ESP32, VHDL, AVR) et robotique (ABB RobotStudio, ROS 2).',
    ],
  },
  {
    id: 'est-dut',
    degree: 'Diplôme Universitaire de Technologie (DUT — Bac+2)',
    field: 'Énergies Renouvelables',
    institution: 'École Supérieure de Technologie (EST) d’Essaouira',
    university: 'Université Cadi Ayyad',
    location: 'Essaouira, Maroc',
    period: '2022 – 2024',
    status: 'Obtenu',
    highlights: [
      'Formation technologique appliquée en énergie solaire photovoltaïque et thermique, électrotechnique et efficacité énergétique.',
      'Stages pratiques en électricité industrielle et équipements photovoltaïques (SEPIIA SARL — 2023 et 2024).',
      'Admission sur concours au Cycle Ingénieur d’État GEER de l’ENSET Mohammedia.',
    ],
  },
  {
    id: 'bac-ste',
    degree: 'Baccalauréat Sciences et Technologies Électriques (STE)',
    field: 'Génie Électrique',
    institution: 'Lycée Technique Mohammed V',
    location: 'Essaouira, Maroc',
    period: '2021 – 2022',
    status: 'Obtenu',
    highlights: [
      'Fondamentaux en électrotechnique, schémas électriques industriels, électronique analogique/numérique et automatisme de base.',
    ],
  },
];

export const PROFESSIONAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'getb-ingenierie',
    company: 'GETB Ingénierie',
    role: 'Projet de Fin d’Année (PFA) — Étude & Dimensionnement Électrique CFO/CFA',
    type: 'Projet de Fin d’Année (Bureau d’Études)',
    period: '16/06/2026 – 16/08/2026',
    location: 'Casablanca, Maroc',
    summary:
      "Étude d'exécution complète Courants Forts (CFO) et Courants Faibles (CFA) d'une villa résidentielle sur 4 niveaux (100,25 kW installés, transformateur 160 kVA, 8 tableaux divisionnaires) au sein du bureau d'études GETB Ingénierie.",
    missions: [
      'Modélisation 3D complète des 4 niveaux (SS2, SS1, RDC, Étage) et étude photométrique sous DIALux evo (ex. 318 lx / uniformité 0,63).',
      'Conception sur AutoCAD des plans d’implantation Éclairage, Prises de courant (PC), Alimentation et schéma synoptique général.',
      'Établissement du bilan de puissance général (125,31 kW avec réserve 25 %, transfo 160 kVA) et équilibrage triphasé (écart max 1,31 %).',
      'Dimensionnement et vérification complète des câbles, chutes de tension (ΔU max 2,63 %), protections et sélectivité sous Caneco BT (8/8 départs conformes).',
    ],
    tools: ['DIALux evo', 'AutoCAD', 'Caneco BT', 'CFO / CFA', 'NF C 15-100'],
    sourceNote:
      'Stage PFA soutenu le 25/11/2026 (encadrement M. Ibrahim AUMOUDDI & Prof. Mohamed Sadik) — galerie complète DIALux 3D, AutoCAD et Caneco BT consultable dans le dossier projet.',
    relatedProjectSlug: 'pfa-getb-villa-cfo-cfa',
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/getb-cfo-cfa-electrical-design',
  },
  {
    id: 'greentherm',
    company: 'GREENTHERM',
    role: 'Stagiaire Ingénieur — Conception & Dimensionnement Photovoltaïque Hybride',
    type: "Stage d'Initiation Ingénieur",
    period: '28/07/2025 – 25/08/2025',
    location: 'Casablanca, Maroc',
    summary:
      "Conception, dimensionnement complet et simulation PVsyst d'une installation photovoltaïque hybride de 37,76 kWc avec stockage lithium-ion (32,8 kWh) pour le centre commercial Light Mall à Dar Bouazza, Casablanca.",
    missions: [
      'Analyse des besoins énergétiques du centre commercial Light Mall (152 kWh/jour) et définition de la stratégie d’autoconsommation hybride.',
      'Dimensionnement complet du générateur PV (64 panneaux Jinko Solar 590 Wc, 37,76 kWc), de 2 onduleurs hybrides Deye 20 kW et de 8 batteries lithium-ion (32,8 kWh).',
      'Simulation de productibilité et analyse des pertes sous PVsyst : 71,7 MWh/an produits avec un Performance Ratio (PR) de 89,8 %.',
      'Conception du schéma électrique unifilaire et des coffrets de protections DC/AC sous AutoCAD Electrical et suivi d’installation sur site.',
      'Évaluation technico-économique : investissement 387 920 MAD, économies estimées 88 535 MAD/an, ROI de 4,4 ans et 38,8 t CO₂ évitées/an.',
    ],
    tools: ['PVsyst', 'AutoCAD Electrical', 'Dimensionnement PV', 'Batteries Li-ion', 'Analyse financière'],
    sourceNote:
      'Stage réalisé sur le chantier réel Light Mall Dar Bouazza — galerie terrain, supervision Deye, PVsyst et schéma AutoCAD Electrical consultables dans la fiche projet.',
    relatedProjectSlug: 'pv-hybride-light-mall',
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/pv-hybrid-storage-engineering',
  },
  {
    id: 'sepiia-sfe',
    company: 'SEPIIA SARL',
    role: 'Stagiaire — Électricité Industrielle & Installations Photovoltaïques',
    type: "Stage de Fin d'Études (DUT) & Stage d'Initiation",
    period: '18/06/2023 – 31/07/2023 · puis Avr. – Mai 2024',
    location: 'Ouled Teima, Maroc',
    summary:
      'Immersion terrain en électricité industrielle, câblage d’armoires électriques de puissance, raccordement de transformateurs et interventions sur équipements photovoltaïques et stations de pompage.',
    missions: [
      "Stage d'initiation (18/06/2023 – 31/07/2023) : découverte de l'environnement industriel, participation à l'installation, la maintenance, le câblage et la lecture de schémas électriques, visites techniques de stations de pompage.",
      "Stage de fin d'études DUT (Avr. – Mai 2024) : câblage et maintenance d'armoires électriques industrielles de puissance.",
      'Raccordement de transformateurs et d’armoires électriques sur site.',
      'Analyse des circuits de câblage et interventions sur des équipements photovoltaïques.',
    ],
    tools: ['Armoires électriques', 'Transformateurs', 'Schémas électriques', 'Maintenance industrielle', 'Pompage PV'],
    sourceNote:
      'Missions recoupées avec le CV source LaTeX (cv.tex) archivé sur le disque de formation.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso-50001',
    title: 'ISO 50001:2018 — Energy Management System Awareness',
    issuer: 'Certification Management de l’Énergie (ISO 50001)',
    date: '12 Janvier 2026',
    details: 'Sensibilisation aux systèmes de management de l’énergie (SMÉ) et à l’amélioration continue de la performance énergétique (valide jusqu’au 12/01/2027).',
    credentialId: 'i6jtchypuq',
    previewImage: '/images/certs/iso50001.jpg',
    pdfPath: '/docs/cert-iso50001.pdf',
  },
  {
    id: 'matlab-onramp',
    title: 'MATLAB Onramp — 100% Completion',
    issuer: 'MathWorks Training Services',
    date: '16 Novembre 2025',
    details: 'Certification officielle MathWorks validant les fondamentaux de calcul scientifique, scripts, visualisation et analyse de données sous MATLAB.',
    previewImage: '/images/certs/matlab-onramp.jpg',
    pdfPath: '/docs/cert-matlab-onramp.pdf',
  },
  {
    id: 'cisco-networking',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '18 Novembre 2025',
    details: 'Fondamentaux des réseaux de communication, adressage IP, protocoles et architectures réseau utiles à la supervision et aux Smart Grids.',
    previewImage: '/images/certs/cisco-networking.jpg',
    pdfPath: '/docs/cert-cisco-networking.pdf',
  },
  {
    id: 'efset-b2',
    title: 'EF SET English Certificate — B2 Upper Intermediate',
    issuer: 'EF Standard English Test (EF SET)',
    date: '15 Janvier 2026',
    details: 'Score global 58/100 (CEFR B2) — Reading C2 Proficient (78), Writing B2 (59), Listening B2 (58).',
    verifyUrl: 'https://cert.efset.org/2VQh4w',
    previewImage: '/images/certs/efset-b2.jpg',
    pdfPath: '/docs/cert-efset-b2.pdf',
  },
];

export const INTEREST_DOMAINS = [
  {
    title: 'Installations BT & Études CFO/CFA',
    description:
      'Bilans de puissance (Ku/Ks), calculs de câbles et chutes de tension, sélectivité des protections (NF C 15-100), schémas unifilaires AutoCAD et photométrie DIALux evo.',
  },
  {
    title: 'Photovoltaïque & Stockage Hybride',
    description:
      'Dimensionnement de centrales PV raccordées réseau ou hybrides avec batteries LiFePO4/Li-ion, simulation 3D PVsyst, optimisation 8 760 h HOMER Pro et conformité UTE C 15-712.',
  },
  {
    title: 'Smart Grids, V2G & Réseaux HT',
    description:
      'Micro-réseaux communautaires avec véhicules électriques V2G/G2V, comptage bidirectionnel Smart Meter, délestage sélectif, flux de puissance PowerWorld et stabilité de tension.',
  },
  {
    title: 'Électronique de Puissance & Automatisme',
    description:
      'Conception de convertisseurs DC-DC (Boost, MPPT P&O, PCB KiCad, thermique), modélisation de machines électriques (Park dq) et programmation d’API Siemens STEP 7 / TIA Portal.',
  },
];
