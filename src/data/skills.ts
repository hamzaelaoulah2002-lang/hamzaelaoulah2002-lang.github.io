import { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'installations-cfo-cfa',
    title: 'Installations Électriques BT & CFO / CFA',
    icon: 'Zap',
    description:
      'Étude, calcul réglementaire, mise en plan et coordination des protections pour bâtiments résidentiels, tertiaires et installations PV.',
    items: [
      {
        name: 'AutoCAD & AutoCAD Electrical',
        level: 'Pratiqué en projet & stage',
        evidence: 'Schémas unifilaires champ PV Zénata (.dwg / 3 folios), schéma Light Mall GREENTHERM, plans villa GETB Ingénierie.',
        filterKey: 'AutoCAD',
      },
      {
        name: 'Caneco BT',
        level: 'Pratiqué en projet & stage',
        evidence: 'Dimensionnement BT complet chez GETB Ingénierie (transfo 160 kVA, TGBT, 8 tableaux conformes, ΔU max 2,63 %, sélectivité).',
        filterKey: 'Caneco BT',
      },
      {
        name: 'DIALux evo',
        level: 'Pratiqué en projet & stage',
        evidence: "Modélisation 3D et étude photométrique complète d'une villa 4 niveaux chez GETB Ingénierie (318 lx, uniformité 0,63).",
        filterKey: 'DIALux',
      },
      {
        name: 'Normes NF C 15-100 & UTE C 15-712-1/2',
        level: 'Pratiqué en projet & stage',
        evidence: 'Dimensionnement des câbles DC/AC, fusibles gPV, parafoudres Type 2, différentiels Type A-Si/B-SI et facteurs Ku/Ks (UTE C 15-105).',
        filterKey: 'UTE C 15-712',
      },
    ],
  },
  {
    id: 'pv-enr',
    title: 'Énergies Renouvelables & Photovoltaïque',
    icon: 'Sun',
    description:
      'Ingénierie complète de systèmes photovoltaïques hybrides avec stockage, analyse d’ombrage 3D et faisabilité technico-économique.',
    items: [
      {
        name: 'PVsyst (V7 / V8)',
        level: 'Pratiqué en projet & stage',
        evidence: 'Simulation Light Mall Casablanca (37,76 kWc, PR 89,8 %) et Zénata Eco City (1 388,75 kWc, scène 3D d’ombrages).',
        filterKey: 'PVsyst',
      },
      {
        name: 'HOMER Pro',
        level: 'Pratiqué en projet & stage',
        evidence: 'Optimisation horaire 8 760 h et analyse CAPEX/NPC sur 25 ans du micro-réseau de 200 logements à Zénata.',
        filterKey: 'HOMER Pro',
      },
      {
        name: 'Stockage Batteries (LiFePO4 / Li-ion)',
        level: 'Pratiqué en projet & stage',
        evidence: 'Dimensionnement packs 32,8 kWh (Light Mall), 176 modules Dyness DL5.0C (Zénata) et 5,12 kWh autonomie 26,5 h (Smart Meter S5).',
        filterKey: 'Batteries',
      },
      {
        name: 'Audit & Efficacité Énergétique (ISO 50001)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Bilans de puissance bâtiment (UTE C 15-105 / NF C 15-100) et certification ISO 50001:2018 Awareness.',
      },
      {
        name: 'Conversion Éolienne (PMSG + MPPT)',
        level: 'Connaissances académiques',
        evidence: 'Travaux pratiques S5 de modélisation aérodynamique Cp(λ), génératrice PMSG et algorithme MPPT P&O sous Simulink.',
      },
    ],
  },
  {
    id: 'smart-grids-ht',
    title: 'Réseaux Intelligents (Smart Grids) & Réseaux HT',
    icon: 'Network',
    description:
      'Analyse de transit de puissance, stabilité de tension, gestion énergétique EMS, flexibilité V2G/G2V et comptage communicant.',
    items: [
      {
        name: 'PowerWorld Simulator',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Modélisation réseaux 2 à 7 bus, courbes de stabilité V(P), blackout, Load Flow comparé à MATLAB (43 p.).',
        filterKey: 'PowerWorld',
      },
      {
        name: 'Micro-réseaux, EMS & V2G / G2V',
        level: 'Pratiqué en projet & stage',
        evidence: 'Projet d’innovation S4 (115 p.) : algorithmes EMS, flexibilité véhicules électriques, marché P2P et registre Blockchain Python.',
        filterKey: 'V2G',
      },
      {
        name: 'Smart Meter & Délestage Sélectif (AMI)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Cahier des charges v9.4 (CEI 62053, IEEE 1547) et modèle Simscape Electrical 4 quadrants avec 3 niveaux de priorité.',
        filterKey: 'Smart Meter',
      },
      {
        name: 'Protection & Stabilité des Réseaux HT',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Projet de recherche S3 (50 p.) sur l’écroulement de tension, relais de sous-tension, FACTS et étude du black-out ibérique 2025.',
        filterKey: 'Réseaux HT',
      },
    ],
  },
  {
    id: 'electronique-puissance',
    title: 'Électronique de Puissance & Machines Électriques',
    icon: 'Cpu',
    description:
      'Dimensionnement de convertisseurs statiques, algorithmes MPPT, routage PCB, études thermiques et modélisation de machines tournantes.',
    items: [
      {
        name: 'MATLAB / Simulink & Simscape Electrical',
        level: 'Pratiqué en projet & stage',
        evidence: 'Boost 12V→48V + MPPT P&O, Smart Meter hybride, modèles Park dq (MAS/MSRB), Load Flow NR/GS, TNS, régulation PI + Certificat MathWorks.',
        filterKey: 'MATLAB',
      },
      {
        name: 'KiCad (Schématique & PCB) & Proteus ISIS',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Routage PCB puissance 2 couches (pistes 4 A, plan GND), exports STEP/STL et co-simulation Proteus Arduino PID / NE555.',
        filterKey: 'KiCad',
      },
      {
        name: 'Convertisseurs DC-DC / AC-DC & MPPT P&O',
        level: 'Pratiqué en projet & stage',
        evidence: 'Conception complète Boost 30 W CCM (IRLZ44N, Schottky, étude thermique) + redresseurs P3/PD3 et onduleurs MLI.',
        filterKey: 'MPPT',
      },
      {
        name: 'Modélisation & Commande Machines (MAS / MSAP / MSRB)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Identification expérimentale sur banc (MAS 1,5 kW), modèle de Park (dq), autopilotage et commande scalaire V/f.',
      },
    ],
  },
  {
    id: 'automatisation-supervision',
    title: 'Automatisation Industrielle & Supervision',
    icon: 'Sliders',
    description:
      'Modélisation GRAFCET hiérarchisée, programmation d’automates Siemens, simulation pneumatique et concepts Industrie 4.0.',
    items: [
      {
        name: 'Siemens SIMATIC STEP 7 (S7-300) & PLCSIM',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Machine remplisseuse-boucheuse (CPU 314C-2DP, LADDER, 9 GRAFCETs) et chaîne de conditionnement de yaourt (LAD & GRAPH).',
        filterKey: 'STEP 7',
      },
      {
        name: 'Siemens TIA Portal V18',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Configuration matérielle, mnémoniques, blocs FBD/Logigramme, bascules RS/SR, compteurs, temporisateurs et TP CPS S7-1200.',
      },
      {
        name: 'Festo FluidSIM & GRAFCET (IEC 61131-3)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Simulation électropneumatique complète de la partie opérative (vérins, distributeurs, capteurs) couplée à l’API.',
        filterKey: 'FluidSIM',
      },
      {
        name: 'Bus de terrain & Supervision SCADA / CPS',
        level: 'Connaissances académiques',
        evidence: 'Modules S5 Réseaux de terrain (CANopen, Profinet) et Supervision Industrie 4.0 (architecture SCADA, systèmes cyber-physiques).',
      },
    ],
  },
  {
    id: 'iot-embarque-robotique',
    title: 'IoT, Systèmes Embarqués & Robotique',
    icon: 'Microchip',
    description:
      'Prototypage microcontrôleur, serveurs web embarqués, électronique numérique VHDL et programmation robotique.',
    items: [
      {
        name: 'ESP32 & Arduino (C/C++)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Station météo connectée ESP32 (AsyncWebServer, SSE, DHT22, BH1750, DS3231 NTP, SD) et régulation PID 31 kHz Boost sur Arduino Uno.',
        filterKey: 'ESP32',
      },
      {
        name: 'VHDL & Assembleur AVR (ATmega328P)',
        level: 'Connaissances académiques',
        evidence: 'Circuits combinatoires structurels / testbenches (EDA Playground) et programmation bas niveau Microchip Studio.',
      },
      {
        name: 'ABB RobotStudio (RAPID) & ROS 2 Jazzy',
        level: 'Connaissances académiques',
        evidence: 'Cellules virtuelles ABB (trajectoires RAPID) et architectures distribuées ROS 2.',
      },
    ],
  },
  {
    id: 'conception-data',
    title: 'Conception CAO, Programmation & Analyse',
    icon: 'Code2',
    description:
      'Modélisation 3D mécanique, développement Python, bilans de puissance Excel et documentation scientifique LaTeX.',
    items: [
      {
        name: 'Python (Simulation EMS, Data & Algorithmes)',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Simulateur modulaire EMS / V2G / P2P / Blockchain (Zénata) et travaux pratiques de Machine Learning (scikit-learn, notebooks S4).',
        filterKey: 'Python',
      },
      {
        name: 'Microsoft Excel (Bilans & Modélisation)',
        level: 'Pratiqué en projet & stage',
        evidence: 'Bilan énergétique de 200 logements (200 feuilles), courbes V(P) PowerWorld, tableaux de mesures PV S5.',
        filterKey: 'Excel',
      },
      {
        name: 'Autodesk Fusion 360 & Blender 3D',
        level: 'Utilisé en projets académiques & TP',
        evidence: 'Boîtier ventilé imprimable 3D du convertisseur Boost (Fusion 360) et maquette 3D du parc PV 1,39 MWc (Blender).',
        filterKey: 'Fusion 360',
      },
      {
        name: 'LaTeX & Documentation Technique',
        level: 'Pratiqué en projet & stage',
        evidence: 'Rédaction de notes de calcul, dossiers d’études CFO/CFA et rapports scientifiques structurés.',
      },
    ],
  },
];
