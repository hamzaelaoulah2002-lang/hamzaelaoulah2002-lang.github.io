# Inventaire Complet des Projets — Hamza EL-AOULA

> **Audit en lecture seule du disque `E:\`** — Aucun fichier original modifié, déplacé ou supprimé.  
> **Portée analysée** : `Session S1`, `Session S2`, `Session S3`, `Session S4`, `Session S5` (2 277 fichiers indexés, ~3,99 Go).  
> **Règle d'intégrité** : chaque projet ci-dessous est strictement justifié par des fichiers réels vérifiés sur `E:\` (vérification des pages de garde, auteurs, résultats et annexes). Les fichiers d'autres étudiants utilisés comme références de cours ont été explicitement écartés.

---

## 1. Synthèse de l'Audit & Vérification des Pistes Prioritaires

| Piste recherchée | Statut sur `E:\` | Constat factuel vérifié |
|---|---|---|
| **GETB Ingénierie — PFA Villa CFO/CFA (Caneco BT, AutoCAD, DIALux evo)** | **Partiel / Hors `E:\`** | Le dossier complet du PFA (plans villa, calculs Caneco BT, rapport PFA) n'est **pas présent sur `E:\`**. Seule une fiche photométrique DIALux (`dx_luminaire_Knzkuw6MRdG1qTOUnjL5CA.pdf`, datée du 14/07/2026) a été retrouvée dans `Session S4\Projet_d'innovation\`. Cette expérience est donc présentée fidèlement dans la section **Expériences Professionnelles** sur la base des éléments fournis, sans inventer de livrables ni de calculs. |
| **Stage GREENTHERM (28/07/2025 – 25/08/2025)** | **Retrouvé — Documentation complète** | Rapport français (60 p.), rapport anglais (56 p.), synthèse (4 p.) et présentation (30 slides) pour l'installation PV hybride + batteries du **Light Mall Casablanca** (37,76 kWc, PVsyst, AutoCAD Electrical). |
| **Stage SEPIIA SARL (18/06/2023 – 31/07/2023)** | **Référencé dans `cv.tex` sur `E:\`** | Aucun rapport de stage PDF SEPIIA sur `E:\`, mais missions vérifiées dans le CV LaTeX source (`E:\Session S4\...\CV_LATEX\cv.tex`) : Stage d'Initiation (juin–juil. 2023) et Stage de Fin d'Études DUT (avr.–mai 2024) autour des armoires électriques, transformateurs et installations PV. |
| **Conception & simulation PV avec PVsyst** | **Retrouvé (×2)** | 1) Light Mall Casablanca (37,76 kWc, 71,7 MWh/an, PR 89,8 %) ; 2) Micro-réseau Zénata Eco City (1 388,75 kWc, 2 359,9 MWh/an, PR 77,63 %, scène d'ombrage 3D). |
| **Micro-réseau intelligent (PV + stockage + V2G/G2V)** | **Retrouvé — Projet phare** | `Session S4\Projet_d'innovation\` : rapport complet de 115 pages (LaTeX/PDF), PVsyst, HOMER Pro, plans unifilaires AutoCAD signés `EL-AOULA Hamza`, rendus Blender 3D, simulateur Python EMS/P2P/Blockchain, modèles Simulink. |
| **Système photovoltaïque avec batteries** | **Retrouvé (×3)** | Light Mall Casablanca (32,8 kWh Li-ion), Zénata Eco City (176 batteries Dyness DL5.0C LiFePO4), Smart Meter S5 (5,12 kWh LiFePO4 48 V / 100 Ah). |
| **Convertisseur DC-DC Boost piloté par ESP32** | **Retrouvé avec Arduino Uno & NE555 (non ESP32)** | `Session S3\Alimentation à découpage\Projet_Boost\` : rapport 78 p. d'un Boost 12 V → 48 V (30 W) piloté par **Arduino Uno (PID PWM 31 kHz)** et **NE555**, avec MATLAB/Simulink, MPPT P&O, Proteus/ISIS, PCB KiCad et boîtier 3D Fusion 360. L'ESP32 a quant à lui été utilisé en S1 pour la **Station Météorologique Connectée**. |
| **Smart Meter PV bidirectionnel** | **Retrouvé** | `Session S5\08 - Systemes Electriques Hybrides et Cogeneration\Rapport _ smart_meter\` : cahier des charges v9.4 (21 p.) + modèle Simscape Electrical `Smart_Meter_Maison.slx` (PV 3 kWc, LiFePO4 5,12 kWh, comptage 4 quadrants, délestage sélectif 3 priorités). |
| **Simulation MPPT P&O sous MATLAB/Simulink** | **Retrouvé (×3)** | Intégré au Boost 12 V→48 V (S3), aux modèles micro-réseau `MPPT.slx` / `mon_MPPT_grid.slx` / `HAMZA_GRID.slx` (S4), et aux TP Éolien PMSG+MPPT et PV S5 (`MPPT_Buck.slx`, `Modelisation_PV.mdl`). |
| **Automatisation & supervision MQTT / Node-RED** | **Non retrouvé sur `E:\`** | Aucun script MQTT ni flux Node-RED présent sur `E:\`. Les réalisations réelles en automatisme/supervision concernent **Siemens STEP 7 S7-300 / PLCSIM / FluidSIM** (S3), **Siemens TIA Portal V18 / PLCSIM** (S5), et **ESP32 AsyncWebServer + SSE** (S1). |
| **Électronique de puissance** | **Retrouvé** | Boost 12 V→48 V 30 W (S3, 78 p.), Conversion AC/DC & DC/DC (S2, 28 p.), Onduleurs/MLI Simulink (S3). |
| **Automatisme & électricité industrielle** | **Retrouvé** | Machine remplisseuse de flacons S7-300 (S3), Chaîne yaourt STEP 7 (S3), Supervision TIA Portal V18 (S5), Machines électriques MAS/MSAP/MSRB (S4, 46 p.), PowerWorld Load Flow (S4, 43 p.), Écroulement de tension HT (S3, 50 p.). |

---

## 2. Classement des 20 Projets Vérifiés par Pertinence Professionnelle

### Légende des priorités Portfolio
- **P1 — Projet Phare (Sélection Recruteur)** : Projets majeurs, complets, multi-outils, hautement différenciants pour un stage PFE en Génie Électrique / Énergies Renouvelables.
- **P2 — Projet Technique Solide** : Réalisations académiques bien documentées prouvant la polyvalence (automatisme, machines, réseaux HT, audit énergétique, IoT, régulation).
- **P3 — Archive Technique Consultable** : Travaux complémentaires (embarqué VHDL/AVR, robotique ROS 2 / ABB, électronique/TNS, mécanique) accessibles via filtres et recherche.

---

### Priorité P1 — Projets Phares (6 réalisations)

#### 1. Micro-Réseau Urbain Communautaire Intelligent — Zénata Eco City (PV, Stockage, V2G/G2V, EMS & Blockchain P2P)
- **Type** : Académique — Projet d'Innovation (binôme : Hamza EL-AOULA & Ayoub JABRANE, encadré par M. Mohammed Kissaoui)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Réseaux Intelligents (Smart Grids), Photovoltaïque, Stockage, Mobilité Électrique V2G/G2V
- **Problématique** : Comment concevoir, dimensionner et piloter un micro-réseau urbain communautaire pour 200 logements à Zénata Eco City afin d'optimiser l'autoconsommation collective, absorber l'intermittence solaire via le stockage et les véhicules électriques (G2V/V2G), et sécuriser les échanges énergétiques locaux ?
- **Objectif** : Réaliser l'ingénierie complète du micro-réseau : bilan énergétique de 200 logements (5 catégories), dimensionnement PV et protections normatives (UTE C 15-712-1/2, NF C 15-100), simulation 3D PVsyst, optimisation technico-économique 8 760 h sous HOMER Pro, schémas unifilaires AutoCAD, modélisation 3D Blender et simulateur Python EMS + marché P2P + registre Blockchain SHA-256.
- **Technologies et logiciels utilisés** : PVsyst V8.1, HOMER Pro, AutoCAD (`.dwg` + folios unifilaires), MATLAB/Simulink (`HAMZA_GRID.slx`, `MPPT.slx`, `PV_TO_GRID.slx`), Python (EMS, matching P2P, Blockchain PoW SHA-256), Blender 3D, Excel (bilan 200 logements), PVGIS, LaTeX.
- **Résultats obtenus** :
  - Centrale PV de **1 388,75 kWc** (2 525 modules JinkoSolar JKM550M-72HL4 de 550 Wc, 22 onduleurs hybrides triphasés Deye 50 kW, 174 strings, parcelle de 8 624,55 m²).
  - Stockage : **176 batteries Dyness DL5.0C LiFePO4** + flotte VE en mode G2V/V2G.
  - Câblage DC (6 mm² et 4 mm², ΔU max 2,10 % < 3 %) et protections complètes (348 fusibles gPV 25 A, disjoncteurs magnéto-hydrauliques ABB S803PV-S40, 88 parafoudres DC, 22 différentiels Type A-Si/B-SI).
  - PVsyst : **2 359,9 MWh/an** (1 699 kWh/kWc/an), **PR = 77,63 %**, pertes d'ombrage 3D limitées à **2,94 %**.
  - HOMER Pro : convergence CAPEX à 0,06 % (6,18 M DH vs 6,176 M DH théorique), NPC = 10,80 M DH sur 25 ans, pointe 490 kW / talon 65 kW.
  - Simulateur Python EMS/P2P/Blockchain : **57,89 % d'autosuffisance communautaire**, **67,42 % d'économie moyenne sur la facture** (12,90 DH/logement/j), registre cryptographique immuable (Proof-of-Work SHA-256).
- **Documents disponibles** : `PI_GEER2_Micro_Reseau_Urbain_Intelligent_JABRANE_El_AOULA.pdf` (115 p.), `Aïn Harrouda_Project.VC0-Report41.pdf` (rapport PVsyst 18 p.), `HomerPro.pdf` (10 p.), `dimensionnement_pv_choix_site_v4.pdf` (27 p.), `section_I7_cables_protection_standalone.pdf` (12 p.), `dimensionnement_protections1.pdf` (11 p.), `ONDULEUR 21.pdf`, `ONDULEUR 22.pdf`, `LOGEMENTS.pdf`, `Schema_PI.dwg`, `bilan_energetique_200_maisons_v5.xlsx`, `HAMZA_GRID.slx`, `MPPT.slx`.
- **Captures d'écran disponibles** : >100 figures haute qualité (`architecture_microreseau.png`, `Schema-synoptique-general-micro-reseau-communautaire.png`, `site_vue_globale_zenata.png`, `pvsyst_3d_shading_scene.png`, `pvsyst_loss_diagram.png`, `pvsyst_production_graphs.png`, `blender_vue_generale.png`, `blender_west_view.png`, `v2g_integration.png`, graphes HOMER Pro, folios unifilaires AutoCAD).
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Exceptionnel** — couvre toute la chaîne d'ingénierie bureau d'études + Smart Grid.
- **Priorité Portfolio** : **P1 (Projet n°1 — Vitrine Principale)**

---

#### 2. Dimensionnement & Conception d'une Installation PV Hybride avec Stockage — Centre Commercial Light Mall Casablanca
- **Type** : **Professionnel — Stage d'Initiation chez GREENTHERM** (encadré par M. Hassan Boulidam)
- **Semestre / Année** : Été 2025 (28/07/2025 – 25/08/2025) · Année universitaire 2024/2025
- **Matière / Domaine** : Systèmes Photovoltaïques Hybrides, Stockage Batteries, Ingénierie Bureau d'Études
- **Problématique** : Réduire la dépendance énergétique au réseau public et la facture électrique du centre commercial Light Mall (Dar Bouazza, Casablanca, 152 kWh/jour) tout en assurant la continuité de service lors des pointes tarifaires et nocturnes.
- **Objectif** : Réaliser l'audit des besoins, le dimensionnement complet d'une centrale PV hybride raccordée réseau avec stockage lithium-ion, les schémas électriques unifilaires et protections, la simulation de productibilité PVsyst et l'analyse de rentabilité technico-économique.
- **Technologies et logiciels utilisés** : PVsyst, AutoCAD Electrical, Calculs de dimensionnement PV & câblage (NF C 15-100 / UTE C 15-712), Analyse financière (ROI, CO₂).
- **Résultats obtenus** :
  - Centrale PV de **37,76 kWc** : **64 panneaux Jinko Solar 590 Wc** inclinés à 33° plein Sud (irradiation 2 136 kWh/m²/an sur le plan capteurs).
  - Conversion & stockage : **2 onduleurs hybrides Deye 20 kW** en parallèle (40 kW AC, compatibilité tension/courant MPPT vérifiée : 530 V dans 160–650 V, 35,17 A < 36 A) + **pack 8 batteries Lithium-Ion (32,8 kWh, 102 V / 400 Ah)**.
  - Simulation PVsyst : **71,7 MWh/an** produits avec un **Performance Ratio (PR) de 89,8 %**.
  - Bilan technico-économique & environnemental : investissement total **387 920 MAD**, économies annuelles **88 535 MAD/an**, **ROI ≈ 4,4 ans**, réduction de **38,8 tonnes de CO₂/an**.
  - Suivi terrain réel (socles béton, pose structures, coffrets DC/AC, interface de monitoring onduleur).
- **Documents disponibles** : `EL-AOULA_Hamza_GEER2_Rapport_Stage_D'initiation.pdf` (60 p. FR), `eng.pdf` (56 p. EN), `Internship Summary.pdf` (4 p. EN), `Presenstation stage-version-finale - Copie.pptx` (30 slides).
- **Captures d'écran disponibles** : Schéma électrique AutoCAD Electrical, photos d'installation sur site réel, graphes PVsyst (production normalisée, distribution de puissance, irradiation), profil de puissance onduleur.
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Très élevé** — projet industriel réel en entreprise avec chiffres financiers et terrain.
- **Priorité Portfolio** : **P1 (Projet Phare)**

---

#### 3. Convertisseur DC-DC Boost 12 V → 48 V (30 W) pour Application Solaire — Simulation, MPPT, PCB KiCad & Boîtier 3D
- **Type** : Académique — Mini-Projet d'Électronique de Puissance (groupe de 5 incluant Hamza EL-AOULA, encadré par Pr. Choukri)
- **Semestre / Année** : S3 · 2025–2026
- **Matière / Domaine** : Alimentation à Découpage, Électronique de Puissance, Conception PCB & CAO 3D
- **Problématique** : Comment élever de manière fiable, régulée (ondulation ≤ 1 %) et performante une tension solaire continue de 12 V (panneau PV 50 W) vers 48 V DC pour alimenter un ventilateur industriel DC de 30 W ?
- **Objectif** : Conduire le cycle complet d'ingénierie : modélisation analytique CCM (équations ON/OFF, modèle moyenné et état-espace), dimensionnement des composants, simulation MATLAB/Simulink avec MPPT P&O, comparaison commande analogique (NE555) vs numérique PID (Arduino Uno, PWM 31 kHz) sous Proteus, étude thermique MOSFET, routage PCB sous KiCad, étude économique et modélisation 3D du boîtier sous Autodesk Fusion 360.
- **Technologies et logiciels utilisés** : MATLAB/Simulink (`boost_2018_A.slx`, `simulation_boost_2018A.slx`), Proteus/ISIS (`boost + arduino.pdsprj`, `Boost + NE555 .pdsprj`), Arduino C++ (`Boost_PWM.ino` — PID Timer1 31 kHz + soft-start), KiCad (schématique, PCB 2 couches, STEP/STL), Autodesk Fusion 360 (`.f3d`), LaTeX.
- **Résultats obtenus** :
  - Spécifications validées : Vin = 12 V → Vout = 48 V (±1 %), Pout = 30 W (Iout = 0,625 A), D ≈ 0,75, L = 3,3 mH (CCM garanti), Cout = 330 µF faible ESR.
  - Composants de puissance dimensionnés et justifiés : MOSFET **IRLZ44NPbF** (analyse thermique complète Rth,JC = 1,4 °C/W), diode Schottky **VS-10MQ100NTRPbF**.
  - Commande numérique Arduino Uno avec régulateur PID (`Kp=0,625`, `Ki=0,807`, `Kd=0,009`, soft-start et affichage LCD) vs solution NE555 (50 DH vs 132 DH).
  - Routage PCB KiCad optimisé (pistes puissance 3,0 mm / 4 A, plan de masse cuivre) + boîtier ventilé imprimable 3D (tolérance 0,5 mm) dans Fusion 360 + 2 vidéos de démonstration CAO/PCB.
- **Documents disponibles** : `Rapport de projet.pdf` (78 p.), `Projet_convertisseur_BOOST.docx`, `boost_2018_A.slx`, `Boost_PWM.ino`, `LASTVERSION.kicad_pcb`, `LASTVERSION.kicad_sch`, `BOX-BOOST-Autodesk-FUSION360-3D.f3d`, datasheets constructeurs.
- **Captures d'écran disponibles** : `LASTVERSION.png` (PCB KiCad), courbes Simulink Vout/iL/MPPT, schémas Proteus, vues 3D Fusion 360 extraites du rapport, 2 vidéos `.mp4`.
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Très élevé** — chaîne complète théorie → simulation → électronique → PCB → mécanique 3D → coût.
- **Priorité Portfolio** : **P1 (Projet Phare)**

---

#### 4. Smart Meter Photovoltaïque Bidirectionnel Raccordé au Réseau avec Délestage Sélectif (MATLAB / Simscape Electrical)
- **Type** : Académique — Projet S5 (équipe de 5 incluant Hamza EL-AOULA, encadré par Mme Meriem Megrini)
- **Semestre / Année** : S5 · 2026–2027
- **Matière / Domaine** : Systèmes Électriques Hybrides et Cogénération, Smart Grids, Métrologie Électrique
- **Problématique** : Face à l'intermittence photovoltaïque, aux pics de demande résidentiels dépassant la puissance souscrite (4,5 kW / 5 kVA) et aux coupures réseau, comment concevoir un compteur intelligent bidirectionnel assurant à la fois la métrologie 4 quadrants et le délestage sélectif automatique ?
- **Objectif** : Rédiger le cahier des charges technique et fonctionnel complet (v9.4) conforme aux normes CEI 62053-21/23, IEEE 1547-2018, IEEE 2030.5 et ONEE, dimensionner le micro-réseau domestique (PV 3 kWc + LiFePO4 5,12 kWh) et modéliser l'ensemble sous MATLAB/Simulink (Simscape Electrical).
- **Technologies et logiciels utilisés** : MATLAB / Simulink, Simscape Electrical (`Smart_Meter_Maison.slx`), Normes CEI 62053 / IEEE 1547 / ONEE, LaTeX.
- **Résultats obtenus** :
  - Architecture complète de métrologie temps réel (T = 20 ms) : Vrms, Irms, P, Q, S, cos φ, f, SoC et comptage bidirectionnel 4 quadrants (import/export dissociés).
  - Générateur PV **3 kWc** (8 modules, PR = 0,80, production moyenne **12,48 kWh/j**, crête 1 733 W) couplé à un hacheur Boost MPPT P&O (20 kHz) et un onduleur hybride IGBT avec PLL.
  - Stockage **LiFePO4 48 V / 100 Ah (5,12 kWh, 4,096 kWh utiles à 80 % DoD)** assurant **26,5 heures d'autonomie continue** pour les charges vitales (Priorité 1 : 3,28 kWh/j).
  - Automate de délestage hiérarchisé sur 3 niveaux (K1 vital, K2 confort 8,68 kWh/j, K3 délestable 9,60 kWh/j) avec temps de réaction < 100 ms sur dépassement de 4,5 kW et basculement îloté sécurisé (seuils SoC 50 % et 15 %).
- **Documents disponibles** : `cahier_des_charges_smart_meter_v9_4.pdf` (21 p.), `Smart_Meter_Maison.slx` (274 Ko), `MPPT_Buck.slx`.
- **Captures d'écran disponibles** : Schémas d'architecture Smart Meter, plan métrologique 4 quadrants, intégration AMI, synoptique micro-réseau, organigramme décisionnel de délestage et profils journaliers extraits du rapport.
- **Niveau de documentation** : **Très bon (4,5/5)** *(État d'avancement n°1 v9.4 + modèle Simulink)*
- **Intérêt pour un recruteur** : **Très élevé** — au cœur des enjeux Smart Grid / autoconsommation BT au Maroc.
- **Priorité Portfolio** : **P1 (Projet Phare)**

---

#### 5. Automatisation d'une Machine Remplisseuse-Boucheuse de Flacons (GRAFCET, Siemens S7-300, STEP 7 & FluidSIM)
- **Type** : Académique — Mini-Projet Automatismes Industriels (binôme : Hamza EL-AOULA & Ayoub JABRANE, encadré par M. Hicham Zaggaf)
- **Semestre / Année** : S3 · 2025–2026
- **Matière / Domaine** : Systèmes Automatisés Industriels (API, GRAFCET, Pneumatique)
- **Problématique** : Automatiser intégralement une ligne industrielle de remplissage volumétrique et de bouchage de flacons comportant 3 postes coordonnés (transfert, dosage/remplissage, vissage pneumatique), modes AUTO/MANU/ARRET, gestion de défauts (manque bouchon, arrêt d'urgence) et signalisation par balises.
- **Objectif** : Concevoir la hiérarchie complète des GRAFCETs (PO, PC, GPN, GP1, GP2, GP3, GC, Test, API), établir l'adressage E/S et le schéma de câblage matériel de l'API **Siemens S7-300 (CPU 314C-2DP)**, programmer en LADDER sous STEP 7 et simuler conjointement la partie commande (PLCSIM) et la partie opérative pneumatique (FluidSIM).
- **Technologies et logiciels utilisés** : Siemens SIMATIC STEP 7 (LADDER), PLCSIM, API Siemens S7-300 CPU 314C-2DP, Festo FluidSIM (vérins, distributeurs, commande), GRAFCET hiérarchisé (`.ets`).
- **Résultats obtenus** :
  - Hiérarchie complète de 9 GRAFCETs coordonnés (PO, PC, GPN, 3 postes synchronisés, GC, Test, API) validée sur fichier source `.ets`.
  - Tables complètes d'adressage E/S et schémas de câblage entrées/sorties de la CPU 314C-2DP.
  - Programme LADDER STEP 7 et simulation pneumatique complète des vérins (A, B, C, E, G), vanne D, moteur pneumatique F et électro-aimant EI sous FluidSIM.
- **Documents disponibles** : `mini_projet.docx` (rapport complet illustré de 22 schémas), `Mini-projet SAI_2025.pdf` (cahier des charges), `grafcet_de_GPN_GP1_GP2_GP3_GC_GMl.ets`.
- **Captures d'écran disponibles** : 22 figures extraites de `mini_projet.docx` (GRAFCETs, câblage S7-300, blocs STEP 7, circuits pneumatiques FluidSIM).
- **Niveau de documentation** : **Très bon (4,5/5)**
- **Intérêt pour un recruteur** : **Très élevé** — incontournable pour les bureaux d'études et industries en automatisme Siemens.
- **Priorité Portfolio** : **P1 (Projet Phare)**

---

#### 6. Étude de Flux de Puissance (Load Flow) & Stabilité de Tension sous PowerWorld Simulator et MATLAB
- **Type** : Académique — Travaux Pratiques Avancés (binôme : Hamza EL-AOULA & Ayoub JABRANE, encadré par Pr. M. Mansouri)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Réseaux Électriques II (Transport & Distribution, Stabilité de Tension)
- **Problématique** : Analyser le transit de puissance, les pertes en ligne, la compensation réactive, les limites de stabilité de tension (courbe P-V et phénomène de blackout) et comparer les méthodes numériques de résolution de Load Flow (Gauss-Seidel vs Newton-Raphson).
- **Objectif** : Modéliser des réseaux multi-nœuds (2 bus, 3 bus, 7 bus) sous PowerWorld Simulator, simuler surcharge, coupure de ligne et effondrement de tension, puis implémenter et valider numériquement Gauss-Seidel et Newton-Raphson sous MATLAB.
- **Technologies et logiciels utilisés** : PowerWorld Simulator (`.pwb`, `.pwd`), MATLAB (`gs0`–`gs2`, `nr`–`nr2`), Excel (`donner_de_courbe_V(P).xlsx`), LaTeX.
- **Résultats obtenus** :
  - Tracé complet de la courbe de stabilité V(P) (de 0 MW jusqu'à la limite critique de 12 MW et blackout à 18 MW).
  - Réseau 3 bus (base 100 MVA) : convergence exacte validée entre MATLAB et PowerWorld (**V3 = 0,9051 pu ∠ −6,92°**, δ2 = +1,61°).
  - Démonstration comparative : **Newton-Raphson converge en 3 itérations** (convergence quadratique) contre **5 itérations pour Gauss-Seidel** (convergence linéaire).
- **Documents disponibles** : `Rapport de copmt rendu du TP1 et TP2_JABRANE_EL-AOULA.pdf` (43 p.), 12 cas PowerWorld `.pwb`/`.pwd`, 7 scripts MATLAB, `donner_de_courbe_V(P).xlsx`.
- **Captures d'écran disponibles** : 36 captures PowerWorld (`schema de flux de puissance.png`, `Blackout1.png`, `La limite de la puissance apparente a 12 MW.png`, paramétrages bus/générateurs/lignes, courbes V(P)).
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Très élevé** — compétences rares en analyse réseaux HT/MT et calcul numérique Load Flow.
- **Priorité Portfolio** : **P1 (Projet Phare)**

---

### Priorité P2 — Projets Techniques Solides (7 réalisations)

#### 7. Station Météorologique Connectée IoT sous ESP32 (Serveur Web Asynchrone, Capteurs & Stockage SD)
- **Type** : Académique — Mini-Projet Capteurs & Instrumentation (Hamza EL-AOULA, Ayoub JABRANE, Mohammed ELATTAR)
- **Semestre / Année** : S1 · 2024–2025
- **Matière / Domaine** : Systèmes Embarqués, IoT, Capteurs & Instrumentation
- **Problématique** : Concevoir un système embarqué autonome et connecté capable d'acquérir en continu la température, l'humidité et l'éclairement solaire, de les horodater de façon fiable même après coupure secteur, et de les diffuser en temps réel sur un tableau de bord web local.
- **Objectif** : Intégrer l'ESP32 avec les capteurs DHT22 (±0,5 °C, ±2 % HR), BH1750 (conversion lux → W/m²), horloge RTC DS3231 synchronisée NTP, carte SD (logs CSV quotidiens), écran LCD I2C 16×2 et serveur web asynchrone (`ESPAsyncWebServer` + Server-Sent Events `/events` + LittleFS).
- **Technologies et logiciels utilisés** : ESP32, Arduino IDE (C++), `ESPAsyncWebServer`, LittleFS, JSON/SSE, HTML/CSS/JavaScript, DHT22, BH1750, DS3231 RTC, SPI SD Card, I2C LCD, MATLAB (`TPialan_capteurs.m`).
- **Résultats obtenus** : Prototype physique complet monté en boîtier avec diagnostic automatique de déconnexion des capteurs, journalisation CSV toutes les 5 min (`20241220.csv`), affichage temps réel LCD + interface web réactive et synchronisation NTP.
- **Documents disponibles** : `Mini_projet_station_météorologique_capteurs.pdf` (32 p.), `GEER-C&I_capteurs.pptx` (21 slides), `version0.2.ino` (17,9 Ko), `index.html`, `logs.html`, `20241220.csv`.
- **Captures d'écran disponibles** : Photos du prototype final, schémas d'architecture, captures de l'interface web et LCD extraites du rapport et du PPTX.
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Élevé** — démonstration concrète de réalisation matérielle + embarqué ESP32 + web temps réel.
- **Priorité Portfolio** : **P2**

---

#### 8. Modélisation, Identification Expérimentale & Commande des Machines Électriques (MAS, MSAP & MSRB)
- **Type** : Académique — Recueil Global de Travaux Pratiques (Hamza EL-AOULA & Ayoub JABRANE, encadré par Pr. Abdelmounime El Magri)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Modélisation et Commande des Machines Électriques
- **Problématique** : Caractériser expérimentalement sur banc d'essai les paramètres électromécaniques de machines tournantes (MAS, MSAP) afin de bâtir et valider leurs modèles dynamiques dans le repère de Park (dq) et leur commande scalaire V/f.
- **Objectif** : Réaliser les essais expérimentaux (résistance statorique DC, essai à vide, rotor bloqué, ralentissement, démarrage progressif) sur une MAS 1,5 kW (230/400 V, 1440 tr/min), modéliser la MSRB et la MAS dans le repère de Park sous Simulink (autopilotage, onduleur MLI) et analyser la commande scalaire V/f (zones ≤ 50 Hz et défluxage 60–70 Hz).
- **Technologies et logiciels utilisés** : MATLAB / Simulink (`MSRB.slx`, `TP1_MSRB_autopilotage.slx`, `M_MAS_ONDULEUR.slx`, `Park.slx`, scripts `.m`), Banc d'essai machines électriques, Oscilloscope numérique, Metrix, LaTeX.
- **Résultats obtenus** :
  - Identification complète MAS 1,5 kW : p = 2, Rs = 1,11 Ω, Rr ≈ 1,00 Ω, Ls = 0,316 H, Lr = 0,300 H, Msr = 0,262 H, Lm = 0,359 H, σ = 0,276, J = 0,022 kg·m², F = 0,006 N·m·s/rad, Td = 4,679 N·m.
  - Validation du modèle de Park (dq) de la MSRB autopilotée : découplage flux (`isd`) / couple (`isq`) et reconstruction sinusoïdale triphasée (`isa, isb, isc`) déphasée de 120°.
  - Validation expérimentale des caractéristiques mécaniques C = f(n) en commande scalaire V/f constant.
- **Documents disponibles** : `rapport_global_v1.pdf` (46 p.), `CR_TP1_MSRB.pdf` (13 p., individuel Hamza EL-AOULA), `Rapport_TP_MARB.pdf` (6 p.), modèles `.slx` et scripts `.m`.
- **Captures d'écran disponibles** : 75+ photos réelles du banc d'essai (`La maquette.jpeg`, `Cablage de la machine.jpeg`, `Osilloscope numerique.jpeg`, `Plaque sigmalitique.jpeg`, `Courbe de la vitesse de la machine.jpeg`) + captures Simulink.
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Élevé** — allie manipulation laboratoire réelle et modélisation avancée MATLAB/Simulink.
- **Priorité Portfolio** : **P2**

---

#### 9. Écroulement de la Tension (Voltage Collapse) & Résilience des Réseaux HT — Cas du Black-out Ibérique 2025
- **Type** : Académique — Projet de Recherche (Groupe G-10 : Hamza EL-AOULA, Ayoub Jabrane, Ayoub Ait Mouhaouali, Bilal Mouffakir, Azeddine Zaraa ; encadré par Pr. Mohamed El Khaili)
- **Semestre / Année** : S3 · 2025–2026
- **Matière / Domaine** : Production, Transport d'Énergie Électrique & Protection des Réseaux HT
- **Problématique** : Pourquoi la forte pénétration d'énergies renouvelables interfacées par convertisseurs (faible inertie) et l'insuffisance de puissance réactive exposent-elles les réseaux HT modernes au phénomène d'écroulement de tension et aux black-outs en cascade ?
- **Objectif** : Analyser les mécanismes physiques et indicateurs de stabilité de tension, les dispositifs de protection (relais de sous-tension, délestage, FACTS/SVC/STATCOM, coordination), l'impact sur les équipements (transformateurs, moteurs asynchrones, VEND au Maroc) et conduire une étude de cas approfondie sur le black-out ibérique d'avril 2025 (mix 59 % PV, 12 % éolien, 25 GW) et la résilience du réseau marocain.
- **Technologies et logiciels utilisés** : Analyse de réseaux HT/THT (400 kV / 220 kV), Normes & rapports RTE/IEEE/ONEE, Recherche technique & synthèse LaTeX (33 références).
- **Résultats obtenus** : Rapport de recherche structuré de 50 pages analysant causes racines, mécanismes de protection, impacts techniques/économiques (VEND Maroc), qualité d'énergie (THD, déséquilibres) et recommandations de résilience (stockage BESS, PMU, inertie synthétique).
- **Documents disponibles** : `Écroulement de la Tension-G10 V3.pdf` (50 p.), `recherche khaili.docx`.
- **Captures d'écran disponibles** : Courbes P-V / Q-V, cartes d'interconnexions, graphes du mix ibérique et schémas de protection extraits du rapport.
- **Niveau de documentation** : **Excellent (5/5)**
- **Intérêt pour un recruteur** : **Élevé** — démontre une culture solide des enjeux réseaux HT, EnR et grid-code.
- **Priorité Portfolio** : **P2**

---

#### 10. Audit & Simulation d'Efficacité Énergétique d'un Logement Résidentiel à Marrakech
- **Type** : Académique — Projet Audit & Efficacité Énergétique (Hamza EL-AOULA, Redouane Naim, Ayoub Jabrane, Younes Haddada ; encadré par M. Mohamed El Khaili)
- **Semestre / Année** : S5 · 2026–2027
- **Matière / Domaine** : Audit et Efficacité Énergétique, Bilan de Puissance (UTE C 15-105)
- **Problématique** : Identifier les postes énergivores d'un appartement résidentiel à Marrakech et quantifier l'impact technique, financier et carbone d'actions combinées de maîtrise de l'énergie et de délestage.
- **Objectif** : Établir l'inventaire pièce par pièce (6 locaux), calculer le bilan de puissance normatif avec facteurs Ku et Ks (UTE C 15-105), modéliser la consommation mensuelle thermo-sensible (H = 0,18 kW/K, COP froid 3,2 / chaud 3,0) et évaluer des scénarios d'optimisation.
- **Technologies et logiciels utilisés** : Méthodologie Audit Énergétique, Guide UTE C 15-105, Modélisation thermique & tarifaire, PowerPoint.
- **Résultats obtenus** :
  - Bilan de puissance : **Pi = 20,0 kW → Pu = 11,2 kW → Ps = 6,46 kW** (S = 7,18 kVA, IB = 31,2 A en 230 V, calibre 32 A).
  - Référence : **4 718,8 kWh/an** (7 258,18 DH/an ; 2 806,8 kgCO₂e/an), dont 37,9 % en confort thermique/ECS.
  - Scénarios d'économies quantifiés : thermostat 26 °C (−113,7 kWh/an), détecteurs de présence (−38,0 kWh/an), thermostat programmable (−80,6 kWh/an), délestage chauffe-eau (**−17 % sur la pointe : 6,46 → 5,34 kW**).
  - Synthèse optimisée : **−1 526,3 kWh/an (−32,3 %)** et **2 289 DH/an** d'économies.
- **Documents disponibles** : `Simulation_Marrakech_GEER3_Bilan_Puissance.pptx` (28 slides). *(Note d'audit : les fichiers de l'Étude de Cas 2 TECHNO Maroc dans `TP\` sont corrompus/vides à 0 Ko sur `E:\` et donc signalés comme illisibles.)*
- **Captures d'écran disponibles** : Plan de l'appartement, bilans par local et graphiques comparatifs issus de la présentation.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Élevé** — compétences directes en audit énergétique, Ku/Ks et efficacité énergétique.
- **Priorité Portfolio** : **P2**

---

#### 11. Conception & Programmation API par Blocs sous Siemens TIA Portal V18 et PLCSIM
- **Type** : Académique — Travaux Dirigés Supervision & Industrie 4.0 (Hamza EL-AOULA, Ayoub Jabrane, Redouane Naim, Youness Moutaouakil ; encadré par Prof. A. Mansouri)
- **Semestre / Année** : S5 · 2026–2027
- **Matière / Domaine** : Supervision et Industrie 4.0, Automates Siemens TIA Portal
- **Problématique** : Configurer l'architecture matérielle d'un châssis automate Siemens sous TIA Portal V18 et vérifier par simulation PLCSIM le comportement sécuritaire des blocs logigrammes (FBD), bascules RS/SR (conflit de commande), compteurs et temporisateurs.
- **Objectif** : Maîtriser le workflow complet TIA Portal V18 : configuration matérielle CPU/modules E/S, table des mnémoniques, synthèse en langage Logigramme (FBD), analyse critique de priorité d'arrêt (bascule SR vs RS en sécurité machine), comptage événementiel et temporisation d'impulsion.
- **Technologies et logiciels utilisés** : Siemens TIA Portal V18 (`.ap18`), PLCSIM, Langage Logigramme (FBD / IEC 61131-3), LaTeX.
- **Résultats obtenus** : Projet TIA Portal V18 complet et rapport technique de 14 pages avec validation dynamique en ligne sous PLCSIM de l'ensemble des tables de vérité et comportements sécuritaires. *(Note : le rapport TP2 WebServer S7-1200 est présent à 0 Ko sur `E:\` et donc exclu des livrables publiés.)*
- **Documents disponibles** : `Rapport_TD1_Supervision.pdf` (14 p.), projet natif `TD1_PARTE1_Mansouri.ap18`.
- **Captures d'écran disponibles** : 8 captures TIA Portal / PLCSIM extraites du rapport (châssis matériel, table variables, simulations FBD, RS/SR, compteur, temporisateur).
- **Niveau de documentation** : **Très bon (4/5)**
- **Intérêt pour un recruteur** : **Élevé** — TIA Portal V18 est le standard industriel actuel chez Siemens.
- **Priorité Portfolio** : **P2**

---

#### 12. Automatisation d'une Chaîne de Conditionnement de Yaourt (GRAFCET, STEP 7 LAD & GRAPH)
- **Type** : Académique — TP Automatismes Industriels (binôme : Hamza EL-AOULA & Ayoub JABRANE, encadré par M. Hicham Zaggaf)
- **Semestre / Année** : S3 · 2024–2025
- **Matière / Domaine** : Systèmes Automatisés Industriels
- **Problématique** : Modéliser et programmer le cycle séquentiel d'une machine industrielle de conditionnement (thermoformage, dosage/remplissage, scellage film aluminisé, découpage) en modes cycle par cycle et cycle continu.
- **Objectif** : Élaborer les GRAFCETs (PO, PC, API), établir les équations d'activation/désactivation, adresser les E/S et implanter la commande sous Siemens STEP 7 Professional en langages LAD et S7-GRAPH.
- **Technologies et logiciels utilisés** : Siemens STEP 7 Professional, LADDER (LAD), S7-GRAPH, PLCSIM, GRAFCET.
- **Résultats obtenus** : Validation complète en simulation des deux modes de marche (cycle/cycle et continu) documentée sur 17 pages.
- **Documents disponibles** : `Rapport_TP1_JABRANE_EL-AOULA  .pdf` (17 p.), `TP1_SAI_GEER2.pdf`.
- **Captures d'écran disponibles** : GRAFCETs PO/PC/API et réseaux LAD/GRAPH extraits du rapport.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Moyen à élevé** — renforce la crédibilité en automatisme STEP 7.
- **Priorité Portfolio** : **P2**

---

#### 13. Identification et Régulation PI d'un Système Hydraulique à Deux Réservoirs (Profilab & MATLAB/Simulink)
- **Type** : Académique — TP Identification & Régulation (Hamza EL-AOULA, Nouhaila Farouh, Taha Elansari, Ismail El Messaoudi ; encadré par Pr. Chakir)
- **Semestre / Année** : S2 · 2024–2025
- **Matière / Domaine** : Régulation et Identification des Systèmes
- **Problématique** : Identifier le modèle dynamique réel d'un procédé industriel à deux réservoirs (système Ferma) et éliminer l'erreur statique résiduelle (8 %) ainsi que la sensibilité aux perturbations (fuites).
- **Objectif** : Acquérir la réponse expérimentale via Profilab, identifier la fonction de transfert, synthétiser et optimiser un correcteur PI sous MATLAB/Simulink, puis valider expérimentalement les gains sur la maquette.
- **Technologies et logiciels utilisés** : MATLAB / Simulink, Profilab, Banc didactique Ferma (deux réservoirs), Correcteurs P et PI.
- **Résultats obtenus** : Optimisation du correcteur PI (**Kp = 0,85**, **Ti = 35 s**) permettant de réduire l'erreur statique de **8 % (P seul) à 0 % (PI)** avec rejet actif des perturbations et concordance théorie/expérimentation.
- **Documents disponibles** : `Rapport_NOUHAILA FAROUH_TAHA ELANSARI_HAMZA EL- AOULA_ISMAIL EL MESSAOUDI.pdf` (17 p.).
- **Captures d'écran disponibles** : Schémas Profilab, modèles Simulink et courbes comparatives avant/après correction extraites du rapport.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Moyen à élevé** — prouve la maîtrise pratique de l'automatique et du réglage PID/PI.
- **Priorité Portfolio** : **P2**

---

### Priorité P3 — Projets Complémentaires & Archive Technique (7 réalisations)

#### 14. Conception de Circuits Logiques Combinatoires et Additionneur 4 Bits Structurel en VHDL
- **Type** : Académique — TP Individuel (Hamza EL-AOULA, encadré par M. Sadik)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Bases des Systèmes Embarqués (Électronique Numérique / FPGA)
- **Problématique** : Modéliser, structurer hiérarchiquement et vérifier par simulation chronogramme des circuits numériques combinatoires en langage de description matériel VHDL.
- **Objectif** : Implémenter portes logiques, synthèse en portes NAND universelles, MUX 4→1, MUX 8→1 hiérarchique, additionneur complet 1 bit et additionneur 4 bits structurel (`design.vhd` + `testbench.vhd`) simulés sur EDA Playground.
- **Technologies et logiciels utilisés** : VHDL, EDA Playground (GHDL / EPWave), LaTeX.
- **Résultats obtenus** : 28 pages de rapport individuel avec l'ensemble des codes VHDL, testbenches et 11 chronogrammes validant chaque table de vérité.
- **Documents disponibles** : `VHDL_TP1.pdf` (28 p.), `VHDL_TP1.tex`.
- **Captures d'écran disponibles** : 11 PNG nets (`Additionneur 4 bits structurel.png`, `Multiplexeur 8 vers 1 avec des MUX 4 vers 1.png`, `MUX 4 vers 1.png`, `eda_playground.png`, etc.).
- **Niveau de documentation** : **Très bon (4,5/5)**
- **Intérêt pour un recruteur** : **Moyen** — atout appréciable pour les profils embarqués/hardware.
- **Priorité Portfolio** : **P3**

---

#### 15. Programmation & Simulation Bas Niveau en Assembleur AVR (ATmega328P) sous Microchip Studio
- **Type** : Académique — TP Microcontrôleurs & DSP (Hamza EL-AOULA, Ayoub Jabrane, Mohamed El Bourakkadi ; encadrée par Mme Oumaima Aniber)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Microcontrôleurs et DSP (Systèmes Embarqués Bas Niveau)
- **Problématique** : Manipuler directement l'architecture interne, les registres d'adressage indirect 16 bits (X, Y, Z) et les drapeaux SREG du microcontrôleur ATmega328P en assembleur AVR.
- **Objectif** : Concevoir organigrammes et 7 programmes assembleur (copie mémoire directe/inversée, calcul de longueur, suppression par décalage, comptage de signes, recherche min/max) et vérifier les registres/SRAM sous Microchip Studio.
- **Technologies et logiciels utilisés** : Assembleur AVR, Microchip Studio, ATmega328P, LaTeX.
- **Résultats obtenus** : Rapport de 26 pages avec organigrammes, codes `.asm` commentés et captures mémoire/registres validées.
- **Documents disponibles** : `rapport_tp.pdf` (26 p.), `ex4.asm`, `ex5.asm`.
- **Captures d'écran disponibles** : Captures Microchip Studio (`Capture d'écran 2026-04-26 202049.png`, `Capture d'écran 2026-04-27 012937.png`) + captures du rapport.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Moyen** — rigueur bas niveau sur microcontrôleurs.
- **Priorité Portfolio** : **P3**

---

#### 16. Architecture & Outils CLI ROS 2 Jazzy (Nodes, Topics, Services, Actions & ros2 bag)
- **Type** : Académique — TP Robotique (Hamza EL-AOULA, Abdellah El-Ouarabi, Othmane Khouden, Ayoub Jabrane)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Manipulation et Commande des Robots (Robotique Logicielle)
- **Problématique** : Maîtriser l'architecture distribuée middleware de ROS 2 Jazzy pour l'orchestration, le remapping et l'enregistrement/relecture de systèmes robotisés.
- **Objectif** : Déployer et analyser nœuds, topics, services, paramètres, actions, `rqt_graph`, packages Python/launch files et relecture de flux via `ros2 bag` sur Turtlesim.
- **Technologies et logiciels utilisés** : ROS 2 Jazzy, Linux/CLI, Python, `rqt_graph`, `turtlesim`, `ros2 bag`, LaTeX.
- **Résultats obtenus** : Compte rendu exhaustif de 59 pages (64 figures) validant la communication distribuée et la relecture de services par `ros2 bag play`.
- **Documents disponibles** : `Compte_Rendu_Final2.pdf` (59 p.), `Partie_1_TP_Ros2.zip`, `Partie_4_et_6.zip`.
- **Captures d'écran disponibles** : 64 captures ROS 2 / rqt / terminaux intégrées au rapport et archives.
- **Niveau de documentation** : **Très bon (4,5/5)**
- **Intérêt pour un recruteur** : **Moyen** — ouverture Industrie 4.0 / robotique moderne.
- **Priorité Portfolio** : **P3**

---

#### 17. Programmation Hors-Ligne de Robots Industriels ABB (RobotStudio & Langage RAPID)
- **Type** : Académique — TP & Cellules de Simulation (module Modélisation des Robots, Pr. A. Bahani)
- **Semestre / Année** : S4 · 2025–2026
- **Matière / Domaine** : Modélisation et Programmation des Robots Industriels
- **Problématique** : Concevoir et valider hors ligne (OLP) des trajectoires industrielles (soudage circulaire et prismatique, manipulation, dépalettisation) avant déploiement sur robot physique ABB.
- **Objectif** : Créer des stations virtuelles sous ABB RobotStudio (`.rsstn` / `.rsproj`) et programmer des trajectoires paramétrées (`MoveJ`, `MoveL`, `Offs`) en langage RAPID (`Module1.mod`).
- **Technologies et logiciels utilisés** : ABB RobotStudio, Langage RAPID (`.mod`), Robot ABB IRB, Contrôleur virtuel RobotWare.
- **Résultats obtenus** : Plusieurs stations fonctionnelles (`soudage_prismatique.rsstn`, `mouvement_robot.rsstn`, `TP1_ROBOT.rsstn`, `MINI PROJET_1.rsstn`), routine RAPID d'interpolation circulaire à 36 segments (`STEP 10`, torche `AW_Gun`) et 3 vidéos de simulation. *(Note : aucun rapport PDF étudiant finalisé trouvé sur `E:\`, uniquement les stations, le code RAPID, les captures et vidéos.)*
- **Documents disponibles** : `Module1.mod`, stations `.rsstn`, `Project1_1.rsproj`, vidéos `.mp4`.
- **Captures d'écran disponibles** : `RobotStudio 4-16_3.png`, `RobotStudio 4-16_4.jpeg`, `Preview.png`, `1.jpeg`.
- **Niveau de documentation** : **Moyen (3/5)** *(code, stations & captures sans rapport rédigé)*
- **Intérêt pour un recruteur** : **Moyen** — atout pour les environnements industriels automatisés.
- **Priorité Portfolio** : **P3**

---

#### 18. Étude Analytique et Simulation de Convertisseurs Statiques AC/DC & DC/DC
- **Type** : Académique — Devoir Libre d'Électronique de Puissance (Hamza EL-AOULA, Samira Naisser, Zineb Razzak ; module Pr. Choukri)
- **Semestre / Année** : S2 · 2024–2025
- **Matière / Domaine** : Électronique de Puissance (Conversion AC/DC & DC/DC)
- **Problématique** : Analyser les formes d'ondes, intervalles de conduction, contraintes composants et performances des montages redresseurs triphasés (P3 cathodes/anodes communes, pont PD3) et convertisseurs statiques.
- **Objectif** : Établir les calculs complets (tension moyenne/efficace, courants diodes, ondulations) pour un réseau triphasé 230 V / 10 A et tracer les allures caractéristiques.
- **Technologies et logiciels utilisés** : Électronique de puissance (redresseurs P3/PD3, hacheurs), Calculs analytiques et tracés de formes d'ondes.
- **Résultats obtenus** : Dossier technique complet de 28 pages couvrant redressement triphasé P3/PD3 et exercices de conversion statique.
- **Documents disponibles** : `Devoir_libre_Choukri.pdf` (28 p.).
- **Captures d'écran disponibles** : Schémas de montages et chronogrammes extraits du rapport.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Modéré** — socle fondamental en électronique de puissance.
- **Priorité Portfolio** : **P3**

---

#### 19. Traitement Numérique du Signal et Filtrage Discret sous MATLAB / Simulink
- **Type** : Académique — TP Traitement Numérique du Signal (Hamza EL-AOULA, Ayoub Jabrane, Bilal Moufakkir, Azeddine Zaraa)
- **Semestre / Année** : S2 · 2024–2025
- **Matière / Domaine** : Traitement Numérique du Signal (TNS)
- **Problématique** : Modéliser, discrétiser et filtrer des signaux numériques en validant l'équivalence entre calcul analytique, programmation MATLAB et simulation temps-discret Simulink.
- **Objectif** : Générer des signaux discrets élémentaires, étudier 6 réponses impulsionnelles `h[n]`, implémenter le filtrage par fonction `filter` sous MATLAB puis par bloc `Discrete Filter` sous Simulink.
- **Technologies et logiciels utilisés** : MATLAB, Simulink (`Discrete Filter`).
- **Résultats obtenus** : Compte rendu de 33 pages validant la concordance calcul manuel / MATLAB / Simulink et la stabilisation des filtres numériques.
- **Documents disponibles** : `Traitement numérique du signal[1].pdf` (33 p.).
- **Captures d'écran disponibles** : Scripts MATLAB, graphes de signaux discrets et schémas Simulink extraits du PDF.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Modéré** — socle scientifique MATLAB/Simulink.
- **Priorité Portfolio** : **P3**

---

#### 20. Étude Cinématique d'un Pont Roulant Industriel
- **Type** : Académique — Projet Mécanique des Solides (Groupe 2 GEER-1 incluant Hamza EL-AOULA, encadré par M. Achouyab)
- **Semestre / Année** : S1 · 2024–2025
- **Matière / Domaine** : Mécanique des Solides & Systèmes de Levage Industriels
- **Problématique** : Modéliser les mouvements couplés (translation pont/chariot et levage palan) d'un pont roulant industriel afin d'analyser trajectoires, vitesses et stabilité des charges.
- **Objectif** : Conduire l'analyse fonctionnelle et l'étude cinématique complète du système de levage et identifier les paramètres limitant les oscillations de charge.
- **Technologies et logiciels utilisés** : Modélisation cinématique, Calcul mécanique, Word/PowerPoint.
- **Résultats obtenus** : Rapport de 34 pages + présentation de soutenance détaillant les lois de mouvement et recommandations de conception et sécurité.
- **Documents disponibles** : `MS-RAPPORT_V2_mec_sol.docx.pdf` (34 p.), `Presentation_Projet_Groupe_2_mec_sol.pptx`.
- **Captures d'écran disponibles** : Schémas cinématiques et figures du rapport.
- **Niveau de documentation** : **Bon (4/5)**
- **Intérêt pour un recruteur** : **Modéré** — culture électromécanique industrielle.
- **Priorité Portfolio** : **P3**

---

## 3. Certifications Vérifiées sur `E:\`

Localisation : `E:\Session S3\English\certification\`
1. **ISO 50001:2018 — Energy Management System Awareness** — Délivré le 12/01/2026 (valide jusqu'au 12/01/2027, ID `i6jtchypuq`).
2. **MATLAB Onramp** — MathWorks (100 % complété, 16/11/2025).
3. **Networking Basics** — Cisco Networking Academy (18/11/2025).
4. **EF SET English Certificate — Niveau B2 Upper Intermediate** (Score global 58/100 : Reading C2 78, Writing B2 59, Listening B2 58, 15/01/2026, lien vérifiable `cert.efset.org/2VQh4w`).

---

## 4. Travaux & Fichiers Écartés, Doublons et Fichiers Illisibles / Vides (Transparence Totale)

### A. Fichiers vides (0 octet) ou illisibles détectés sur `E:\` (vraisemblablement liés à la saturation du disque `E:\` — 573 Ko libres)
- `Session S5\05 - Audit et Efficacite Energetique\TP\Rapport_Etude_de_Cas_2_TECHNO_Maroc_Groupe4_GEER3.pdf` (**0 Ko**)
- `Session S5\05 - Audit et Efficacite Energetique\TP\Rapport_Etude_de_Cas_2_TECHNO_Maroc_Groupe4_V2.pdf` (**0 Ko**)
- `Session S5\05 - Audit et Efficacite Energetique\TP\Calculs_Audit_Energetique_Etude_de_Cas_2_TECHNO_Maroc_Groupe4_GEER3.xlsx` (**0 Ko**)
- `Session S5\05 - Audit et Efficacite Energetique\TP\Presentation_Etude_de_Cas_2_TECHNO_Maroc_Groupe4_GEER3.pptx` (**0 Ko**)
- `Session S5\09 - Supervision et Industrie 4.0\TP\Rapport_TP2_WebServer_S7_1200_GEER3.pdf` (**0 Ko**)
- `Session S3\English\EF SET Certificate.pdf` (**0 Ko** — exemplaire valide de 83 Ko retrouvé dans `Session S3\English\certification\`)
- `Session S5\07 - Qualite de l'Energie et CEM\Cours\Cours_Complet_Qualite_Energie.pdf`, `Résumé Choukri Scan .pdf`, `exam choukri.pdf` (**0 Ko**)
- `Session S5\09 - Supervision et Industrie 4.0\Cours\Supervision_Industrielle-GECSI2-a.pdf` (**0 Ko**)
- `Session S1\...\thermo\Chap1-Thermo-ER1.pdf`, `Chap2-Rappel-Math-ER1.pdf` (**0 Ko**)
- 3 fichiers à chemin dépassant MAX_PATH Windows dans `Session S1\...\programation_c\` et `Systemes_a_microprocesseurs\` (`APznza...pdf`, statut `ERR` à la lecture des métadonnées).

### B. Fichiers de tiers / autres étudiants écartés volontairement (non attribués à Hamza EL-AOULA)
- `Session S3\English\projet-dimensionnement_installation _pompage.rar` → Rapport rédigé par **TOURI Hajar & BENGRINE Hicham (2023–2024)** (document de référence d'une promotion antérieure).
- `Session S3\English\Mini Projet_MENDOR HAMZA__MOURTADI ZAKARIA ET.rar` → Travail de **Mendor Hamza & Mourtadi Zakaria**.
- `Session S1\...\TP_programation_C_S1.pdf` → Rédigé par **Jabrane Ayoub & Zaraa Azeddine**.
- `Session S1\...\Compte rendu de TP_microproc_s1_V2.pdf` et `TP-CM/CP_JABRANE_Ayoub...` → Rédigés par **Jabrane Ayoub** seul.
- `Session S3\Systèmes automatisés industriels\TP\CR TP1 (DOUADI et NADIR).pdf`, `TP3_DOUADI et NADIR GECSI2.pdf`, `CR TP _DOUADI_Abdelmoutalib_GECSI.pdf` → Travaux d'autres binômes.
- `Session S4\Microcontrôleurs et DSP\TP-1&2-68HC11_MOUJAHID  ZAKARIA.zip` → Travail de **Moujahid Zakaria & Laamiri**.
- `Session S4\Modélisation et Commande des Machines Électriques\TP\Abdelmoutalib_ENSET.rar`, `CR_NACIRI.ZIAD-1.docx`, `MOUJAHID&EL AMIRI.pdf` → Références de tiers.

### C. Travaux non techniques ou exercices ponctuels non retenus comme projets principaux
- `Session S5\02 - Entrepreneuriat et Leadership\Exercices\Groupe_..._DiagnosticTerrain.pdf` (*StageLink ENSET* — diagnostic terrain en communication entrepreneuriale, 6 p.) : mentionnable comme activité transversale / leadership mais non classé comme projet d'ingénierie électrique.
- `Session S4\Francais_communication\EL-AOULA_JABRANE_Intelligence_Emotionnelle - Copie.pdf` : exposé de communication.
- Énoncés seuls sans compte rendu rédigé de Hamza (S5 Éolien `TP PMSG+MPPT.pdf`, S5 PV `TP N1 model du PV.pdf` + `Tableau_mesures_v2.xlsx`, S4 ML/DL notebooks de cours) : exploités uniquement pour attester des connaissances académiques dans la section Compétences.
