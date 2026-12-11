import { Project } from '../types/portfolio';

/**
 * Sélection sélective et vérifiée des 8 réalisations majeures et stages
 * professionnels de Hamza EL-AOULA (ENSET Mohammedia — GEER).
 * Les petits TP académiques et les rapports PDF techniques lourds ont été
 * volontairement retirés afin de privilégier un rendu visuel clair, rapide et
 * orienté recruteur.
 */
export const PROJECTS: Project[] = [
  // =========================================================================
  // 1. STAGE PFA — GETB INGÉNIERIE (VILLA CFO/CFA)
  // =========================================================================
  {
    id: 'p01',
    slug: 'pfa-getb-villa-cfo-cfa',
    title: "Étude & Dimensionnement Électrique CFO/CFA d'une Villa Résidentielle — GETB Ingénierie",
    shortTitle: 'PFA Villa CFO/CFA — DIALux 3D, AutoCAD & Caneco BT',
    priority: 'P1',
    priorityRank: 1,
    category: 'Professionnel',
    semester: 'Stage Pro',
    year: '2026 (16/06 – 16/08)',
    courseOrContext: "Stage Projet de Fin d'Année (PFA) — Bureau d'Études GETB Ingénierie (Casablanca)",
    supervision: 'M. Ibrahim AUMOUDDI (GETB Ingénierie) & Prof. Mohamed Sadik (ENSET Mohammedia)',
    team: 'Individuel (EL-AOULA Hamza) · Soutenu le 25/11/2026',
    domain: 'Installations BT & CFO / CFA',
    domains: ['Installations BT & CFO / CFA', 'Audit & Efficacité Énergétique'],
    summary:
      "Étude d'exécution complète Courants Forts (CFO) et Courants Faibles (CFA) d'une villa résidentielle sur 4 niveaux (SS2, SS1, RDC, Étage) : modélisation photométrique 3D sous DIALux evo, plans d'implantation AutoCAD (Éclairage, Prises de courant et Alimentation), bilan de puissance triphasé (100,25 kW → transfo 160 kVA) et vérification de conformité des 8 tableaux sous Caneco BT.",
    problemStatement:
      "Concevoir et dimensionner de bout en bout l'installation électrique basse tension d'une villa haut standing de 4 niveaux en respectant strictement la norme NF C 15-100, les niveaux d'éclairement NF EN 12464-1, l'équilibrage triphasé et la sélectivité totale des protections.",
    objectives: [
      "Réaliser la modélisation 3D complète de tous les niveaux sous DIALux evo et vérifier les consignes d'éclairement et d'uniformité.",
      "Produire les plans d'implantation AutoCAD (Éclairage, Prises de courant PC, Alimentation) et le schéma synoptique général.",
      "Établir le bilan de puissance général avec réserve de 25 % et équilibrer les 3 phases L1/L2/L3.",
      "Dimensionner le transformateur HTA/BT, les câbles U-1000 R2V, les chutes de tension et la sélectivité sous Caneco BT.",
    ],
    architecture: [
      'Alimentation HTA/BT : Transformateur 160 kVA (20 kV / 400 V, Dyn11, régime TT, taux de charge 92,14 %) alimentant un TGBT avec disjoncteur général débrochable In = 250 A.',
      'Distribution divisionnaire : 8 tableaux divisionnaires alimentés en étoile depuis le TGBT (TE.SS1, TE.SS2, TE.RDC, TE.ETAGE, TE.CUISINE, TE.GUERITE, TE.LOG.GARDIEN, etc.).',
      'Plans CFO/CFA par niveau : implantation complète luminaires, commandes d’éclairage, circuits prises de courant étanches/standards et liaisons d’alimentation.',
    ],
    methodology: [
      'Analyse des plans architecturaux DWG (4 niveaux : SS2, SS1, RDC, Étage) et définition du cahier des charges BET.',
      'Calcul manuel par la méthode des flux puis modélisation 3D et simulation photométrique complète sous DIALux evo.',
      "Dessin sur AutoCAD des plans d'implantation Éclairage, Prises de courant (PC) et Schéma synoptique d'alimentation.",
      'Bilan de puissance et équilibrage triphasé par tableau divisionnaire sous Excel.',
      'Modélisation complète du réseau BT (source 160 kVA, TGBT, 8 départs, protections, sélectivité et chutes de tension) sous Caneco BT.',
    ],
    calculations: [
      'Puissance installée totale : 100,249 kW sans réserve → 125,311 kW avec réserve réglementaire de 25 %.',
      'Puissance apparente requise : S = 125,311 / 0,85 = 147,4 kVA → Transformateur HTA/BT normalisé retenu : 160 kVA (charge 92,14 %).',
      'Équilibrage triphasé : L1 = 32,8 % · L2 = 34,8 % · L3 = 32,4 % (écart maximal limité à 3,03 A soit 1,31 %).',
      'Photométrie DIALux evo : Pièce 1 (SS1) = 318 lx (consigne ≥ 300 lx, uniformité 0,63 ≥ 0,50) ; Salle de jeux (SS2) = 265 lx (≥ 200 lx).',
      'Vérification Caneco BT (Ib ≤ In ≤ Iz) : 8/8 liaisons conformes, 8/8 sections et calibres identiques au calcul manuel, ΔU max = 2,63 % (TE.SS2).',
    ],
    tools: [
      'DIALux evo',
      'AutoCAD',
      'Caneco BT',
      'NF C 15-100',
      'CFO / CFA',
      'Excel',
    ],
    results: [
      'Modélisation 3D DIALux evo complète des 4 niveaux avec validation photométrique pièce par pièce.',
      "Jeu complet de plans AutoCAD d'implantation Éclairage, Prises de courant et Schéma synoptique d'alimentation.",
      'Concordance parfaite (8/8 sections de câbles et 8/8 calibres de disjoncteurs) entre calculs analytiques et Caneco BT.',
      'Validation de la sélectivité ampèremétrique/chronométrique et soutenance PFA validée le 25/11/2026 devant jury ENSET.',
    ],
    challenges: [
      "Assurer un équilibrage triphasé rigoureux (< 2 %) sur 8 tableaux divisionnaires hétérogènes répartis sur 4 niveaux.",
      "Maîtriser les chutes de tension sur les liaisons longues (jusqu'à 44,67 m vers TE.GUERITE) et la sélectivité amont/aval.",
    ],
    solutions: [
      'Répartition itérative des circuits monophasés entre L1, L2 et L3 aboutissant à un déséquilibre global de seulement 1,31 %.',
      'Vérification croisée par courbes de déclenchement et tables de sélectivité sous Caneco BT sur les 8 départs du TGBT.',
    ],
    metrics: [
      { label: 'Puissance / Transfo', value: '125,3 kW · 160 kVA' },
      { label: 'Tableaux Conformes', value: '8 / 8 (Caneco BT)' },
      { label: 'Équilibrage 3~', value: '1,31 % écart max' },
      { label: 'Chute ΔU Max', value: '2,63 % (conforme)' },
    ],
    coverImage: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-villa.jpg',
    gallery: [
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-villa.jpg',
        caption: 'DIALux evo 3D — Rendu architectural nocturne et ambiance lumineuse globale de la villa',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-vue-globale.jpg',
        caption: 'DIALux evo 3D — Vue aérienne d’ensemble de la modélisation photométrique des façades et abords',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-rdc-photometrie.jpg',
        caption: 'DIALux evo 3D — Simulation photométrique du Rez-de-Chaussée et carte fausses couleurs d’éclairement',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-ss1-interieur.jpg',
        caption: 'DIALux evo 3D — Vue intérieure 3D du Sous-sol 1 (318 lx moyens, uniformité 0,63)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/dialux-3d-etage.jpg',
        caption: 'DIALux evo 3D — Modélisation 3D du niveau Étage et contrôle des consignes pièce par pièce',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/autocad-eclairage-ss1.jpg',
        caption: 'AutoCAD — Plan d’implantation Éclairage & filerie de commande (Sous-sol 1)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/autocad-eclairage-rdc.jpg',
        caption: 'AutoCAD — Plan d’implantation Éclairage complet (Rez-de-Chaussée)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/autocad-prises-ss1.jpg',
        caption: 'AutoCAD — Plan d’implantation Prises de courant PC 16A+T (Sous-sol 1)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/autocad-prises-rdc.jpg',
        caption: 'AutoCAD — Plan d’implantation Prises de courant & circuits spécialisés (Rez-de-Chaussée)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/autocad-synoptique-alimentation.jpg',
        caption: 'AutoCAD — Schéma synoptique général d’alimentation (Transfo 160 kVA → TGBT → 8 tableaux)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/caneco-bt-source-160kva.jpg',
        caption: 'Caneco BT — Paramétrage de la source HTA/BT 160 kVA (Dyn11, régime TT, NF C 15-100)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/caneco-bt-unifilaire-tgbt.jpg',
        caption: 'Caneco BT — Schéma unifilaire du TGBT et des 8 départs divisionnaires conformes',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/caneco-bt-unifilaire-ss1.jpg',
        caption: 'Caneco BT — Schéma unifilaire détaillé du tableau divisionnaire TE.SS1 (éclairages & PC)',
      },
      {
        src: '/images/projects/pfa-getb-villa-cfo-cfa/caneco-bt-selectivite.jpg',
        caption: 'Caneco BT — Courbes de déclenchement et validation de la sélectivité totale amont/aval',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      "Expérience terrain authentique en bureau d'études marocain (GETB Ingénierie) maîtrisant toute la chaîne métier CFO/CFA : DIALux evo 3D, AutoCAD EXE et Caneco BT.",
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/getb-cfo-cfa-electrical-design',
  },

  // =========================================================================
  // 2. MICRO-RÉSEAU INTELLIGENT — ZÉNATA ECO CITY
  // =========================================================================
  {
    id: 'p02',
    slug: 'microgrid-zenata',
    title: "Micro-Réseau Intelligent Communautaire — Zénata Eco City (PV, Stockage, V2G/G2V & Blockchain)",
    shortTitle: 'Micro-Réseau Intelligent 200 Logements (Zénata)',
    priority: 'P1',
    priorityRank: 2,
    category: 'Académique',
    semester: 'S4',
    year: '2025–2026',
    courseOrContext: "Projet d'Innovation & Intégration — ENSET Mohammedia (GEER-2)",
    supervision: 'Encadrement pédagogique ENSET Mohammedia',
    team: 'EL-AOULA Hamza & équipe projet (plans unifilaires AutoCAD signés EL-AOULA Hamza)',
    domain: 'Smart Grids & Micro-réseaux',
    domains: ['Smart Grids & Micro-réseaux', 'Photovoltaïque & Stockage', 'Installations BT & CFO / CFA'],
    summary:
      "Conception complète d'un micro-réseau solaire communautaire de 1 388,75 kWc pour 200 logements à Zénata Eco City (Aïn Harrouda) intégrant stockage batterie, véhicules électriques bidirectionnels V2G/G2V, optimisation technico-économique HOMER Pro, plans unifilaires AutoCAD et plateforme Python EMS / P2P / Blockchain.",
    problemStatement:
      "Comment concevoir un micro-réseau urbain résidentiel fiable, normatif et économiquement rentable capable de couvrir les besoins de 200 logements marocains tout en absorbant la charge des véhicules électriques et en limitant les pics d'appel sur le réseau public ?",
    objectives: [
      'Modéliser la demande réelle de 200 logements distincts avec profils horaires détaillés.',
      'Dimensionner la centrale photovoltaïque (1 388,75 kWc) sous PVsyst V8.1 avec scène 3D d’ombrages et conformité UTE C 15-712.',
      'Optimiser le mix PV + stockage + réseau sur 8 760 h avec HOMER Pro (analyse CAPEX/OPEX/NPC sur 25 ans).',
      'Concevoir les schémas électriques unifilaires complets sous AutoCAD (.dwg) et la maquette 3D du parc PV sous Blender.',
      'Développer en Python un gestionnaire énergétique (EMS) couplant flexibilité V2G/G2V, marché P2P et registre Blockchain.',
    ],
    architecture: [
      'Générateur PV au sol : 2 525 modules (550 Wc), 1 388,75 kWc, productible 2 360 MWh/an (1 700 kWh/kWc/an, PR = 83,35 %).',
      'Conversion & Protection : 10 onduleurs 100 kW + 176 modules batteries Dyness DL5.0C, protections DC/AC normalisées (fusibles gPV, parafoudres Type 2, DDR Type A-Si/B-SI).',
      'Couche Smart Grid : simulateur Python modulaire (EMS centralisé, algorithme V2G/G2V pour flotte VE, tarification P2P et traçabilité Blockchain).',
    ],
    methodology: [
      'Recueil de données climatiques (Aïn Harrouda / Mohammedia) et modélisation multi-logements sous Excel.',
      'Simulation de productibilité et d’ombrages 3D sur PVsyst V8.1 ; optimisation horaire multi-scénarios sur HOMER Pro.',
      'Élaboration des schémas unifilaires d’exécution (champ PV, onduleurs, TGBT, distribution 200 logements) sous AutoCAD.',
      'Implémentation et validation de la logique EMS + V2G + P2P Blockchain en Python et modélisation visuelle 3D sous Blender.',
    ],
    calculations: [
      'Puissance crête PV : 1 388,75 kWc → Productible annuel simulé PVsyst : 2 360 MWh/an (PR = 83,35 %).',
      'Analyse financière HOMER Pro : CAPEX initial 6,18 M DH, NPC sur 25 ans = 10,8 M DH, ROI ≈ 8 ans.',
      'Performance EMS + V2G : réduction de facture de −67,42 % et taux d’autosuffisance communautaire (SSR) de 57,89 %.',
      'Intégration du stockage distribué (176 modules Dyness DL5.0C) et des bornes bidirectionnelles V2G/G2V.',
    ],
    tools: [
      'PVsyst',
      'HOMER Pro',
      'AutoCAD',
      'MATLAB / Simulink',
      'Python',
      'Blender 3D',
      'Excel',
      'UTE C 15-712',
      'NF C 15-100',
      'V2G / G2V',
    ],
    results: [
      'Dossier complet d’ingénierie couvrant PVsyst, HOMER Pro, schémas unifilaires AutoCAD, maquette Blender 3D et code EMS Python.',
      'Économie énergétique globale validée à 67,42 % sur la facture communautaire avec SSR = 57,89 %.',
      'Validation complète de la faisabilité économique (ROI ~8 ans sur horizon 25 ans).',
    ],
    challenges: [
      'Décalage temporel entre le pic de production solaire diurne et la pointe résidentielle du soir accentuée par la recharge des VE.',
      'Coordination normative des protections DC/AC à grande échelle (1,39 MWc) et modélisation fine de 200 profils distincts.',
    ],
    solutions: [
      'Couplage stockage stationnaire Dyness + pilotage bidirectionnel V2G/G2V écrêtant les pointes du soir.',
      'Découpage modulaire des folios unifilaires AutoCAD par blocs onduleurs/logements conforme UTE C 15-712 et NF C 15-100.',
    ],
    metrics: [
      { label: 'Puissance PV', value: '1 388,75 kWc' },
      { label: 'Productible', value: '2 360 MWh/an' },
      { label: 'Économie Facture', value: '−67,42 %' },
      { label: 'Autosuffisance', value: '57,89 % SSR' },
    ],
    coverImage: '/images/projects/microgrid-zenata/cover-blender-3d.jpg',
    gallery: [
      {
        src: '/images/projects/microgrid-zenata/cover-blender-3d.jpg',
        caption: 'Maquette 3D du parc photovoltaïque au sol 1,39 MWc modélisée sous Blender',
      },
      {
        src: '/images/projects/microgrid-zenata/site-zenata.jpg',
        caption: 'Implantation géographique du quartier résidentiel et parcelle solaire à Zénata Eco City',
      },
      {
        src: '/images/projects/microgrid-zenata/synoptique-microgrid.jpg',
        caption: 'Architecture globale du micro-réseau communautaire (PV, stockage, 200 logements, V2G)',
      },
      {
        src: '/images/projects/microgrid-zenata/v2g-integration.jpg',
        caption: 'Schéma d’intégration bidirectionnelle V2G / G2V sur le bus AC 400 V',
      },
      {
        src: '/images/projects/microgrid-zenata/pvsyst-3d-shading.jpg',
        caption: 'Scène 3D d’analyse des ombrages proches sous PVsyst V8.1',
      },
      {
        src: '/images/projects/microgrid-zenata/homer-pro-overview.jpg',
        caption: 'Modélisation du micro-réseau et profil de ressources sous HOMER Pro',
      },
      {
        src: '/images/projects/microgrid-zenata/homer-economique.jpg',
        caption: 'Flux de trésorerie et bilan économique sur 25 ans (HOMER Pro — CAPEX 6,18 M DH)',
      },
      {
        src: '/images/projects/microgrid-zenata/autocad-unifilaire-onduleur.jpg',
        caption: 'Folio AutoCAD — Schéma unifilaire champ PV & onduleur (signé EL-AOULA Hamza)',
      },
      {
        src: '/images/projects/microgrid-zenata/autocad-unifilaire-logements.jpg',
        caption: 'Folio AutoCAD — Distribution BT vers les logements résidentiels',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      "Projet vitrine démontrant une maîtrise transversale rare : bureau d'études PV/BT, PVsyst, HOMER Pro, AutoCAD unifilaire, EMS Python et Smart Grids.",
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/zenata-smart-microgrid-200-homes',
  },

  // =========================================================================
  // 3. STAGE GREENTHERM — CENTRALE PV HYBRIDE LIGHT MALL
  // =========================================================================
  {
    id: 'p03',
    slug: 'pv-hybride-light-mall',
    title: "Dimensionnement & Conception d'une Installation PV Hybride — Light Mall Casablanca",
    shortTitle: 'Stage GREENTHERM — PV Hybride 37,76 kWc (Light Mall)',
    priority: 'P1',
    priorityRank: 3,
    category: 'Professionnel',
    semester: 'Stage Pro',
    year: '2025 (28/07 – 25/08)',
    courseOrContext: "Stage d'Initiation Ingénieur — Société GREENTHERM (Casablanca)",
    supervision: 'Encadrement entreprise GREENTHERM — Suivi terrain Light Mall Dar Bouazza',
    team: 'Individuel (EL-AOULA Hamza)',
    domain: 'Photovoltaïque & Stockage',
    domains: ['Photovoltaïque & Stockage', 'Installations BT & CFO / CFA'],
    summary:
      "Dimensionnement technique, simulation PVsyst, schémas électriques AutoCAD Electrical, suivi d'installation sur chantier et étude de rentabilité d'une centrale photovoltaïque hybride de 37,76 kWc avec stockage lithium-ion (32,8 kWh) pour le centre commercial Light Mall à Dar Bouazza, Casablanca.",
    problemStatement:
      "Réduire significativement la facture électrique d'un centre commercial consommant 152 kWh/jour à Casablanca tout en sécurisant l'alimentation des équipements critiques grâce à une architecture hybride couplée au stockage lithium-ion.",
    objectives: [
      'Dimensionner le champ PV, les onduleurs hybrides triphasés et le parc de batteries lithium-ion.',
      'Simuler la productibilité annuelle et les pertes système sous PVsyst (irradiation Casablanca).',
      'Concevoir les schémas électriques unifilaires DC/AC et coffrets de protection sous AutoCAD Electrical.',
      'Suivre la pose mécanique et le câblage sur site (toiture Light Mall) et chiffrer le retour sur investissement.',
    ],
    architecture: [
      'Générateur PV : 64 panneaux monocristallins Jinko Solar 590 Wc (puissance crête totale : 37,76 kWc).',
      'Onduleurs : 2 onduleurs hybrides triphasés Deye 20 kW fonctionnant en parallèle.',
      'Stockage : 8 modules batteries lithium-ion totalisant 32,8 kWh de capacité utile.',
      'Protections DC/AC : coffrets de coupure, fusibles gPV, parafoudres DC/AC et disjoncteurs différentiels conformes UTE C 15-712.',
    ],
    methodology: [
      'Relevé de la consommation énergétique (152 kWh/j) et contrainte de surface disponible en toiture.',
      'Dimensionnement des chaînes PV (tension Voc/Vmpp vs fenêtre MPPT Deye 20 kW) et des sections de câbles.',
      'Simulation annuelle complète sous PVsyst : 71,7 MWh/an produits avec Performance Ratio (PR) de 89,8 %.',
      'Élaboration du schéma unifilaire sous AutoCAD Electrical, contrôle terrain du montage et analyse financière CAPEX/ROI/CO₂.',
    ],
    calculations: [
      'Champ PV : 64 × 590 Wc = 37,76 kWc ; Productible PVsyst = 71,7 MWh/an ; Performance Ratio = 89,8 %.',
      'Stockage : 8 batteries Li-ion = 32,8 kWh couplées à 2 onduleurs hybrides Deye 20 kW.',
      'Bilan financier : Investissement total = 387 920 MAD ; Économies estimées = 88 535 MAD/an → ROI = 4,4 ans.',
      'Impact environnemental : 38,8 tonnes de CO₂ évitées chaque année.',
    ],
    tools: [
      'PVsyst',
      'AutoCAD Electrical',
      'Batteries Li-ion',
      'UTE C 15-712',
      'Analyse financière',
    ],
    results: [
      'Installation dimensionnée, simulée (71,7 MWh/an, PR 89,8 %) et suivie sur le chantier réel de Light Mall.',
      'Rentabilité démontrée : retour sur investissement en 4,4 ans et 38,8 t CO₂ évitées/an.',
      'Validation des flux temps réel sur l’interface de supervision des onduleurs Deye après mise en service.',
    ],
    challenges: [
      'Intégration mécanique sur toiture commerciale avec contraintes d’exposition au vent et d’ombrage côtier (Dar Bouazza).',
      'Synchronisation de 2 onduleurs hybrides 20 kW et coordination des coffrets de protection DC/AC.',
    ],
    solutions: [
      'Structures aluminium lestées/ancrées avec espacement optimisé vérifié sous PVsyst.',
      'Séparation stricte des boîtiers de protection DC/AC avec schémas unifilaires AutoCAD Electrical.',
    ],
    metrics: [
      { label: 'Puissance PV', value: '37,76 kWc (64×590 W)' },
      { label: 'Productible / PR', value: '71,7 MWh/an · 89,8 %' },
      { label: 'Stockage Li-ion', value: '32,8 kWh (2×20 kW)' },
      { label: 'ROI / CO₂', value: '4,4 ans · −38,8 t/an' },
    ],
    coverImage: '/images/projects/pv-hybride-light-mall/fig_3.jpg',
    gallery: [
      {
        src: '/images/projects/pv-hybride-light-mall/fig_3.jpg',
        caption: 'Chantier Light Mall Dar Bouazza — Champ photovoltaïque 37,76 kWc (64 × Jinko 590 Wc)',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/fig_2.jpg',
        caption: 'Pose de la structure porteuse en aluminium sur la toiture du centre commercial',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/fig_4.jpg',
        caption: 'Coffrets de protections DC/AC installés et câblés sur site (parafoudres, sectionneurs, DDR)',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/fig_6.jpg',
        caption: 'Écran de supervision temps réel de l’onduleur hybride Deye (PV, batterie SOC 73 %, réseau, charge)',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/pvsyst-results.jpg',
        caption: 'Synthèse PVsyst — Production mensuelle normalisée (71,7 MWh/an, PR = 89,8 %)',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/autocad-schema.jpg',
        caption: 'Schéma électrique unifilaire DC/AC conçu sous AutoCAD Electrical',
      },
      {
        src: '/images/projects/pv-hybride-light-mall/fig_1.jpg',
        caption: 'Détail mécanique des accessoires de fixation et rails de montage PV',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      'Expérience industrielle concrète en entreprise marocaine avec double validation simulation PVsyst / chantier réel et étude financière chiffrée.',
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/pv-hybrid-storage-engineering',
  },

  // =========================================================================
  // 4. CONVERTISSEUR DC-DC BOOST 12V→48V & MPPT P&O
  // =========================================================================
  {
    id: 'p04',
    slug: 'convertisseur-boost-12v-48v',
    title: 'Convertisseur DC-DC Boost 12 V → 48 V (30 W) — Simulation, MPPT, PCB KiCad & Boîtier 3D',
    shortTitle: 'Convertisseur DC-DC Boost 12V→48V (KiCad & MPPT)',
    priority: 'P1',
    priorityRank: 4,
    category: 'Académique',
    semester: 'S3',
    year: '2025–2026',
    courseOrContext: 'Projet de Synthèse Électronique de Puissance — ENSET Mohammedia (GEER-2)',
    supervision: 'Encadré par Prof. B. EL HADI',
    team: 'EL-AOULA Hamza & binôme projet',
    domain: 'Électronique de Puissance',
    domains: ['Électronique de Puissance', 'Photovoltaïque & Stockage', 'Systèmes Embarqués & IoT'],
    summary:
      "Conception intégrale d'un convertisseur DC-DC élévateur (Boost) 12 V → 48 V (30 W) dédié aux applications solaires : dimensionnement analytique en mode CCM, simulations MATLAB/Simulink avec MPPT P&O, comparaison commande NE555 vs régulation PID numérique 31 kHz sur Arduino Uno (Proteus), bilan thermique IRLZ44N, routage PCB 2 couches KiCad et boîtier ventilé 3D Fusion 360.",
    problemStatement:
      "Concevoir un convertisseur élévateur 12 V → 48 V à haut rendement, régulé avec précision malgré les variations d'ensoleillement et de charge, puis le décliner jusqu'au circuit imprimé fabricable et à son boîtier mécanique.",
    objectives: [
      'Dimensionner l’inductance, le condensateur de sortie, le MOSFET et la diode Schottky en mode continu (CCM).',
      'Comparer deux architectures de commande : analogique (NE555) et numérique (PID + MPPT P&O sur Arduino Uno à 31 kHz).',
      'Réaliser le bilan des pertes par conduction/commutation et dimensionner le dissipateur thermique.',
      'Concevoir le schéma et le routage PCB 2 couches sous KiCad et le boîtier ventilé imprimable 3D sous Fusion 360.',
    ],
    architecture: [
      'Étage de puissance : topologie Boost CCM (12 V → 48 V, 30 W, rapport cyclique nominal D = 0,75, f = 31 kHz).',
      'Composants actifs : MOSFET IRLZ44N (logic-level) + diode Schottky rapide limitant les pertes de recouvrement.',
      'Commande & Régulation : boucle PID numérique Arduino Uno (PWM 31 kHz, retour tension pont diviseur) + algorithme MPPT Perturb & Observe.',
      'Intégration physique : PCB 2 couches KiCad (pistes de puissance dimensionnées pour 4 A, plan de masse continu) + boîtier ventilé Fusion 360.',
    ],
    methodology: [
      'Calcul analytique des ondulations ΔIL et ΔVout en régime CCM et choix des composants réels sur datasheets.',
      'Modélisation et validation des régimes transitoires et du suivi MPPT P&O sous MATLAB/Simulink.',
      'Co-simulation électronique complète sous Proteus ISIS (comparaison NE555 boucle ouverte vs Arduino PID).',
      'Calcul thermique des jonctions (MOSFET/diode), routage PCB sous KiCad et conception mécanique 3D sous Fusion 360.',
    ],
    calculations: [
      'Rapport cyclique théorique : D = 1 − Vin/Vout = 1 − 12/48 = 0,75 ; Courant de sortie nominal : Iout = 30/48 = 0,625 A ; Courant moyen d’entrée : Iin ≈ 2,5 A.',
      'Fréquence de découpage PWM : 31 kHz sur Timer Arduino Uno (réduction taille inductance et filtrage).',
      'Dimensionnement thermique du MOSFET IRLZ44N (pertes conduction Rds(on)·Irms² + pertes commutation).',
      'Largeur de pistes PCB puissance sous KiCad calculée pour 4 A avec marge thermique (IPC-2221).',
    ],
    tools: [
      'MATLAB / Simulink',
      'MPPT P&O',
      'Proteus ISIS',
      'Arduino (C++)',
      'KiCad',
      'Autodesk Fusion 360',
      'Modélisation Thermique',
    ],
    results: [
      'Stabilisation précise à 48 V en boucle fermée PID face aux variations de charge (vs dérive en boucle ouverte NE555).',
      'Poursuite du point de puissance maximale (MPPT P&O) validée sous Simulink face aux échelons d’irradiation.',
      'Routage PCB 2 couches complet prêt à fabriquer (Gerber/STEP) et boîtier ventilé 3D conçu sous Fusion 360.',
    ],
    challenges: [
      'Pics de courant au démarrage (inrush) et instabilité potentielle due au zéro à partie réelle positive (RHPZ) du Boost.',
      'Minimisation des boucles de commutation rapides (di/dt élevé) lors du routage PCB sous KiCad.',
    ],
    solutions: [
      'Réglage prudent des gains PID et démarrage progressif (soft-start) de la consigne PWM.',
      'Placement compact condensateur d’entrée / MOSFET / diode / condensateur de sortie sur un plan de masse dédié.',
    ],
    metrics: [
      { label: 'Conversion', value: '12 V → 48 V · 30 W' },
      { label: 'Commande', value: 'PID 31 kHz + MPPT P&O' },
      { label: 'Intégration', value: 'PCB KiCad 2 couches' },
      { label: 'Mécanique', value: 'Boîtier 3D Fusion 360' },
    ],
    coverImage: '/images/projects/convertisseur-boost-12v-48v/pcb-kicad.jpg',
    gallery: [
      {
        src: '/images/projects/convertisseur-boost-12v-48v/pcb-kicad.jpg',
        caption: 'Rendu 3D du circuit imprimé (PCB 2 couches) du convertisseur Boost routé sous KiCad',
      },
      {
        src: '/images/projects/convertisseur-boost-12v-48v/fig_1.jpg',
        caption: 'Topologie de puissance et schéma électrique de simulation du Boost 12 V → 48 V',
      },
      {
        src: '/images/projects/convertisseur-boost-12v-48v/fig_4.jpg',
        caption: 'Modèle Simulink de la chaîne photovoltaïque avec algorithme MPPT Perturb & Observe',
      },
      {
        src: '/images/projects/convertisseur-boost-12v-48v/fig_2.jpg',
        caption: 'Réponse dynamique de la tension de sortie régulée à 48 V',
      },
      {
        src: '/images/projects/convertisseur-boost-12v-48v/fig_3.jpg',
        caption: 'Analyse du régime transitoire et rejet de perturbation de charge',
      },
      {
        src: '/images/projects/convertisseur-boost-12v-48v/fig_5.jpg',
        caption: 'Validation de la boucle de régulation PID face aux variations de consigne',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      "Démontre la capacité à mener un produit électrotechnique complet de l'équation différentielle jusqu'au PCB KiCad, au code PID et au boîtier 3D.",
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/dc-dc-boost-converter-12v-48v',
  },

  // =========================================================================
  // 5. SMART METER PHOTOVOLTAÏQUE BIDIRECTIONNEL
  // =========================================================================
  {
    id: 'p05',
    slug: 'smart-meter-bidirectionnel',
    title: 'Smart Meter Photovoltaïque Bidirectionnel avec Délestage Sélectif (Simscape Electrical)',
    shortTitle: 'Smart Meter Bidirectionnel & Délestage Sélectif',
    priority: 'P1',
    priorityRank: 5,
    category: 'Académique',
    semester: 'S5',
    year: '2026',
    courseOrContext: 'Systèmes Électriques Hybrides et Cogénération — ENSET Mohammedia (GEER-3)',
    supervision: 'Encadrement pédagogique S5 ENSET Mohammedia',
    team: 'EL-AOULA Hamza & binôme projet',
    domain: 'Smart Grids & Micro-réseaux',
    domains: ['Smart Grids & Micro-réseaux', 'Photovoltaïque & Stockage'],
    summary:
      "Conception et modélisation sous MATLAB/Simscape Electrical (Smart_Meter_Maison.slx) d'un compteur intelligent bidirectionnel 4 quadrants pour un logement résidentiel marocain équipé de 3 kWc PV et 5,12 kWh de batteries LiFePO4, intégrant un automate de délestage sélectif sur 3 niveaux de priorité (< 100 ms).",
    problemStatement:
      "Dans un habitat résidentiel équipé d'un générateur PV hybride raccordé au réseau (souscription 4,5 kW), comment assurer à la fois un comptage précis 4 quadrants (import/export), la conformité réseau (IEEE 1547 / CEI 62053) et la continuité d'alimentation des charges vitales lors d'une surcharge ou d'une coupure secteur ?",
    objectives: [
      'Spécifier l’architecture métrologique et normative d’un Smart Meter bidirectionnel 4 quadrants (CEI 62053, IEEE 1547, THD < 5 %).',
      'Dimensionner le micro-réseau domestique (3 kWc PV + batterie LiFePO4 48 V / 100 Ah) pour assurer l’autonomie des charges vitales.',
      'Concevoir l’automate hiérarchisé de délestage sélectif à 3 niveaux (Vital P1, Confort P2, Délestable P3) sous Simscape Electrical.',
    ],
    architecture: [
      'Générateur PV 3 kWc + hacheur MPPT Boost vers bus DC 48 V ; batterie LiFePO4 48 V / 100 Ah (5,12 kWh) avec hacheur bidirectionnel.',
      'Onduleur hybride DC/AC 230 V / 50 Hz et Smart Meter de tête mesurant Vrms, Irms, P, Q, S, cos φ, fréquence et THD.',
      '3 contacteurs pilotés (K1 : Vital 355 W / 3,28 kWh/j ; K2 : Confort 3 700 W / 8,68 kWh/j ; K3 : Délestable 5 050 W / 9,60 kWh/j).',
    ],
    methodology: [
      'Modélisation réaliste de la courbe de charge d’un logement marocain (21,56 kWh/j) et de l’ensoleillement (HSP = 5,20 h/j).',
      'Spécification complète du compteur communicant AMI (capteurs courant/tension, ADC Sigma-Delta 24 bits, relais 100 A, port optique/Modbus).',
      'Implémentation complète du modèle Simulink/Simscape Electrical (Smart_Meter_Maison.slx) et validation de l’automate de délestage.',
    ],
    calculations: [
      'Énergie journalière produite par le champ PV 3 kWc (HSP = 5,20 h/j, PR = 0,80) : 12,48 kWh/j (pic 1 733 W).',
      'Capacité batterie LiFePO4 : 48 V × 100 Ah = 5,12 kWh (4,35 kWh utiles à DoD 85 %) → autonomie de 26,5 h sur charges vitales P1.',
      'Seuil contractuel réseau : 4,5 kW ; Délestage niveau 1 (ouverture K3) en < 100 ms ; Niveau 2 (ouverture K2) après temporisation 5 s.',
    ],
    tools: [
      'MATLAB / Simulink',
      'Simscape Electrical',
      'Smart Meter',
      'Batteries LiFePO4',
      'CEI 62053',
      'IEEE 1547',
      'Qualité d’énergie (THD)',
    ],
    results: [
      'Spécification système complète (cahier des charges v9.4) couplée au modèle exécutable Simscape Electrical.',
      'Maintien continu de l’alimentation vitale (P1) sur 26,5 h en mode îloté grâce au délestage sélectif automatique.',
      'Mesure 4 quadrants (import/export actif et réactif) avec séparation nette des index d’injection solaire et de soutirage.',
    ],
    challenges: [
      'Éviter les commutations intempestives (battement de contacteurs) lors de pics brefs de démarrage moteur (frigo/surpresseur).',
      'Gérer la transition fluide entre mode connecté réseau et mode îloté lors d’une perte secteur.',
    ],
    solutions: [
      'Temporisations différenciées (niveau 1 immédiat < 100 ms sur P3, niveau 2 temporisé Δt > 5 s sur P2) et hystérésis sur SOC batterie (seuil 15 % / 30 %).',
      'Déconnexion sécuritaire du contacteur réseau Kgrid en cas de hors-plage tension (207–253 V) ou fréquence (49,5–50,5 Hz).',
    ],
    metrics: [
      { label: 'PV & Batterie', value: '3 kWc · 5,12 kWh' },
      { label: 'Autonomie Vitale', value: '26,5 h (P1)' },
      { label: 'Comptage', value: '4 Quadrants AMI' },
      { label: 'Délestage P3', value: '< 100 ms (3 niveaux)' },
    ],
    coverImage: '/images/projects/smart-meter-bidirectionnel/synoptique-microgrid.jpg',
    gallery: [
      {
        src: '/images/projects/smart-meter-bidirectionnel/synoptique-microgrid.jpg',
        caption: 'Schéma synoptique fonctionnel du micro-réseau domestique (3 kWc PV, LiFePO4, Smart Meter & contacteurs K1–K3)',
      },
      {
        src: '/images/projects/smart-meter-bidirectionnel/architecture-interne.jpg',
        caption: 'Architecture matérielle interne du Smart Meter (capteurs, ADC 24 bits, DSP, relais 100 A, AMI)',
      },
      {
        src: '/images/projects/smart-meter-bidirectionnel/plan-4-quadrants.jpg',
        caption: 'Plan métrologique des 4 quadrants de puissance active (P) et réactive (Q) pour le comptage bidirectionnel',
      },
      {
        src: '/images/projects/smart-meter-bidirectionnel/organigramme-delestage.jpg',
        caption: 'Organigramme décisionnel hiérarchisé de l’automate de délestage sélectif (niveaux P1, P2, P3)',
      },
      {
        src: '/images/projects/smart-meter-bidirectionnel/profils-pv-charge.jpg',
        caption: 'Profils journaliers simulés de production solaire (12,48 kWh/j) et de charge domestique (21,56 kWh/j)',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      'Sujet hautement pertinent pour les gestionnaires de réseau (ONEE/SRM), intégrateurs PV hybrides et acteurs Smart Grid / AMI.',
  },

  // =========================================================================
  // 6. AUTOMATISATION REMPLISSEUSE-BOUCHEUSE SIEMENS S7-300
  // =========================================================================
  {
    id: 'p06',
    slug: 'automatisation-remplisseuse-s7-300',
    title: "Automatisation d'une Machine Remplisseuse-Boucheuse — Siemens S7-300 & FluidSIM",
    shortTitle: 'Automatisation Remplisseuse — Siemens S7-300',
    priority: 'P1',
    priorityRank: 6,
    category: 'Académique',
    semester: 'S3',
    year: '2025–2026',
    courseOrContext: 'Automatisation Industrielle & API — ENSET Mohammedia (GEER-2)',
    supervision: 'Encadrement pédagogique Automatisme Industriel',
    team: 'EL-AOULA Hamza & équipe projet',
    domain: 'Automatisation Industrielle',
    domains: ['Automatisation Industrielle', 'Électromécanique Industrielle'],
    summary:
      "Conception de la partie commande complète d'une ligne industrielle remplisseuse-boucheuse sur automate Siemens S7-300 (CPU 314C-2DP) : architecture hiérarchisée en 9 GRAFCETs (sécurité, conduite, modes automatique/manuel, dosage et bouchonnage), programmation STEP 7 en LADDER et validation croisée sous PLCSIM + Festo FluidSIM.",
    problemStatement:
      "Automatiser de manière sûre, synchronisée et conforme aux modes de marches et d'arrêts industriels une machine multi-postes combinant convoyage, remplissage dosé, distribution de bouchons et sertissage pneumatique.",
    objectives: [
      'Modéliser le fonctionnement complet via une hiérarchie structurée de 9 GRAFCETs (GS, GC, GPN, G1 à G6).',
      'Programmer l’automate Siemens S7-300 (CPU 314C-2DP) en langage LADDER (LAD) sous SIMATIC STEP 7.',
      'Simuler la partie opérative électropneumatique sous Festo FluidSIM et valider les séquences temps réel via PLCSIM.',
    ],
    architecture: [
      'Automate programmable : Siemens SIMATIC S7-300 CPU 314C-2DP avec entrées/sorties TOR (capteurs fin de course, cellules photoélectriques, distributeurs pneumatiques).',
      'Hiérarchie fonctionnelle : GRAFCET de Sécurité (GS), Conduite (GC), Production Normale (GPN) coordonnant 6 tâches opératives parallèles.',
      'Partie opérative pneumatique : vérins double effet, distributeurs 5/2 bistables/monostables simulés dans Festo FluidSIM.',
    ],
    methodology: [
      'Analyse du cahier des charges industriel et inventaire complet des entrées/sorties API (table des mnémoniques).',
      'Structuration GEMMA / hiérarchie de 9 GRAFCETs avec ordres de forçage pour arrêt d’urgence et initialisation.',
      'Traduction systématique des équations d’activation/désactivation d’étapes en LADDER sous STEP 7.',
      'Tests de scénarios nominaux, dégradés et arrêt d’urgence sur PLCSIM couplé au schéma FluidSIM.',
    ],
    calculations: [
      'Architecture modulaire à 9 GRAFCETs synchronisés gérant simultanément les postes de convoyage, remplissage et bouchonnage.',
      'Adressage complet des entrées/sorties TOR et mémentos d’étapes sur CPU 314C-2DP.',
    ],
    tools: [
      'Siemens STEP 7',
      'S7-300',
      'LADDER (LAD)',
      'PLCSIM',
      'FluidSIM',
      'GRAFCET',
      'IEC 61131-3',
    ],
    results: [
      'Projet STEP 7 complet et fonctionnel validé sous PLCSIM sans blocage ni conflit d’actionneurs.',
      'Schéma électropneumatique FluidSIM validant l’enchaînement des cycles automatiques, pas-à-pas et arrêt d’urgence.',
    ],
    challenges: [
      'Synchroniser plusieurs postes opératifs en parallèle sans risque de collision mécanique ni perte d’état lors d’un arrêt d’urgence.',
      'Assurer une traduction sans bug d’une hiérarchie complexe de 9 GRAFCETs vers le LADDER S7-300.',
    ],
    solutions: [
      'Décomposition stricte par blocs fonctionnels et forçage prioritaire issu du GRAFCET de sécurité GS.',
      'Vérification cycle par cycle sous PLCSIM avec tables de variables et validation visuelle sous FluidSIM.',
    ],
    metrics: [
      { label: 'Automate', value: 'Siemens S7-300' },
      { label: 'Modélisation', value: '9 GRAFCETs hiérarchisés' },
      { label: 'Langage', value: 'STEP 7 LADDER' },
      { label: 'Validation', value: 'PLCSIM + FluidSIM' },
    ],
    coverImage: '/images/projects/automatisation-remplisseuse-s7-300/fig_4.jpg',
    gallery: [
      {
        src: '/images/projects/automatisation-remplisseuse-s7-300/fig_4.jpg',
        caption: 'Schéma de câblage des entrées/sorties sur l’automate programmable Siemens S7-300',
      },
      {
        src: '/images/projects/automatisation-remplisseuse-s7-300/fig_1.jpg',
        caption: 'GRAFCET de conduite (GC) gérant la bascule entre modes automatique et manuel',
      },
      {
        src: '/images/projects/automatisation-remplisseuse-s7-300/fig_5.jpg',
        caption: 'Simulation électropneumatique de la partie opérative (distributeurs & vérins) sous FluidSIM',
      },
      {
        src: '/images/projects/automatisation-remplisseuse-s7-300/fig_6.jpg',
        caption: 'Circuit pneumatique détaillé des postes de remplissage et bouchonnage sous FluidSIM',
      },
    ],
    documents: [],
    documentationLevel: 4,
    recruiterValue:
      'Compétence directement opérationnelle en automatisme industriel (Siemens STEP 7, S7-300, GRAFCET de sécurité, pneumatique FluidSIM).',
  },

  // =========================================================================
  // 7. STATION MÉTÉOROLOGIQUE CONNECTÉE ESP32 (+ MODÈLE 3D INTERACTIF)
  // =========================================================================
  {
    id: 'p07',
    slug: 'station-meteo-esp32',
    title: 'Station Météorologique Connectée sur ESP32 (Serveur Web SSE, Capteurs & Maquette 3D)',
    shortTitle: 'Station Météo Connectée ESP32 (Prototype + 3D)',
    priority: 'P1',
    priorityRank: 7,
    category: 'Académique',
    semester: 'S1',
    year: '2024–2025',
    courseOrContext: 'Mini-Projet Systèmes Embarqués & IoT — ENSET Mohammedia (GEER-1)',
    supervision: 'Encadrement pédagogique S1 ENSET Mohammedia',
    team: 'EL-AOULA Hamza & binôme projet',
    domain: 'Systèmes Embarqués & IoT',
    domains: ['Systèmes Embarqués & IoT'],
    summary:
      "Réalisation matérielle et logicielle complète d'une station météorologique autonome autour d'un microcontrôleur ESP32 : acquisition multi-capteurs (température/humidité DHT22, éclairement solaire BH1750, horloge temps réel DS3231), affichage local LCD 16×2 I2C, enregistrement sur carte microSD et tableau de bord web embarqué temps réel via ESPAsyncWebServer / SSE. Inclut une maquette 3D dynamique orientable à 360° du boîtier prototype.",
    problemStatement:
      "Concevoir un prototype matériel compact, fiable et autonome capable de mesurer en continu les grandeurs environnementales utiles au suivi solaire (température, humidité, luminosité), de les archiver localement et de les superviser en temps réel sans serveur cloud externe.",
    objectives: [
      'Interfacer sur ESP32 les capteurs DHT22, BH1750 (I2C), l’horloge RTC DS3231, un écran LCD 16×2 I2C et un lecteur microSD (SPI).',
      'Développer un serveur web asynchrone embarqué (ESPAsyncWebServer + Server-Sent Events) avec graphiques temps réel et interface multilingue.',
      'Assembler et tester l’ensemble dans un boîtier prototype compact avec voyants d’état LED.',
    ],
    architecture: [
      'Cœur de traitement : ESP32 (Wi-Fi intégré) exécutant le firmware C++ Arduino et le serveur web asynchrone.',
      'Chaîne d’acquisition : capteur DHT22 (température/humidité), BH1750 (luxmètre I2C) et DS3231 (horodatage RTC sauvegardé par pile CR2032).',
      'Interface & Stockage : afficheur LCD 16×2 rétroéclairé bleu, 2 LEDs d’état (verte/rouge), enregistrement CSV sur carte microSD et dashboard HTML/JS temps réel.',
    ],
    methodology: [
      'Tests unitaires de chaque capteur sur breadboard (bus I2C/SPI) et calibration logicielle.',
      'Développement du serveur web embarqué temps réel (SSE) avec historique des courbes et journal de données téléchargeable.',
      'Intégration mécanique dans un boîtier translucide avec capteurs exposés sur le couvercle et validation expérimentale complète.',
    ],
    calculations: [
      'Gestion non bloquante des requêtes HTTP/SSE sur ESP32 tout en assurant la scrutation périodique des capteurs et l’écriture SD.',
      'Mesure expérimentale validée sur prototype : 24,6 °C · 62,5 % HR · 0,07 W/m² (horodatage DS3231/NTP).',
    ],
    tools: [
      'ESP32',
      'Arduino (C++)',
      'ESPAsyncWebServer',
      'I2C / SPI',
      'HTML / JS',
      'Capteurs IoT',
    ],
    results: [
      'Prototype physique entièrement assemblé et fonctionnel dès le 1er semestre du cycle ingénieur.',
      'Tableau de bord web embarqué responsive affichant horloge, température, humidité, intensité lumineuse et courbes historiques.',
      'Modélisation 3D interactive intégrée ci-dessus permettant d’orienter le boîtier et d’ouvrir le couvercle pour observer le câblage interne.',
    ],
    challenges: [
      'Faire cohabiter sur l’ESP32 les bus I2C (LCD, BH1750, DS3231), SPI (carte SD) et les connexions Wi-Fi asynchrones sans blocage.',
      'Protéger l’électronique interne tout en laissant les capteurs DHT22 et BH1750 exposés au milieu ambiant.',
    ],
    solutions: [
      'Utilisation de la bibliothèque asynchrone ESPAsyncWebServer avec flux SSE léger et gestion d’erreurs capteurs sur LCD.',
      'Montage des capteurs DHT22 et BH1750 sur le dessus du couvercle étanche avec LCD et LEDs visibles en façade translucide.',
    ],
    metrics: [
      { label: 'Microcontrôleur', value: 'ESP32 Wi-Fi' },
      { label: 'Capteurs', value: 'DHT22 · BH1750 · DS3231' },
      { label: 'Supervision', value: 'Web SSE + LCD 16×2' },
      { label: 'Exploration', value: 'Maquette 3D 360°' },
    ],
    coverImage: '/images/projects/station-meteo-esp32/fig_4.jpg',
    gallery: [
      {
        src: '/images/projects/station-meteo-esp32/fig_4.jpg',
        caption: 'Prototype physique final : boîtier compact intégrant LCD 16×2, LEDs d’état, DHT22 et BH1750 sur le couvercle',
      },
      {
        src: '/images/projects/station-meteo-esp32/fig_1.jpg',
        caption: 'Interface web temps réel embarquée sur ESP32 (température 24,6 °C, humidité 62,5 %, luminosité)',
      },
      {
        src: '/images/projects/station-meteo-esp32/fig_2.jpg',
        caption: 'Module de statistiques et courbes historiques dynamiques servies directement par l’ESP32',
      },
      {
        src: '/images/projects/station-meteo-esp32/fig_3.jpg',
        caption: 'Affichage local sur l’écran LCD 16×2 I2C (date, heure RTC, température, humidité, irradiance)',
      },
    ],
    documents: [],
    documentationLevel: 4,
    recruiterValue:
      'Prouve la capacité concrète à passer de la théorie au prototype matériel IoT complet (électronique, firmware C++, interface web temps réel).',
    interactive3D: 'weather-station',
  },

  // =========================================================================
  // 8. LOAD FLOW & STABILITÉ DES RÉSEAUX HT (POWERWORLD & MATLAB)
  // =========================================================================
  {
    id: 'p08',
    slug: 'powerworld-load-flow',
    title: 'Calcul de Flux de Puissance (Load Flow) & Stabilité de Tension — PowerWorld & MATLAB',
    shortTitle: 'Load Flow & Stabilité Réseaux HT (PowerWorld)',
    priority: 'P2',
    priorityRank: 8,
    category: 'Académique',
    semester: 'S4',
    year: '2025–2026',
    courseOrContext: 'Réseaux Électriques & Transit de Puissance — ENSET Mohammedia (GEER-2)',
    supervision: 'Encadrement pédagogique Réseaux Électriques HT',
    team: 'EL-AOULA Hamza',
    domain: 'Réseaux Électriques HT/MT',
    domains: ['Réseaux Électriques HT/MT', 'Smart Grids & Micro-réseaux'],
    summary:
      "Modélisation et analyse complète de réseaux électriques haute tension (2 à 7 jeux de barres) sous PowerWorld Simulator (12 cas .pwb) et scripts MATLAB (7 scripts) : comparaison de convergence Gauss-Seidel vs Newton-Raphson, étude des limites de transfert de puissance active, courbes de nez V(P) et détection du point d'écroulement de tension (black-out).",
    problemStatement:
      "Comment calculer avec précision l'état électrique permanent d'un réseau maillé (tensions, angles, pertes en ligne) et anticiper les limites de stabilité de tension avant l'apparition d'un effondrement (black-out) lors d'une hausse brutale de charge ?",
    objectives: [
      'Implémenter sous MATLAB les algorithmes de Gauss-Seidel et Newton-Raphson (matrice Ybus et Jacobienne) et comparer leur convergence.',
      'Modéliser 12 topologies réseaux sous PowerWorld Simulator (2, 3, 5 et 7 bus) et croiser les résultats.',
      'Tracer les courbes de stabilité V(P) en charge croissante jusqu’au point critique de black-out et analyser la compensation réactive.',
    ],
    architecture: [
      'Réseaux étudiés : systèmes de 2 à 7 jeux de barres comprenant nœud bilan (Slack), nœuds générateurs (PV) et nœuds de charge (PQ).',
      'Double environnement de validation : solveur PowerWorld Simulator (.pwb) et solveurs analytiques codés en MATLAB.',
    ],
    methodology: [
      'Construction de la matrice d’admittance nodale Ybus et résolution itérative Gauss-Seidel puis Newton-Raphson sous MATLAB.',
      'Saisie des topologies dans PowerWorld Simulator et vérification des flux P/Q, pertes et profils de tension.',
      'Balayage progressif de charge jusqu’à la divergence numérique identifiant la puissance maximale transmissible et la courbe V(P).',
    ],
    calculations: [
      'Convergence sur réseau 3 bus : Gauss-Seidel en 5 itérations vs Newton-Raphson en 3 itérations (convergence quadratique).',
      'Tension au jeu de barres critique : V3 = 0,9051 pu ∠ −6,92° (chute de tension proche des limites d’exploitation).',
      'Identification de la limite de transfert de puissance active (12 MW sur cas critique) et point de bascule black-out V(P).',
    ],
    tools: [
      'PowerWorld Simulator',
      'MATLAB',
      'Load Flow',
      'Réseaux HT',
      'Excel',
    ],
    results: [
      'Validation croisée rigoureuse (écart négligeable) entre solveurs MATLAB personnels et PowerWorld Simulator.',
      'Mise en évidence expérimentale de l’écroulement de tension (courbe de nez) et du rôle stabilisateur de la compensation réactive Q.',
    ],
    challenges: [
      'Sensibilité de Gauss-Seidel au nombre d’itérations sur réseaux maillés fortement chargés.',
      'Identification précise du point de singularité de la matrice Jacobienne marquant la limite de stabilité statique.',
    ],
    solutions: [
      'Formulation Newton-Raphson complète avec matrice Jacobienne réduite et suivi pas-à-pas sous PowerWorld Simulator.',
      'Visualisation conjointe des tensions nodales et marges de charge pour diagnostiquer le risque d’effondrement.',
    ],
    metrics: [
      { label: 'Cas Simulés', value: '12 réseaux PowerWorld' },
      { label: 'Convergence', value: 'NR 3 itér. vs GS 5' },
      { label: 'Point Critique', value: 'V3 = 0,9051 pu' },
      { label: 'Validation', value: '7 scripts MATLAB' },
    ],
    coverImage: '/images/projects/powerworld-load-flow/flux-puissance.jpg',
    gallery: [
      {
        src: '/images/projects/powerworld-load-flow/flux-puissance.jpg',
        caption: 'Simulation de transit de puissance (Load Flow) sur réseau multi-bus dans PowerWorld Simulator',
      },
      {
        src: '/images/projects/powerworld-load-flow/blackout-courbe.jpg',
        caption: 'Détection du point critique de black-out et écroulement de tension en surcharge',
      },
      {
        src: '/images/projects/powerworld-load-flow/charge-variable.jpg',
        caption: 'Analyse paramétrique sous variation de charge et évolution des flux actifs/réactifs',
      },
      {
        src: '/images/projects/powerworld-load-flow/limite-12mw.jpg',
        caption: 'Détermination de la limite maximale de transfert de puissance (12 MW) et profils nodaux',
      },
      {
        src: '/images/projects/powerworld-load-flow/reseau-3bus.jpg',
        caption: 'Tableau complet des tensions nodales, angles et pertes comparés aux scripts MATLAB',
      },
    ],
    documents: [],
    documentationLevel: 5,
    recruiterValue:
      'Compétence spécialisée en ingénierie des réseaux électriques (Load Flow, stabilité de tension, outils PowerWorld & MATLAB).',
    githubUrl: 'https://github.com/hamzaelaoulah2002-lang/EL-AOULA-Hamza',
  },
];
