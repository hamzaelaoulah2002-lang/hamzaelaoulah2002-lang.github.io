# Audit Complet du Portfolio — Hamza EL-AOULA

**Date d'audit :** Décembre 2026  
**Workspace :** `c:\Users\EL AOULA Hamza\Documents\Portfolio_siteweb`  
**Source auditée (lecture seule strictement respectée) :** Disque `E:\` (aucun fichier original déplacé, renommé, modifié ou supprimé).

---

## 1. Dossiers analysés sur le disque `E:\`

L'indexation complète du disque `E:\` (2 277 fichiers, 3,99 Go occupés sur une partition presque saturée avec seulement 573 Ko libres) a couvert l'ensemble de l'arborescence académique et professionnelle :

| Dossier racine | Semestre / Période | Contenu principal analysé |
| :--- | :--- | :--- |
| `E:\Session S1` | Semestre 1 (2024–2025) | Mini-projet Station Météo ESP32, Cinématique Pont Roulant, cours/TP initiaux |
| `E:\Session S2` | Semestre 2 (2025) | Régulation PI 2 réservoirs, Convertisseurs AC-DC/DC-DC, Traitement Numérique du Signal |
| `E:\Session S3` | Semestre 3 (2025–2026) | Convertisseur Boost 12V→48V (Simulink, Proteus, KiCad, Fusion 360), Remplisseuse S7-300 (STEP 7, FluidSIM), Conditionnement Yaourt, Écroulement de tension HT |
| `E:\Session S4` | Semestre 4 (2026) | Micro-réseau intelligent Zénata Eco City (PVsyst, HOMER Pro, V2G, Python EMS/Blockchain, AutoCAD, Blender), Load Flow PowerWorld & MATLAB, Machines Électriques (MAS/MSAP/MSRB Park dq + banc labo), VHDL, Assembleur AVR, ROS 2, ABB RobotStudio, CV LaTeX (`cv.tex` + `mon.png`), Certifications PDF, fiche luminaire DIALux |
| `E:\Session S5` | Semestre 5 (2026) | Smart Meter bidirectionnel & délestage sélectif (v9.4 + Simscape `.slx`), Audit énergétique Marrakech (UTE C 15-105), Supervision TIA Portal V18 (`.ap18`), TP éolien/PV, archives stage GREENTHERM |
| Archives `.rar` / `.zip` | Multi-semestres | Inspection complète des archives pour vérifier les auteurs et le contenu technique (exclusion stricte des dossiers de tiers) |

---

## 2. Projets retrouvés & sélectionnés (20 projets vérifiés + 4 certifications)

Chaque projet publié dans le site est **100 % appuyé par des fichiers réels** retrouvés sur `E:\` et détaillés dans `PROJECT_INVENTORY.md`.

### Priorité P1 — 6 projets phares (mise en avant en page d'accueil)
1. **Micro-Réseau Intelligent Communautaire — Zénata Eco City** (`microgrid-zenata`, S4) : 1 388,75 kWc PV, 2 360 MWh/an (PVsyst), 176 batteries Dyness, V2G/G2V, optimisation HOMER Pro (CAPEX 6,18 M DH, NPC 10,8 M DH), EMS/P2P/Blockchain Python (−67,42 % facture, SSR 57,89 %), plans AutoCAD `.dwg` signés `EL-AOULA Hamza`, maquette 3D Blender, rapport 115 pages.
2. **Centrale Photovoltaïque Hybride 37,76 kWc — Light Mall (Stage GREENTHERM)** (`pv-hybride-light-mall`, Stage Pro 28/07–25/08/2025) : 64 panneaux Jinko 590 Wc, 2×20 kW Deye, 32,8 kWh Li-ion, PVsyst 71,7 MWh/an (PR 89,8 %), AutoCAD Electrical, 387 920 MAD, ROI 4,4 ans, −38,8 t CO₂/an, rapports FR (60 p.) + EN (56 p.) + synthèse + présentation 30 slides.
3. **Convertisseur DC-DC Boost Solaire 12V→48V (30 W) & MPPT P&O** (`convertisseur-boost-12v-48v`, S3) : Simulink CCM + MPPT P&O, co-simulation Proteus Arduino Uno PID 31 kHz vs NE555, étude thermique IRLZ44N, PCB 2 couches KiCad, boîtier ventilé Fusion 360, rapport 78 pages.
4. **Smart Meter Bidirectionnel & Délestage Sélectif pour Micro-Réseau Domestique** (`smart-meter-bidirectionnel`, S5) : 3 kWc PV + 5,12 kWh LiFePO4 (autonomie P1 de 26,5 h), mesure 4 quadrants CEI 62053 / IEEE 1547, délestage sélectif 3 niveaux < 100 ms, cahier des charges v9.4 (21 p.) + modèle `Smart_Meter_Maison.slx`.
5. **Automatisation d'une Machine Remplisseuse-Boucheuse — Siemens S7-300** (`automatisation-remplisseuse-s7-300`, S3) : 9 GRAFCETs hiérarchisés, CPU 314C-2DP sous STEP 7 LADDER, validation croisée PLCSIM + Festo FluidSIM.
6. **Calcul de Flux de Puissance (Load Flow) & Stabilité — PowerWorld & MATLAB** (`powerworld-load-flow`, S4) : 12 cas PowerWorld `.pwb` (2 à 7 bus), 7 scripts MATLAB, comparaison Gauss-Seidel (5 itér.) vs Newton-Raphson (3 itér.), courbes V(P) et point de black-out, rapport 43 pages.

### Priorité P2 — 7 projets techniques intermédiaires
7. **Station Météorologique Connectée sur ESP32** (`station-meteo-esp32`, S1) — prototype matériel réel, ESPAsyncWebServer/SSE, DHT22/BH1750/DS3231/SD/LCD, rapport 32 p.
8. **Modélisation (Park dq), Identification & Commande de Machines Électriques** (`machines-electriques-park`, S4) — MAS 1,5 kW (banc labo), MSAP, MSRB, commande V/f, 65 p.
9. **Écroulement de Tension sur Réseaux HT & Étude du Black-out Ibérique 2025** (`ecroulement-tension-ht`, S3) — 50 p.
10. **Audit & Simulation Énergétique d'un Bâtiment Tertiaire à Marrakech** (`audit-energetique-marrakech`, S5) — UTE C 15-105 (Ku/Ks), 20 kW → 6,46 kW Ps, −32,3 % consommation, 28 slides.
11. **Supervision & Programmation API sous Siemens TIA Portal V18** (`supervision-tia-portal-v18`, S5) — Logigramme FBD, bascules RS/SR, PLCSIM, archive `.ap18`, rapport 14 p.
12. **Automatisation d'une Chaîne de Conditionnement de Yaourt — STEP 7** (`chaine-conditionnement-yaourt`, S3) — LAD & S7-GRAPH, rapport 17 p.
13. **Modélisation & Régulation PI d'un Système à Deux Réservoirs** (`regulation-deux-reservoirs-pi`, S2) — Profilab + Simulink, Kp = 0,85, Ti = 35 s, erreur statique 8 % → 0 %, rapport 17 p.

### Priorité P3 — 7 projets archives académiques
14. **Circuits Combinatoires & Testbenches en VHDL** (`logique-combinatoire-vhdl`, S4, 28 p.)
15. **Programmation Bas Niveau en Assembleur AVR (ATmega328P)** (`assembleur-avr-atmega328p`, S4, 26 p.)
16. **Architecture Robotique Distribuée sous ROS 2 Jazzy** (`ros2-jazzy-cli`, S4, 59 p.)
17. **Cellules Robotiques Industrielles ABB RobotStudio (RAPID)** (`robotstudio-abb-rapid`, S4, station `.rsstn` + code `Module1.mod`, sans rapport PDF)
18. **Convertisseurs Statiques AC-DC (P3/PD3) & DC-DC** (`convertisseurs-acdc-dcdc`, S2, 28 p.)
19. **Traitement Numérique du Signal (FFT & Filtres) sous MATLAB** (`traitement-numerique-signal`, S2, 33 p.)
20. **Étude Cinématique & Mécanique d'un Pont Roulant Industriel** (`pont-roulant-cinematique`, S1, 34 p.)

### 4 Certifications vérifiées (intégrées avec prévisualisation PDF)
- **ISO 50001:2018** — Energy Management System Awareness (12/01/2026, ID `i6jtchypuq`)
- **MATLAB Onramp** — 100 % Completion (MathWorks, 16/11/2025)
- **Networking Basics** — Cisco Networking Academy (18/11/2025)
- **EF SET English Certificate** — B2 Upper Intermediate (58/100, 15/01/2026, vérifiable sur `https://cert.efset.org/2VQh4w`)

---

## 3. Éléments non documentés, fichiers illisibles (0 Ko) et exclusions vérifiées

Par souci absolu d'intégrité technique, aucun élément manquant n'a été fabriqué :

1. **Dossiers professionnels absents en version complète sur `E:\` :**
   - **GETB Ingénierie (PFA Villa CFO/CFA — Caneco BT, AutoCAD, DIALux evo)** : seul un export luminaire DIALux (`dx_luminaire_Knzkuw6MRdG1qTOUnjL5CA.pdf`, daté du 14/07/2026) a été retrouvé dans `E:\Session S4`. L'expérience figure dans la section *Expériences Professionnelles* strictement avec les éléments confirmés par l'utilisateur (sans inventer de calculs, plans ou PDF manquants).
   - **SEPIIA SARL (Stages 2023 & 2024)** : aucun rapport PDF sur `E:\`, mais missions recoupées et vérifiées via le CV source LaTeX de Hamza (`cv.tex` en S4).
   - **MQTT / Node-RED & Boost piloté par ESP32** : aucun fichier correspondant retrouvé sur `E:\` (le Boost 12V→48V est piloté par Arduino Uno PID / NE555, et l'ESP32 est utilisé dans la Station Météo S1). Non ajoutés ni inventés.
2. **Fichiers corrompus / 0 octet sur `E:\` (partition saturée à 573 Ko libres) :**
   - `E:\Session S5\Audit énergétique\...` : dossiers *TECHNO Maroc* (PDF, XLSX, PPTX à 0 Ko — illisibles).
   - `E:\Session S5\...\Rapport_TP2_WebServer_S7_1200_GEER3.pdf` (0 Ko — illisible).
   - Plusieurs supports de cours S5 à 0 Ko signalés explicitement dans `PROJECT_INVENTORY.md`.
3. **Travaux appartenant à des tiers exclus après inspection :**
   - `projet-dimensionnement_installation _pompage.rar` (TOURI Hajar & BENGRINE Hicham), `Mini Projet_MENDOR HAMZA__MOURTADI ZAKARIA ET.rar`, `TP_programation_C_S1.pdf` (Jabrane & Zaraa), `Abdelmoutalib_ENSET.rar`, `MOUJAHID ZAKARIA`, `DOUADI et NADIR`, `CR_NACIRI.ZIAD-1.docx`.

---

## 4. Fonctionnalités terminées

- **Identité & Design Premium ("WOW")** : palette blanc / bleu professionnel / bleu nuit / gris clair, grille blueprint architecturale + traces unifilaires animées sur le Hero, bibliothèque de **29 icônes vectorielles métier & marques** (`TechIcons.tsx` : PVsyst, HOMER Pro, AutoCAD, Caneco BT, DIALux evo, MATLAB/Simulink, PowerWorld, STEP 7, TIA Portal, FluidSIM, KiCad, Proteus, Fusion 360, Blender, ESP32, Arduino, VHDL, ROS 2, ABB RobotStudio, Python, Excel, LaTeX, LinkedIn, GitHub, WhatsApp), dock interactif de 20 logiciels, compteurs KPI animés, mode clair/sombre persistant, barre de progression de lecture, bouton retour en haut, favicon vectoriel `HE`, métadonnées SEO & OpenGraph.
- **Intégration des dépôts GitHub existants vérifiés** : liens directs « Dépôt GitHub » reliés aux 5 dépôts publics vérifiés de `hamzaelaoulah2002-lang` (`zenata-smart-microgrid-200-homes`, `pv-hybrid-storage-engineering`, `dc-dc-boost-converter-12v-48v`, `EL-AOULA-Hamza`, `getb-cfo-cfa-electrical-design`).
- **CI/CD GitHub Pages intégré** : workflow `.github/workflows/deploy-pages.yml` + génération automatique de `dist/404.html` et `dist/.nojekyll` dans `vite.config.ts`.
- **Accueil & Indicateurs vérifiés** : Hero avec portrait réel, badge de disponibilité PFE Février 2027, bandeau KPI calculé dynamiquement sans gonflage (**20** projets, **12** domaines, **23** logiciels/outils canoniques vérifiés, **3** entreprises, **4** certifications).
- **À propos, Formation & Certifications** : timeline académique interactive (Bac STE → DUT EST Essaouira → Cycle Ingénieur ENSET Mohammedia → Objectif PFE 2027) + visionneuse PDF des 4 certificats.
- **Matrice de compétences honnête** : 7 catégories distinguant clairement *Pratiqué en projet & stage*, *Utilisé en projets académiques & TP* et *Connaissances académiques*, avec liens directs filtrant la bibliothèque de projets.
- **Bibliothèque de projets (`/projects`)** : recherche instantanée insensible aux accents, modale de recherche globale (`Ctrl+K`), filtres par priorité (P1/P2/P3), semestre, domaine et logiciel, 4 modes de tri, affichage **Grille / Liste** et densité **Confortable / Compact**.
- **Fiches détaillées individuelles (`/projects/:slug`)** : contexte, problématique, objectifs, architecture, méthodologie, outils, calculs & dimensionnements, résultats chiffrés, difficultés/solutions, galerie interactive avec **Lightbox zoomable**, visionneuse **PDF intégrée** + téléchargement direct, bouton de partage et navigation Projet Précédent / Suivant.
- **Expériences & CV Google Drive** : timeline GETB Ingénierie / GREENTHERM / SEPIIA SARL ; section CV intégrant le lien Google Drive vérifié (prévisualisation iframe, ouverture nouvel onglet et téléchargement PDF direct).
- **Contact & QR Codes** : liens Email, LinkedIn, GitHub, WhatsApp, copie rapide d'email, **QR code Portfolio**, **QR code Contact vCard 3.0**, formulaire avec validation complète, anti-spam honeypot, préparation `mailto:` structurée (transparence totale sur le caractère statique sans serveur tiers) + copie du message en 1 clic.
- **Page 404 personnalisée** : redirection fluide vers l'accueil ou la bibliothèque de projets.

---

## 5. Tests réalisés & résultats vérifiés

| Vérification | Outil / Méthode | Résultat |
| :--- | :--- | :--- |
| Compilation TypeScript stricte | `npm.cmd run lint` (`tsc --noEmit`) | **PASS** — 0 erreur |
| Build de production optimisé | `npm.cmd run build` (`tsc -b && vite build`) | **PASS** — 6,06 s, bundle découpé (`index.css` 6,85 Ko gzip, `index.js` 65,06 Ko gzip) |
| Intégrité données, médias & PDF | `npm.cmd test` (`vitest run`, `portfolio.test.ts`) | **PASS — 9/9 tests réussis** (104 images + 29 documents vérifiés présents et > 0 octet dans `public/`, unicité des IDs/slugs, tous les filtres SkillsMatrix retournent ≥ 1 projet, métriques exactes, vCard 3.0 valide) |
| QA Navigateur Desktop (1440×900) | Navigateur réel sur `http://localhost:4173` | **PASS** — 0 image cassée, 0 erreur console JS, 0 erreur réseau localhost, modes clair/sombre, recherche globale, filtres, grille/liste, confort/compact, Lightbox, modale PDF (HTTP 200), formulaire et QR codes validés |
| QA Fiches Projets & Page 404 | Visite de `/projects/microgrid-zenata`, `/projects/smart-meter-bidirectionnel`, `/projects/convertisseur-boost-12v-48v`, `/route-inexistante-test` | **PASS** — toutes les images chargées (`naturalWidth > 0`), diagramme Smart Meter bien recadré, PDF HTTP 200, page 404 fonctionnelle |
| QA Mobile Responsive (390×844) | Navigateur réel sur `/` et `/projects` | **PASS** — 0 débordement horizontal (`382 px <= 390 px`), tiroir menu mobile fonctionnel |
| Liens externes & disponibilité Vercel | Vérification HTTP directe | **200 OK** sur Google Drive CV, GitHub `hamzaelaoulah2002-lang` et certificat EF SET ; **404** sur `https://hamza-el-aoula.vercel.app` (nom de domaine disponible) |
| Taille des actifs pour GitHub/Vercel | Analyse Python `public/` & `dist/` | `public/images` : 7,93 Mo (max 0,27 Mo) ; `public/docs` : 58,84 Mo (max 7,13 Mo — bien sous la limite GitHub 50/100 Mo) |

---

## 6. Limitations transparentes & actions finales pour mise en ligne

1. **Publication publique (GitHub & Vercel) non encore déclenchée automatiquement** :
   - Sur ce poste Windows, `git` et `vercel` CLI ne sont pas encore installés, et `gh` (GitHub CLI) n'est pas authentifié (`gh auth status` déconnecté).
   - Conformément aux règles d'honnêteté, le site n'est **pas** déclaré en ligne tant que vous n'avez pas authentifié votre compte Vercel ou GitHub. Le projet est 100 % prêt (`dist/` compilé, `vercel.json` et `.gitignore` configurés, nom `hamza-el-aoula.vercel.app` libre) : il suffit d'exécuter `npx.cmd vercel login` puis `npx.cmd vercel --prod --name hamza-el-aoula` (ou d'importer le dépôt sur Vercel).
2. **Formulaire de contact statique (`mailto:`)** : sans backend ou service payant configuré, la validation génère un email pré-rempli via le client de messagerie du visiteur (avec bouton alternatif *Copier le message prêt à envoyer*), sans prétendre à un envoi SMTP côté serveur.
3. **Dossier GETB Ingénierie** : dès que vous souhaiterez ajouter vos plans AutoCAD, notes Caneco BT ou rapports DIALux evo de la villa GETB, il suffira de suivre la section 3 de `README.md` pour créer une 21e fiche projet complète en quelques minutes.
