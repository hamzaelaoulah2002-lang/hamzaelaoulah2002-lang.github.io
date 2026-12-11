# Portfolio Professionnel d'Ingénieur — Hamza EL-AOULA

Site web portfolio interactif présentant le parcours académique, les compétences techniques vérifiées, les expériences professionnelles et les **20 projets d'ingénierie documentés** de **Hamza EL-AOULA**, élève ingénieur d'État en **Génie Électrique et Énergies Renouvelables (GEER)** à l'**ENSET Mohammedia (Université Hassan II)**.

> **Objectif professionnel :** Recherche d'un stage de fin d'études (PFE) en Génie Électrique / Énergies Renouvelables à partir de **février 2027** (durée : **4 à 6 mois**).

---

## 1. Stack technique & architecture

- **Frontend :** React 18, TypeScript 5, Vite 6, React Router v6
- **Styles & UI :** Tailwind CSS 3 (palette blanc / bleu ingénieur `#1D4ED8` / bleu nuit `#070D19` / gris clair `#F8FAFC`), mode clair & mode sombre, mode d'affichage confortable & compact
- **Animations & Icônes :** Framer Motion, Lucide React
- **QR Codes :** `qrcode.react` (QR code d'accès direct au portfolio + QR code vCard 3.0 de contact)
- **Tests automatisés :** Vitest (vérification de l'intégrité des données, de la présence physique de chaque image/PDF dans `public/`, des filtres et des métriques)

### Structure du projet

```text
Portfolio_siteweb/
├── public/
│   ├── docs/               # 29 documents consultables (23 rapports PDF, 4 certificats PDF, 1 DOCX, 1 PPTX)
│   ├── images/
│   │   ├── hamza-portrait.jpg
│   │   ├── certs/          # Vignettes des 4 certifications vérifiées
│   │   └── projects/<slug>/# 104 visuels et captures techniques optimisés (7,93 Mo au total)
│   ├── favicon.svg         # Favicon vectoriel personnalisé ("HE")
│   └── robots.txt
├── src/
│   ├── __tests__/          # Suite de tests Vitest (portfolio.test.ts)
│   ├── components/
│   │   ├── common/         # SectionHeading, PdfViewerModal, LightboxModal, GlobalSearchModal, QrCodeCard
│   │   ├── home/           # HeroSection, KpiStrip, FeaturedProjects, AboutTimeline, SkillsMatrix, ExperienceSection, CvSection, ContactSection
│   │   ├── layout/         # Navbar, Footer, ReadingProgress, BackToTop
│   │   └── projects/       # ProjectCard (vues Grille/Liste & Confort/Compact)
│   ├── config/site.ts      # Identité, coordonnées, lien Google Drive du CV et URL de production
│   ├── data/
│   │   ├── profile.ts      # Formation (timeline), expériences (GETB, GREENTHERM, SEPIIA) & certifications
│   │   ├── projects.ts     # Base structurée des 20 projets documentés
│   │   └── skills.ts       # Matrice de compétences avec niveaux d'usage honnêtes
│   ├── pages/              # HomePage, ProjectsPage, ProjectDetailPage, NotFoundPage
│   ├── styles/index.css    # Thème Tailwind, grille technique et styles globaux
│   ├── types/portfolio.ts  # Interfaces TypeScript strictes
│   └── utils/              # filters.ts, metrics.ts, vcard.ts
├── PROJECT_INVENTORY.md    # Inventaire exhaustif de l'audit du disque E:\
├── PORTFOLIO_AUDIT.md      # Rapport complet d'audit, tests et livrables
├── vercel.json             # Configuration SPA rewrites & cache HTTP pour Vercel
└── package.json
```

---

## 2. Installation & exécution locale

> **Note Windows PowerShell :** Si la politique d'exécution PowerShell bloque `npm.ps1`, utilisez `npm.cmd` à la place de `npm`.

```powershell
# 1. Installer les dépendances
npm.cmd install

# 2. Lancer le serveur de développement local
npm.cmd run dev

# 3. Vérifier le typage TypeScript strict
npm.cmd run lint

# 4. Exécuter les tests automatisés (intégrité des 20 projets, médias, PDF, filtres)
npm.cmd test

# 5. Générer le build de production (dossier dist/)
npm.cmd run build

# 6. Prévisualiser le build de production localement
npm.cmd run preview -- --port 4173
```

---

## 3. Comment modifier ou ajouter un projet

L'ensemble des projets est piloté par des données typées dans `src/data/projects.ts`.

### Étape 1 — Ajouter les visuels et documents
1. Créez un dossier `public/images/projects/<mon-nouveau-slug>/` et placez-y vos captures optimisées (`.jpg` ou `.png`, de préférence `< 300 Ko` par image).
2. Copiez vos rapports consultables (`.pdf`) dans `public/docs/`.

### Étape 2 — Déclarer le projet dans `src/data/projects.ts`
Ajoutez un nouvel objet respectant l'interface `Project` (`src/types/portfolio.ts`) dans le tableau `PROJECTS` :

```ts
{
  id: 'mon-nouveau-projet',
  slug: 'mon-nouveau-projet',
  title: 'Titre complet du projet',
  shortTitle: 'Titre court',
  semester: 'S5', // 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'Stage Pro'
  year: '2026',
  category: 'Académique', // 'Académique' | 'Professionnel' | 'Personnel'
  courseOrContext: 'Module / Entreprise — ENSET Mohammedia',
  domain: 'Domaine principal',
  domains: ['Domaine principal', 'Domaine secondaire'],
  priority: 'P1', // 'P1' (Phare) | 'P2' (Technique) | 'P3' (Archive)
  priorityRank: 21,
  documentationLevel: 5, // 1 à 5
  recruiterInterest: 'Très élevé',
  summary: 'Résumé concis et factuel du projet.',
  problemStatement: 'Problématique technique traitée.',
  objectives: ['Objectif 1', 'Objectif 2'],
  architecture: 'Description de l’architecture système.',
  methodology: ['Étape 1', 'Étape 2'],
  tools: ['AutoCAD', 'Caneco BT', 'DIALux evo'],
  calculations: ['Calcul ou formule clé'],
  results: ['Résultat quantifié vérifié'],
  difficulties: ['Difficulté rencontrée'],
  solutions: ['Solution retenue'],
  coverImage: '/images/projects/mon-nouveau-slug/cover.jpg',
  gallery: [
    {
      src: '/images/projects/mon-nouveau-slug/cover.jpg',
      caption: 'Légende explicative de la figure',
    },
  ],
  documents: [
    {
      title: 'Rapport technique complet (PDF)',
      path: '/docs/mon-nouveau-rapport.pdf',
      type: 'PDF',
      sizeLabel: '2,4 Mo',
    },
  ],
}
```

### Étape 3 — Vérifier automatiquement
Lancez `npm.cmd test` et `npm.cmd run build` : la suite Vitest vérifie automatiquement l'unicité des identifiants/slugs et l'existence réelle de chaque image et document PDF dans `public/`.

> **Astuce :** Si vous ajoutez un projet (passant par exemple de 20 à 21 projets), mettez également à jour le compteur attendu dans `src/__tests__/portfolio.test.ts` et dans les libellés de priorité de `src/pages/ProjectsPage.tsx`.

---

## 4. Mettre à jour le CV, les coordonnées ou l'URL finale

Toutes les constantes globales (nom, badge de disponibilité PFE, email, téléphone, LinkedIn, GitHub, lien Google Drive du CV et URL publique utilisée par le QR code) sont centralisées dans `src/config/site.ts`.

En particulier, si votre URL Vercel finale diffère de `https://hamza-el-aoula.vercel.app`, mettez à jour la propriété `productionUrl` dans `src/config/site.ts` (les QR codes s'adaptent aussi automatiquement au domaine courant lorsqu'il est ouvert en ligne).

---

## 5. Déploiement en production (GitHub CLI + GitHub Pages / Vercel)

Le projet intègre déjà un workflow **GitHub Actions** (`.github/workflows/deploy-pages.yml`) et le fallback SPA automatique (`dist/404.html` + `dist/.nojekyll`) pour un hébergement gratuit et direct à l'adresse **`https://hamzaelaoulah2002-lang.github.io/`** (ainsi que `vercel.json` si vous souhaitez également un miroir Vercel).

### Option A — Hébergement GitHub Pages via GitHub CLI (`gh`) (recommandé)
1. Connectez-vous une seule fois via GitHub CLI :
   ```powershell
   gh auth login --hostname github.com --git-protocol https --scopes "repo,workflow" --web
   ```
2. Créez le dépôt utilisateur `hamzaelaoulah2002-lang.github.io` et poussez le code :
   ```powershell
   git init -b main
   git add .
   git commit -m "feat: portfolio professionnel d'ingenieur Hamza EL-AOULA"
   gh repo create hamzaelaoulah2002-lang/hamzaelaoulah2002-lang.github.io --public --source=. --remote=origin --push
   gh api -X POST repos/hamzaelaoulah2002-lang/hamzaelaoulah2002-lang.github.io/pages -f build_type=workflow
   ```
3. GitHub Actions exécute automatiquement `npm ci`, `npm run lint`, `npm test`, `npm run build` et publie le site sur **`https://hamzaelaoulah2002-lang.github.io/`**.

### Option B — Déploiement miroir sur Vercel
```powershell
npx.cmd vercel login
npx.cmd vercel --prod --name hamza-el-aoula
```

---

## 6. Documentation associée

- `PROJECT_INVENTORY.md` : inventaire exhaustif et sourcés de tous les projets identifiés sur le disque `E:\`.
- `PORTFOLIO_AUDIT.md` : journal complet de l'audit, de la sélection des projets, des tests réalisés et des limitations transparentes.
