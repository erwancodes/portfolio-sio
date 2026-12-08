export interface ProjetImage {
  src: string;
  alt: string;
  caption: string;
  /** desktop = capture 16:10, mobile = écran de téléphone, portrait = affiche verticale */
  format: 'desktop' | 'mobile' | 'portrait';
}

export interface ProjetPerso {
  slug: string;
  nom: string;
  domaine: string;
  url: string;
  tagline: string;
  resume: string;
  categorie: string;
  plateforme: string;
  statut: string;
  periode: string;
  /** Couleur de marque, utilisée en petite touche (pastille) */
  couleur: string;
  but: string[];
  cible: string;
  fonctionnalites: { titre: string; detail: string }[];
  stack: { categorie: string; items: string[] }[];
  defis: { titre: string; detail: string }[];
  chiffres: { valeur: string; label: string }[];
  competences: { code: string; justification: string }[];
  cover: string;
  galerie: ProjetImage[];
  liens?: { label: string; href: string }[];
}

export const projets: ProjetPerso[] = [
  {
    slug: 'stagepilot',
    nom: 'StagePilot',
    domaine: 'stagepilot.app',
    url: 'https://stagepilot.app',
    tagline: 'Ton stage, piloté depuis ton IA.',
    resume:
      'Copilote IA de recherche de stage pour les étudiants de BTS, Bachelor et Licence : suivi des candidatures, entreprises, relances, CV et Pilo, un agent IA qui trouve des entreprises près de chez toi.',
    categorie: 'SaaS · Web',
    plateforme: 'Application Web',
    statut: 'En production · v2.8',
    periode: 'Depuis juillet 2026',
    couleur: '#2f5bea',
    but: [
      'Pendant ma propre recherche de stage, j’ai vu que la plupart des étudiants suivent leurs candidatures dans un tableur vite oublié : relances ratées, contacts perdus, aucune vue d’ensemble.',
      'StagePilot remplace ce tableur par un suivi vivant : chaque candidature, relance et contact reste à jour, et l’étudiant sait toujours quoi faire ensuite. L’IA propose, l’étudiant confirme : rien n’est enregistré sans son accord.',
    ],
    cible:
      'Étudiants de BTS, Bachelor et Licence en recherche de stage, et écoles (responsables de section, professeurs) qui suivent la recherche de leurs classes.',
    fonctionnalites: [
      { titre: 'Kanban des candidatures', detail: 'Chaque candidature avance de colonne en colonne, de l’envoi à l’acceptation, avec ses dates et ses contacts.' },
      { titre: 'Pilo, l’agent IA', detail: 'Pilo cherche des offres et des entreprises adaptées à la formation, les classe par pertinence et les affiche sur une carte (OpenStreetMap).' },
      { titre: 'Relances intelligentes', detail: 'StagePilot indique quand relancer une entreprise et garde l’historique de chaque échange.' },
      { titre: 'Connecteur MCP', detail: 'Claude, ChatGPT, Claude Code ou Codex peuvent lire et mettre à jour le suivi, avec une confirmation de l’étudiant pour chaque écriture.' },
      { titre: 'Éditeur de CV', detail: 'Import d’un CV existant ou création de zéro, puis génération de lettres adaptées à une offre.' },
      { titre: 'Espace école', detail: 'Un professeur suit sa classe : candidatures envoyées, taux de réponse, élèves inactifs, invitation par lien ou code.' },
    ],
    stack: [
      { categorie: 'Front-end', items: ['TanStack Start', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui'] },
      { categorie: 'Back-end & données', items: ['Convex', 'Better Auth (Google, GitHub)', 'Zod'] },
      { categorie: 'IA', items: ['Vercel AI SDK', 'OpenAI', 'OpenRouter', 'MCP (Model Context Protocol)'] },
      { categorie: 'Services', items: ['Stripe', 'Resend', 'PostHog', 'MapLibre + OpenFreeMap'] },
      { categorie: 'Déploiement & qualité', items: ['Vercel', 'Convex prod', 'Vitest', 'convex-test'] },
    ],
    defis: [
      { titre: 'Garder l’utilisateur maître de ses données', detail: 'Toute écriture faite par une IA (Pilo ou connecteur MCP) est d’abord proposée, puis confirmée. Le connecteur fonctionne en OAuth, en lecture seule ou en lecture/écriture, révocable à tout moment.' },
      { titre: 'Deux modèles économiques sans confusion', detail: 'Offre personnelle (Gratuit / StagePilot+ à 3,99 €/mois) et offre école facturée à l’établissement, gérées par Stripe avec des webhooks traités côté Convex.' },
      { titre: 'Sécurité et RGPD', detail: 'Pages légales, consentement analytics, secrets uniquement côté serveur, contrôle d’accès par organisation (élève, professeur, administrateur) et audit de sécurité documenté.' },
    ],
    chiffres: [
      { valeur: '178', label: 'commits' },
      { valeur: '60', label: 'tables Convex' },
      { valeur: '43', label: 'fichiers de tests' },
      { valeur: 'v2.8', label: 'version actuelle' },
    ],
    competences: [
      { code: 'B1.1', justification: 'Niveaux d’habilitation : rôles élève / professeur / admin et portées OAuth du connecteur MCP.' },
      { code: 'B1.3', justification: 'Landing publique, référencement (sitemap, llms.txt) et pages légales RGPD.' },
      { code: 'B1.4', justification: 'Projet versionné (CHANGELOG, PRD), livraisons planifiées par version.' },
      { code: 'B1.5', justification: 'Tests Vitest et déploiement continu sur Vercel et Convex.' },
    ],
    cover: '/images/projets/stagepilot/landing.jpg',
    galerie: [
      { src: '/images/projets/stagepilot/landing.jpg', alt: 'Page d’accueil de StagePilot : « Ton stage, piloté depuis ton IA ».', caption: 'Page d’accueil publique de stagepilot.app.', format: 'desktop' },
      { src: '/images/projets/stagepilot/pilo-carte.jpg', alt: 'Pilo affiche huit entreprises classées par score, avec une carte des alentours de Rouen.', caption: 'Pilo : pistes d’entreprises classées par score et affichées sur une carte.', format: 'desktop' },
      { src: '/images/projets/stagepilot/connecteur-mcp.jpg', alt: 'Les trois étapes du connecteur MCP : autoriser, confirmer, révoquer.', caption: 'Connecteur MCP : l’IA propose, l’étudiant confirme, l’accès reste révocable.', format: 'desktop' },
      { src: '/images/projets/stagepilot/fonctionnalites.jpg', alt: 'Grille des fonctionnalités : kanban, entreprises, relances, CV, Pilo, connecteur MCP, espace école.', caption: 'Toutes les fonctionnalités réunies au même endroit.', format: 'desktop' },
      { src: '/images/projets/stagepilot/terminal.jpg', alt: 'Terminal Claude Code qui interroge StagePilot via MCP pour lister les relances.', caption: 'Le même suivi, depuis un terminal avec Claude Code ou Codex.', format: 'desktop' },
      { src: '/images/projets/stagepilot/affiche.jpg', alt: 'Affiche StagePilot destinée aux étudiants, avec la mascotte Pilo et un QR code.', caption: 'Affiche réalisée pour présenter l’application aux étudiants.', format: 'portrait' },
    ],
  },
  {
    slug: 'totli',
    nom: 'Totli',
    domaine: 'totli.app',
    url: 'https://totli.app',
    tagline: 'Ton total avant la caisse.',
    resume:
      'Application iPhone qui calcule le total de ton panier pendant les courses : un budget, les prix des articles, et l’estimation qui se met à jour avant d’arriver en caisse.',
    categorie: 'App mobile',
    plateforme: 'iOS (Expo / React Native)',
    statut: 'Bêta iOS · TestFlight',
    periode: 'Depuis avril 2026',
    couleur: '#ffe44d',
    but: [
      'Avec la hausse des prix, beaucoup de personnes font leurs courses avec un budget serré et refont le calcul de tête dans les rayons.',
      'Totli affiche en permanence le total estimé du panier et ce qu’il reste sur le budget. On saisit ou on scanne le prix d’un article, et l’application prévient avant qu’on dépasse, pas après la caisse.',
    ],
    cible: 'Personnes qui font leurs courses avec un budget (étudiants, familles), en France.',
    fonctionnalites: [
      { titre: 'Budget de course', detail: 'Un montant fixé avant d’entrer dans le magasin, avec le reste à dépenser toujours visible.' },
      { titre: 'Panier en temps réel', detail: 'Ajout d’articles avec prix et quantité, corrections rapides, alerte si le budget est dépassé.' },
      { titre: 'Scan des étiquettes', detail: 'Lecture du prix d’une étiquette avec l’appareil photo, traitée directement sur l’iPhone (OCR local).' },
      { titre: 'Historique et tendances', detail: 'Dernières courses par enseigne et évolution du panier moyen dans le temps.' },
      { titre: 'Mode invité hors ligne', detail: 'Utilisable sans compte et sans réseau en magasin ; le compte sert seulement à synchroniser.' },
    ],
    stack: [
      { categorie: 'Mobile', items: ['Expo', 'React Native', 'TypeScript', 'NativeWind', 'Module natif Swift'] },
      { categorie: 'Back-end & données', items: ['Convex', 'Better Auth (email OTP, Apple)'] },
      { categorie: 'Web', items: ['TanStack Start (landing + admin)', 'shadcn/ui'] },
      { categorie: 'Services', items: ['Apple Vision (OCR)', 'PostHog', 'Lumail', 'Cloudflare R2'] },
      { categorie: 'Distribution', items: ['EAS Build', 'TestFlight', 'Cloudflare Pages'] },
    ],
    defis: [
      { titre: 'Un OCR qui reste sur le téléphone', detail: 'J’ai écrit un module natif Expo en Swift qui utilise Apple Vision : la photo de l’étiquette n’est jamais envoyée à un serveur ni à une IA.' },
      { titre: 'Fonctionner sans réseau en magasin', detail: 'Le panier est stocké localement ; la synchronisation Convex se fait plus tard, avec un repli HTTP quand la connexion temps réel ne répond pas.' },
      { titre: 'Publication sur l’App Store', detail: 'Configuration des builds EAS, distribution TestFlight (8 builds), inscription à la bêta par email confirmé et règles de conformité Apple.' },
    ],
    chiffres: [
      { valeur: '91', label: 'commits' },
      { valeur: '8', label: 'builds TestFlight' },
      { valeur: '17', label: 'tables Convex' },
      { valeur: '100 %', label: 'OCR sur l’appareil' },
    ],
    competences: [
      { code: 'B1.3', justification: 'Landing totli.app avec démo interactive et inscription à la bêta.' },
      { code: 'B1.4', justification: 'Planification par phases (P0 panier, P1 OCR, P2 Totli Plus).' },
      { code: 'B1.5', justification: 'Tests d’acceptation sur iPhone et déploiement via TestFlight.' },
    ],
    cover: '/images/projets/totli/landing.jpg',
    galerie: [
      { src: '/images/projets/totli/iphone-accueil.jpg', alt: 'Écran d’accueil de Totli : « Bonjour Erwan ! » et la dernière course chez Aldi.', caption: 'Accueil', format: 'mobile' },
      { src: '/images/projets/totli/iphone-budget.jpg', alt: 'Écran nouvelle course avec un budget de 45 euros.', caption: 'Fixer son budget', format: 'mobile' },
      { src: '/images/projets/totli/iphone-panier.jpg', alt: 'Écran du panier avec le total estimé et les boutons Scanner et Saisir.', caption: 'Panier et scan', format: 'mobile' },
      { src: '/images/projets/totli/iphone-historique.jpg', alt: 'Historique des dernières courses par enseigne.', caption: 'Historique', format: 'mobile' },
      { src: '/images/projets/totli/iphone-tendances.jpg', alt: 'Évolution du panier moyen sur trois mois.', caption: 'Tendances', format: 'mobile' },
      { src: '/images/projets/totli/landing.jpg', alt: 'Page d’accueil totli.app : « Ton total avant la caisse ».', caption: 'Landing totli.app avec inscription à la bêta TestFlight.', format: 'desktop' },
      { src: '/images/projets/totli/demo.jpg', alt: 'Démo interactive : fixer son budget, ajouter des articles, suivre son total.', caption: 'Démo interactive en trois gestes sur la landing.', format: 'desktop' },
    ],
  },
  {
    slug: 'shyvo',
    nom: 'Shyvo',
    domaine: 'shyvo.app',
    url: 'https://shyvo.app',
    tagline: 'Feedback in. Pull requests out.',
    resume:
      'Plateforme pour développeurs qui relie les retours des utilisateurs, les décisions du développeur et ses agents IA de code, jusqu’à la pull request à valider.',
    categorie: 'SaaS · Outil dev',
    plateforme: 'Application Web + CLI',
    statut: 'En développement · liste d’attente',
    periode: 'Depuis octobre 2026',
    couleur: '#c6f432',
    but: [
      'Un développeur solo reçoit des retours partout (emails, messages, formulaires) et utilise des agents IA comme Claude Code ou Codex, mais rien ne relie les deux : un retour utile se perd souvent avant de devenir une tâche.',
      'Shyvo organise ce circuit en trois temps, Listen → Decide → Ship : collecter et regrouper les retours, laisser le développeur valider une issue, puis donner le contexte à un agent qui ouvre la pull request. Règle de base : l’IA exécute, l’humain décide.',
    ],
    cible: 'Développeurs indépendants, étudiants développeurs et petites équipes produit qui travaillent avec des agents IA.',
    fonctionnalites: [
      { titre: 'Widget de feedback', detail: 'Un bouton à intégrer dans son application (composant React) pour recevoir les retours des utilisateurs.' },
      { titre: 'Boîte de réception et issues', detail: 'Les retours sont triés, les doublons regroupés, puis transformés en issues que le développeur valide.' },
      { titre: 'Intégration GitHub', detail: 'Lien avec le dépôt : les issues validées et les pull requests sont suivies jusqu’au merge.' },
      { titre: 'CLI et skills pour agents', detail: 'Une CLI open source (licence MIT) et des skills qui permettent à Claude Code ou Codex de lire les issues validées.' },
      { titre: 'Outils gratuits', detail: 'Pages publiques sans compte : feedback → issues GitHub, changelog à partir des pull requests, plan de projet.' },
    ],
    stack: [
      { categorie: 'Front-end', items: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'] },
      { categorie: 'Back-end & données', items: ['Convex', 'Better Auth'] },
      { categorie: 'Services', items: ['GitHub API', 'Stripe', 'Lumail', 'Cloudflare R2'] },
      { categorie: 'Outillage', items: ['pnpm (monorepo)', 'Node.js CLI', 'ESLint', 'Prettier'] },
      { categorie: 'Déploiement & qualité', items: ['Cloudflare Pages', 'GitHub Actions', 'Vitest', 'Playwright'] },
    ],
    defis: [
      { titre: 'L’humain garde la main', detail: 'Aucun agent ne fusionne, ne déploie ni ne clôture : chaque étape sensible attend une validation explicite du développeur.' },
      { titre: 'Déploiement sur Cloudflare', detail: 'Passage de Vercel à Cloudflare Pages, avec un pipeline GitHub Actions qui déploie la branche main à chaque merge.' },
      { titre: 'Un monorepo avec une CLI publiée', detail: 'Application, widget de feedback et CLI vivent dans le même dépôt pnpm ; la CLI et ses skills sont publiés séparément en open source.' },
    ],
    chiffres: [
      { valeur: '62', label: 'commits' },
      { valeur: '37', label: 'tables Convex' },
      { valeur: '3', label: 'outils gratuits' },
      { valeur: 'MIT', label: 'CLI open source' },
    ],
    competences: [
      { code: 'B1.2', justification: 'Collecter, suivre et orienter des demandes : le cœur du produit (feedback → issue).' },
      { code: 'B1.4', justification: 'Spécification produit, plan de lancement et changelog daté.' },
      { code: 'B1.5', justification: 'Tests Playwright et déploiement continu par GitHub Actions.' },
    ],
    cover: '/images/projets/shyvo/landing.jpg',
    galerie: [
      { src: '/images/projets/shyvo/landing.jpg', alt: 'Page d’accueil de Shyvo : « Feedback in. Pull requests out. »', caption: 'Page d’accueil et inscription à la liste d’attente.', format: 'desktop' },
      { src: '/images/projets/shyvo/workflow.jpg', alt: 'Les six étapes de Shyvo : Listen, Understand, Delegate, Decide, Ship, Close the loop.', caption: 'Le circuit complet, du retour utilisateur au merge.', format: 'desktop' },
      { src: '/images/projets/shyvo/outils.jpg', alt: 'Page des outils gratuits de Shyvo : Feedback to issue et Changelog from PRs.', caption: 'Outils gratuits utilisables sans compte.', format: 'desktop' },
      { src: '/images/projets/shyvo/documentation.jpg', alt: 'Documentation de Shyvo : démarrage, widget, CLI et agents, GitHub.', caption: 'Documentation : widget, CLI et connexion GitHub.', format: 'desktop' },
    ],
  },
  {
    slug: 'terratalk',
    nom: 'TerraTalk',
    domaine: 'terratalk.app',
    url: 'https://terratalk.app',
    tagline: 'Parle comme si tu avais déjà quelqu’un sur place.',
    resume:
      'Compagnon Erasmus : des phrases utiles, des situations guidées, des repères culturels et Kaia, une assistante IA qui t’aide à trouver le bon mot au bon moment.',
    categorie: 'App Web · PWA',
    plateforme: 'PWA + app iOS en préparation',
    statut: 'En ligne · app iOS en cours',
    periode: 'Depuis juin 2026',
    couleur: '#7c5ce0',
    but: [
      'L’idée vient de ma préparation à une mobilité Erasmus en Estonie : les premières semaines dans un pays dont on ne parle pas la langue sont stressantes, surtout pour les personnes discrètes.',
      'TerraTalk n’est pas un traducteur : l’application explique quoi dire, comment le dire et dans quel contexte culturel. Le contenu est organisé en packs par destination, dans une seule application.',
    ],
    cible: 'Étudiants Erasmus et jeunes en mobilité internationale.',
    fonctionnalites: [
      { titre: 'Leçons et phrases utiles', detail: 'Phrases du quotidien avec traduction, prononciation et contexte d’usage.' },
      { titre: 'Scénarios à rejouer', detail: 'Situations réelles : café, transport, stage, colocation, demander son chemin.' },
      { titre: 'Kaia, l’assistante IA', detail: 'On décrit une situation, Kaia propose la bonne phrase et corrige ce qu’on écrit, avec une réponse affichée en streaming.' },
      { titre: 'Culture locale et mode survie', detail: 'Les codes du pays et les phrases d’urgence accessibles en deux secondes.' },
      { titre: 'Défis et séries', detail: 'Défi du jour, points, série de jours, badges et classements privés entre amis.' },
    ],
    stack: [
      { categorie: 'Front-end', items: ['TanStack Start', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Motion'] },
      { categorie: 'Back-end & données', items: ['Convex', 'Better Auth (Google)', 'Zod'] },
      { categorie: 'IA', items: ['OpenRouter', 'OpenAI Agents SDK', 'Streamdown'] },
      { categorie: 'Mobile', items: ['Expo', 'React Native', 'RevenueCat', 'Notifications locales'] },
      { categorie: 'Déploiement', items: ['Vercel (Nitro SSR)', 'Convex prod', 'Stripe', 'Vitest'] },
    ],
    defis: [
      { titre: 'Une architecture de packs extensible', detail: 'Chaque destination est un « pack » typé (Estonie, Lettonie…) ajouté dans un registre, sans dupliquer l’application.' },
      { titre: 'Une IA qui ne bloque jamais l’app', detail: 'Les appels à Kaia passent par une action Convex : la clé API reste côté serveur, et sans clé l’application reste utilisable grâce à un message de repli.' },
      { titre: 'Une interface en trois langues', detail: 'Interface traduite en français, anglais et estonien, séparée des langues apprises dans les packs.' },
    ],
    chiffres: [
      { valeur: '64', label: 'commits' },
      { valeur: '37', label: 'tables Convex' },
      { valeur: '3', label: 'langues d’interface' },
      { valeur: '2', label: 'packs de destination' },
    ],
    competences: [
      { code: 'B1.3', justification: 'Landing terratalk.app, PWA installable et contenus de présentation.' },
      { code: 'B1.4', justification: 'PRD, versions planifiées (v1.5, v1.5.1) et suivi des retours.' },
      { code: 'B1.5', justification: 'Déploiement SSR sur Vercel et backend Convex en production.' },
    ],
    cover: '/images/projets/terratalk/landing.jpg',
    galerie: [
      { src: '/images/projets/terratalk/landing.jpg', alt: 'Page d’accueil de TerraTalk avec un aperçu de l’application et de Kaia.', caption: 'Page d’accueil avec un aperçu de l’application.', format: 'desktop' },
      { src: '/images/projets/terratalk/kaia.jpg', alt: 'Exemple de situation réelle où Kaia aide à formuler une demande à son maître de stage.', caption: 'Kaia aide à formuler une phrase dans une situation réelle.', format: 'desktop' },
      { src: '/images/projets/terratalk/packs.jpg', alt: 'Les packs de lancement : Estonie, English et Español.', caption: 'Les packs de destination au lancement.', format: 'desktop' },
      { src: '/images/projets/terratalk/affiche.jpg', alt: 'Affiche TerraTalk avec la mascotte Kaia.', caption: 'Affiche de présentation avec Kaia, la mascotte.', format: 'portrait' },
    ],
  },
];

export const projetBySlug = (slug: string) => projets.find((projet) => projet.slug === slug);
