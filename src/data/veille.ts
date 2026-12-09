export interface Article {
  slug: string;
  title: string;
  date: string;
  summary: string;
  description: string;
  source: string;
  sourceLabel: string;
  pdf: string;
  tag: string;
  bornage: string;
  bornageId: 'B1' | 'B2';
  keyPoints: { aspect: string; detail: string }[];
}

export interface Bornage {
  id: 'B1' | 'B2';
  titre: string;
  description: string;
  motsCles: string[];
  exclusions?: string[];
}

export type TypeOutil = 'permanent' | 'mensuel';

export interface Outil {
  nom: string;
  type: TypeOutil;
  categorie: string;
  url?: string;
  description: string;
  retourExperience?: string;
  /** Retour d'expérience structuré : ce qui marche, les limites, le verdict. */
  rex?: { pointsForts: string[]; limites: string[]; verdict: string };
  /** Mois du test pour les outils mensuels, ex: "mars 2026". */
  moisTeste?: string;
}

export interface MiseEnOeuvre {
  titre: string;
  description: string;
  lien?: { label: string; href: string };
  /** Lien entre la mise en application et les actualités de la veille. */
  lienVeille?: string[];
  stack?: string[];
}

export const themeVeille = 'La robotique humanoide et industrielle';

export const bornages: Bornage[] = [
  {
    id: 'B1',
    titre: 'Bornage 1 — Startups robotique & open source humanoide',
    description:
      "Suivi des nouveaux acteurs (startups, spin-offs, projets open source) qui developpent des plateformes humanoides accessibles, modulaires ou industrialisables.",
    motsCles: ['startup', 'humanoide', 'open source', 'composants', 'industrialisation'],
    exclusions: ['robotique militaire', 'jouets/grand public sans portee industrielle'],
  },
  {
    id: 'B2',
    titre: "Bornage 2 — World Models IA pour la robotique",
    description:
      "Avancees des modeles d'IA capables de simuler le monde physique pour entrainer des robots : world models, simulation haute-fidelite, donnees synthetiques.",
    motsCles: ['world model', 'simulation', 'physical AI', 'donnees synthetiques', 'apprentissage par renforcement'],
    exclusions: ['LLM generalistes sans lien avec la robotique'],
  },
];

export const outils: Outil[] = [
  {
    nom: 'Feedly',
    type: 'permanent',
    categorie: 'Agregateur RSS',
    url: 'https://feedly.com',
    description:
      "Centralisation des flux RSS des sources specialisees (DeepMind, NVIDIA, Pause Hardware, Infineon...) avec filtrage par mots-cles et tagging.",
    retourExperience:
      "Outil principal : permet de scanner rapidement plusieurs dizaines d'articles par jour et de ne retenir que ceux qui correspondent au bornage.",
    rex: {
      pointsForts: [
        "Lecture rapide de plusieurs dizaines d'articles par jour depuis une seule interface",
        "Tags et dossiers par bornage : je range chaque news dans B1 ou B2 dès la lecture",
      ],
      limites: [
        "Les meilleurs filtres (assistant IA Leo) sont réservés à la version payante",
        "Beaucoup de bruit si les sources ne sont pas triées régulièrement",
      ],
      verdict: "Outil principal de ma veille, conserve en permanence.",
    },
  },
  {
    nom: 'Google Alerts',
    type: 'permanent',
    categorie: 'Alertes par mot-cle',
    url: 'https://www.google.fr/alerts',
    description:
      "Alertes email parametrees sur les mots-cles cles (humanoid robot, world model, Optimus, Cosmos...) pour ne rien manquer en dehors des flux RSS.",
    retourExperience:
      "Complementaire de Feedly : capte les annonces presse et les publications hors blogs RSS.",
    rex: {
      pointsForts: [
        "Capte les communiqués de presse et articles hors flux RSS",
        "Configuration en deux minutes, alertes reçues directement par email",
      ],
      limites: [
        "Beaucoup de faux positifs sur des mots-clés génériques comme « robot »",
        "Pas de tri ni de priorisation des résultats",
      ],
      verdict: "Conservé en complément de Feedly, avec des mots-clés précis.",
    },
  },
  {
    nom: 'Perplexity',
    type: 'permanent',
    categorie: 'Moteur de recherche IA',
    url: 'https://www.perplexity.ai/',
    description:
      "Recherche assistee par IA pour croiser rapidement plusieurs sources, obtenir des pistes documentees et verifier la pertinence d'une actualite avant de l'integrer à la veille.",
    retourExperience:
      "Utile pour gagner du temps sur la phase de qualification : je l'utilise comme point de depart, puis je verifie les sources primaires avant de retenir une news.",
    rex: {
      pointsForts: [
        "Croise plusieurs sources en une seule recherche et cite ses liens",
        "Gain de temps pour qualifier une news avant de l'ajouter à la veille",
      ],
      limites: [
        "Peut résumer de façon approximative ou se tromper de date",
        "Ne remplace jamais la lecture de la source primaire",
      ],
      verdict: "Conservé pour la qualification, toujours avec vérification de la source.",
    },
  },
  {
    nom: 'OpenFlux',
    type: 'mensuel',
    categorie: 'Agregateur de veille perso',
    url: 'https://openflux.erwancodes.me/',
    description:
      "Mon propre agregateur RSS deploye sur Astro, mis a jour automatiquement chaque jour via GitHub Actions.",
    retourExperience:
      "Permet de structurer ma veille avec mes propres categories et un design epure. Bon test grandeur nature pour mon flux Bornage 1.",
    moisTeste: 'mars 2026',
    rex: {
      pointsForts: [
        "Outil que j'ai développé moi-même : catégories adaptées à mes deux bornages",
        "Mise à jour automatique chaque jour via GitHub Actions, sans intervention",
      ],
      limites: [
        "Maintenance à ma charge (flux cassés, mises à jour)",
        "Pas d'application mobile",
      ],
      verdict: "Conservé pour le bornage 1 ; bon exercice de mise en production.",
    },
  },
  {
    nom: 'Inoreader',
    type: 'mensuel',
    categorie: 'Agregateur RSS avance',
    url: 'https://www.inoreader.com',
    description:
      "Agregateur concurrent de Feedly avec regles de filtrage avancees et detection de doublons.",
    retourExperience:
      "Plus puissant que Feedly sur le filtrage, mais ergonomie moins immédiate. Conservé pour les recherches multi-sources.",
    moisTeste: 'avril 2026',
    rex: {
      pointsForts: [
        "Règles de filtrage plus fines que Feedly (mots-clés, exclusions)",
        "Détection des doublons quand une même annonce est reprise par plusieurs médias",
      ],
      limites: [
        "Ergonomie moins immédiate que Feedly",
        "Fonctions avancées limitées en version gratuite",
      ],
      verdict: "Gardé pour les recherches multi-sources ; Feedly reste l'outil quotidien.",
    },
  },
  {
    nom: 'Grok',
    type: 'mensuel',
    categorie: 'Assistant IA connecte a X',
    url: 'https://x.com/i/grok',
    description:
      "Assistant IA de xAI integre a X : interroge directement sous un post (@grok), il resume une annonce, retrouve le contexte et les reactions autour d'une actualite robotique.",
    retourExperience:
      "Pratique pour qualifier vite les annonces qui sortent d'abord sur X (startups humanoides, demos de robots) : je lui demande le contexte d'un post, puis je remonte a la source officielle avant de retenir la news.",
    moisTeste: 'mai 2026',
    rex: {
      pointsForts: [
        "Accès direct aux annonces publiées sur X, souvent avant les médias",
        "Résumé et contexte d'un post en une question, sans quitter le fil",
      ],
      limites: [
        "Réponses parfois approximatives ou basées sur des posts non vérifiés",
        "Dépendant de X : peu utile pour les sources hors réseau social",
      ],
      verdict: "Utile pour repérer les annonces sur X, toujours avec vérification de la source officielle.",
    },
  },
  {
    nom: 'Claude',
    type: 'mensuel',
    categorie: 'Assistant IA',
    url: 'https://claude.ai',
    description:
      "Assistant IA d'Anthropic utilise pour analyser et synthetiser les articles de veille, comparer plusieurs annonces sur un meme sujet et preparer la redaction des news.",
    retourExperience:
      "Tres utilise ce mois-ci : je lui donne un article ou une source primaire, il en extrait les points cles et les rattache a mes bornages. Je verifie ensuite chaque information dans la source avant publication.",
    moisTeste: 'décembre 2026',
    rex: {
      pointsForts: [
        "Synthèse claire d'articles longs ou techniques (papiers de recherche, annonces produit)",
        "Aide à relier une news à mon bornage et à en dégager l'intérêt pour la robotique",
      ],
      limites: [
        "Peut se tromper sur des faits récents : chaque information doit être vérifiée dans la source",
        "Ne remplace pas un agrégateur pour détecter les nouvelles actualités",
      ],
      verdict: "Conservé pour l'analyse et la rédaction, en complément de Feedly pour la détection.",
    },
  },
];

export const misesEnOeuvre: MiseEnOeuvre[] = [
  {
    titre: "Helios — rover martien autonome piloté par l'IA",
    description:
      "Helios est la mise en application concrète de ma veille sur la robotique et les world models. Le visiteur joue le centre de contrôle sur Terre : il envoie une mission en langage naturel à un rover posé sur un vrai terrain martien (cratère Jezero, données de relief de la NASA). À cause du délai Terre-Mars (4 à 24 minutes), le rover ne peut pas être piloté en direct : il doit voir, planifier, décider et agir seul.\n\nLe projet reprend en miniature la tendance suivie dans ma veille : les modèles vision → raisonnement → action. Deux IA se partagent le travail : Claude joue le cerveau lent (il analyse la caméra, planifie la mission et écrit le journal de bord) et Jev joue les réflexes rapides (continuer ou rentrer selon la batterie, contourner un obstacle, s'abriter d'une tempête). Le rover fonctionne à l'énergie solaire : il faut gérer la batterie et rentrer avant la nuit martienne.",
    lien: { label: 'Ouvrir Helios', href: 'https://helios.erwanx.com/' },
    lienVeille: [
      "World models et simulation pour entraîner les robots (bornage 2 : NVIDIA Cosmos, Genie, World Labs Atlas)",
      "Modèles vision-langage-action des humanoïdes (bornage 1 : Figure Helix, Generalist, Xiaomi)",
    ],
    stack: ['TanStack Start', 'Three.js', 'Convex', 'Cloudflare Workers', 'OpenRouter (Claude + Jev)', 'Donnees NASA'],
  },
];

export const articles: Article[] = [
  {
    slug: 'tesla-optimus-gen3-production-masse',
    title: 'Tesla Optimus Gen3 : Production de masse & integration industrielle',
    date: '2026-02-02',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "Tesla a lance la production a grande echelle de son robot humanoide Optimus Gen3, avec une IA embarquee capable de gérer le centre de masse pour une marche fluide et des taches logistiques autonomes.",
    description: `Tesla a officiellement lance la production a grande echelle de son robot humanoide Optimus Gen3. L'IA embarquee permet desormais une gestion autonome du centre de masse pour une marche fluide et l'execution de taches logistiques complexes sans intervention humaine.

L'objectif affiche est un cout inferieur a 20 000 $ pour une integration massive en milieu industriel. Cette avancee represente un tournant majeur dans la robotique humanoide, passant du stade de prototype a celui de produit industriel deployable a grande echelle.

Le robot est concu pour effectuer des taches repetitives et physiquement exigeantes dans les entrepots et usines Tesla, avec l'ambition d'etre commercialise aupres d'autres industriels dans un second temps.`,
    source: 'https://pausehardware.com/tesla-optimus-gen3-2026-production-masse/',
    sourceLabel: 'Pause Hardware',
    pdf: '/pdfs/news_fevrier_1_tesla_optimus_gen3.pdf',
    keyPoints: [
      { aspect: 'Statut', detail: 'Production grande echelle officielle' },
      { aspect: 'IA embarquee', detail: 'Gestion autonome du centre de masse' },
      { aspect: 'Objectif prix', detail: '< 20 000 $ pour l\'industrie' },
      { aspect: 'Usage', detail: 'Logistique complexe sans humain' },
    ],
  },
  {
    slug: 'google-deepmind-genie-3-world-model-robotique',
    title: 'Google DeepMind Genie 3 : un World Model pour la robotique',
    date: '2025-08-01',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 — World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "Google DeepMind a presente Genie 3, un world model capable de generer des environnements de simulation pour entraîner des robots de maniere infinie sans environnement physique reel.",
    description: `Google DeepMind a presente Genie 3, un world model capable de generer des environnements de simulation interactifs et realistes pour entrainer des robots de maniere infinie. Grace a l'IA, les robots peuvent s'entrainer dans des milliers de scenarios synthetiques sans necessiter d'environnement physique reel.

Cette approche accelere considerablement l'apprentissage par renforcement : la ou un robot aurait besoin de semaines d'essais en conditions reelles, Genie 3 permet de simuler ces experiences a grande echelle et a moindre cout.

Le modele marque une etape importante dans la convergence entre IA generative et robotique, en offrant une source quasi-illimitee de donnees d'entrainement diversifiees et controlees pour developper des comportements robotiques robustes.`,
    source: 'https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/',
    sourceLabel: 'Google DeepMind',
    pdf: '/pdfs/news2.pdf',
    keyPoints: [
      { aspect: 'Modele', detail: 'Google DeepMind Genie 3' },
      { aspect: 'Approche', detail: 'World model generatif pour la simulation robotique' },
      { aspect: 'Avantage', detail: 'Entrainement infini via environnements synthetiques' },
      { aspect: 'Impact', detail: "Acceleration de l'apprentissage par renforcement pour la robotique" },
    ],
  },
  {
    slug: 'infineon-challenge-startups-robotique-humanoide',
    title: 'Infineon lance un challenge startups dedie a la robotique humanoïde',
    date: '2026-03-15',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "Infineon organise en mars 2026 un challenge dedie aux startups de robotique humanoide pour soutenir l'innovation materielle et favoriser l'emergence de nouveaux acteurs dans l'ecosysteme.",
    description: `En mars 2026, Infineon organise un challenge specialement dedie aux startups de robotique humanoide. L'objectif est de soutenir l'innovation materielle, de simplifier l'acces aux composants et de favoriser l'emergence de nouveaux acteurs dans l'humanoide, y compris dans une logique de partenariats open source.

Ce challenge s'inscrit dans un contexte de forte acceleration du marche de la robotique humanoide. En facilitant l'acces aux composants electroniques cles — capteurs, microcontroleurs, modules de puissance — Infineon cherche a abaisser les barrieres a l'entree pour les startups innovantes.

L'initiative illustre la montee en puissance des acteurs industriels traditionnels dans l'ecosysteme robotique, qui misent sur le soutien aux jeunes pousses pour integrer leurs composants au coeur des prochaines generations de robots humanoïdes.`,
    source: 'https://www.infineon.com/partners/startups/humanoid-robotics',
    sourceLabel: 'Infineon',
    pdf: '/pdfs/news_mars_3_infineon_challenge.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Infineon' },
      { aspect: 'Mecanisme', detail: 'Challenge startups dedie a la robotique humanoide' },
      { aspect: 'Objectif', detail: "Soutien a l'innovation materielle et a l'ecosysteme" },
      { aspect: 'Angle', detail: 'Startups, open source, composants pour robots humanoïdes' },
    ],
  },
  {
    slug: 'nvidia-cosmos-world-models-physical-ai',
    title: 'NVIDIA Cosmos : les world models pour la Physical AI',
    date: '2026-03-12',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 — World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "NVIDIA a presente Cosmos, une plateforme de world models permettant aux robots de mieux comprendre les lois du monde physique grace a la simulation et aux données synthetiques.",
    description: `NVIDIA a presente Cosmos, une plateforme de world models pensee pour la Physical AI. L'objectif est de permettre aux robots de mieux comprendre les lois du monde physique grace a la simulation, aux donnees synthetiques et a des modeles capables d'anticiper les consequences d'une action.

Les world models representent une avancee majeure : au lieu d'apprendre uniquement par essai-erreur dans le monde reel, les robots peuvent s'entrainer dans des simulations haute-fidelite generees par Cosmos, reduisant drastiquement le temps et le cout d'apprentissage.

Cette approche ameliore la robustesse des systemes robotiques en leur donnant une comprehension profonde de la physique — gravite, friction, collisions — rendant leurs comportements plus previsibles et fiables dans des environnements reels et varies.`,
    source: 'https://www.nvidia.com/en-us/ai/cosmos/',
    sourceLabel: 'NVIDIA',
    pdf: '/pdfs/news_mars_4_nvidia_cosmos.pdf',
    keyPoints: [
      { aspect: 'Plateforme', detail: 'NVIDIA Cosmos' },
      { aspect: 'Approche', detail: 'World models pour la Physical AI' },
      { aspect: 'Usage', detail: 'Simulation, donnees synthetiques, comprehension du monde physique' },
      { aspect: 'Objectif', detail: "Ameliorer l'apprentissage et la robustesse des robots" },
    ],
  },
  {
    slug: 'robotis-ai-sapiens-k0-open-source-humanoide',
    title: 'ROBOTIS AI Sapiens K0 : un humanoide open source pour la recherche',
    date: '2026-04-21',
    tag: 'Open source',
    bornage: 'Bornage 1 â€” Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "ROBOTIS a presente AI Sapiens K0, un humanoide open source de recherche livre avec fichiers CAD, nomenclature materielle, code source et assets de simulation pour reduire la friction de reconstruction.",
    description: `ROBOTIS a presente AI Sapiens K0, un humanoide de recherche entierement open source. La plateforme met a disposition les fichiers CAD, la nomenclature materielle, le code source et les assets de simulation afin de permettre aux chercheurs de reconstruire plus rapidement une base robotique comparable.

Le K0 mesure 1,3 metre, pese 34 kg et dispose de 23 degres de liberte. Il s'appuie sur les actionneurs Dynamixel-Q de ROBOTIS, concus pour offrir une meilleure backdrivability, une faible impedance et un controle plus fin du couple, des proprietes importantes pour la marche dynamique et les interactions physiques.

La plateforme renforce l'ecosysteme humanoide ouvert et propose une base reproductible pour entrainer et comparer des approches de Physical AI via NVIDIA Isaac Sim, l'apprentissage par renforcement et l'imitation learning.`,
    source: 'https://www.humanoidsdaily.com/news/robotis-enters-the-open-source-humanoid-arena-with-ai-sapiens-k0-platform',
    sourceLabel: 'Humanoids Daily',
    pdf: '/pdfs/news_avril_5_robotis_ai_sapiens_k0.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'ROBOTIS' },
      { aspect: 'Plateforme', detail: 'AI Sapiens K0, humanoide open source de recherche' },
      { aspect: 'Ouverture', detail: 'CAD, BoM, code source et assets de simulation publies' },
      { aspect: 'Angle veille', detail: 'Base reproductible pour Physical AI et humanoides ouverts' },
    ],
  },
  {
    slug: 'trois-world-models-3d-robotique-avril-2026',
    title: 'Trois world models 3D deviennent une infrastructure cle pour la robotique',
    date: '2026-04-21',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 â€” World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "Un panorama IA d'avril 2026 met en avant trois world models 3D publies par de grands labs, avec des usages directs pour la robotique, la generation d'environnements et les vehicules autonomes.",
    description: `Un panorama IA publie le 21 avril 2026 souligne que trois grands labs ont publie des world models 3D selon trois strategies differentes : Tencent avec HY-World 2.0 en open source commercial, NVIDIA avec Lyra 2.0 sous licence de recherche, et Alibaba avec Happy Oyster via acces anticipe.

Ces systemes cherchent a comprendre l'espace 3D, la physique et la permanence des objets afin de generer des environnements navigables. Pour la robotique, cela peut servir a creer des scenes de simulation, varier les situations d'entrainement et reduire la dependance aux essais physiques couteux.

Au-dela des demonstrations generatives, les world models deviennent une couche d'infrastructure pour l'entrainement robotique, la simulation, les environnements virtuels et les vehicules autonomes.`,
    source: 'https://www.linkedin.com/pulse/ai-daily-briefing-monday-21st-april-2026-david-wright-iyh8e',
    sourceLabel: 'LinkedIn - David Wright',
    pdf: '/pdfs/news_avril_6_world_models_3d_robotique.pdf',
    keyPoints: [
      { aspect: 'Date', detail: '21 avril 2026' },
      { aspect: 'Modeles cites', detail: 'Tencent HY-World 2.0, NVIDIA Lyra 2.0, Alibaba Happy Oyster' },
      { aspect: 'Capacite', detail: 'Generation et comprehension de scenes 3D navigables' },
      { aspect: 'Impact robotique', detail: 'Simulation, entrainement robotique et environnements synthetiques' },
    ],
  },
  {
    slug: 'hugging-face-robot-humanoide-open-source',
    title: 'Hugging Face Robot : une plateforme humanoide bipede open source',
    date: '2026-05-31',
    tag: 'Open source',
    bornage: 'Bornage 1 - Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "La veille robotique de l'INRS mentionne Hugging Face Robot comme une plateforme humanoide bipede open source et abordable, pensee pour l'apprentissage de bout en bout.",
    description: `La veille Robots, AMR et exosquelettes de l'INRS, publiee le 8 juin 2026, mentionne Hugging Face Robot comme une plateforme humanoide bipede open source et abordable pour l'apprentissage de bout en bout.

Cette actualite est rattachee au mois de mai car le bulletin INRS compile des signaux recents de l'ecosysteme robotique, dont l'ouverture de plateformes humanoides accessibles pour la recherche, le prototypage et l'entrainement de comportements robotiques.

Hugging Face, deja central dans l'IA open source, se positionne aussi sur la robotique physique. Une plateforme humanoide ouverte peut reduire les barrieres d'entree pour les chercheurs, les etudiants et les startups qui veulent tester des modeles d'apprentissage robotique sans repartir de zero.`,
    source: 'https://portaildocumentaire.inrs.fr/blog-view/60/veille-robots-amr-et-exosquelettes/2189/bulletin-de-veille-robots-amr-et-exosquelettes-8-juin-2026',
    sourceLabel: 'INRS - Veille Robots, AMR et exosquelettes',
    pdf: '/pdfs/news_mai_7_hugging_face_robot_humanoide_open_source.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Hugging Face' },
      { aspect: 'Plateforme', detail: 'Robot humanoide bipede open source' },
      { aspect: 'Objectif', detail: "Apprentissage robotique de bout en bout" },
      { aspect: 'Angle veille', detail: 'Accessibilite, open source et prototypage humanoide' },
    ],
  },
  {
    slug: 'cap-digital-demains-world-models-robotique',
    title: 'Cap Digital DEMAIN(S) : les World Models pour comprendre et simuler le monde',
    date: '2026-05-28',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 - World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "Cap Digital consacre une edition DEMAIN(S) aux World Models, presentes comme des IA capables de predire des etats du monde, simuler des situations et raisonner dans des environnements dynamiques.",
    description: `Cap Digital consacre son edition DEMAIN(S) du 28 mai 2026 aux World Models. La publication explique que ces modeles cherchent a predire des etats du monde, simuler des situations, anticiper ce qui va se passer et raisonner dans des environnements dynamiques.

La source relie directement ces capacites a des secteurs comme la robotique, l'industrie ou la sante. Elle met aussi en avant plusieurs briques techniques importantes : architectures JEPA, modelisation temporelle, simulation physique, environnements 3D, multimodalite native et apprentissage par interaction.

Les World Models peuvent aider un robot a anticiper une trajectoire, comprendre une interaction physique et prendre de meilleures decisions dans un environnement reel ou simule.`,
    source: 'https://www.capdigital.com/decouvrez-notre-nouvelle-edition-de-demains-dediee-aux-world-models/',
    sourceLabel: 'Cap Digital',
    pdf: '/pdfs/news_mai_8_cap_digital_world_models_robotique.pdf',
    keyPoints: [
      { aspect: 'Evenement', detail: 'DEMAIN(S) - les World Models, 28 mai 2026' },
      { aspect: 'Capacite', detail: 'Predire des etats du monde et simuler des situations' },
      { aspect: 'Briques', detail: 'Simulation physique, environnements 3D, multimodalite et interaction' },
      { aspect: 'Impact robotique', detail: 'Anticipation de trajectoires, interactions physiques et decision en environnement dynamique' },
    ],
  },
  {
    slug: 'figure-ai-humanoide-usines-maisons',
    title: 'Figure AI : un humanoide generaliste pour les usines et les maisons',
    date: '2026-06-30',
    tag: 'Humanoide',
    bornage: 'Bornage 1 - Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "Robot Magazine analyse la trajectoire de Figure AI, startup valorisee 39 milliards de dollars, qui veut industrialiser des robots humanoïdes capables d'agir dans les usines, la logistique puis les environnements domestiques.",
    description: `Robot Magazine revient sur la progression de Figure AI, fondee en 2022 par Brett Adcock, et sur son ambition de placer des robots humanoides generalistes dans les usines, les entrepots puis, a terme, dans les maisons. L'entreprise illustre la bascule de la robotique humanoide vers une logique industrielle : levees de fonds massives, pilotes chez BMW et construction d'une usine dediee a la production de robots.

L'article met en avant Figure 02 comme premier deploiement industriel significatif, avec des tests prolonges dans l'usine BMW de Spartanburg, puis Figure 03 comme generation pensee pour des usages plus larges. La partie IA repose sur Helix, un modele Vision-Language-Action embarque qui transforme les images et les consignes en commandes motrices sans pipeline robotique classique.

L'enjeu depasse la demonstration : une startup humanoide doit aussi prouver sa capacite a produire, collecter des donnees terrain et reduire les couts. La prudence reste necessaire, car la valorisation repose encore beaucoup sur le potentiel et les deploiements massifs ne sont pas encore confirmes.`,
    source: 'https://www.robot-magazine.fr/la-startup-qui-veut-mettre-un-humanoide-dans-chaque-usine-et-peut-etre-dans-chaque-maison/?utm_source=rss&utm_medium=rss&utm_campaign=la-startup-qui-veut-mettre-un-humanoide-dans-chaque-usine-et-peut-etre-dans-chaque-maison',
    sourceLabel: 'Robot Magazine',
    pdf: '/pdfs/news_juin_9_figure_ai_humanoide_usines_maisons.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Figure AI, startup americaine fondee en 2022' },
      { aspect: 'Robot', detail: 'Figure 02 pour les pilotes industriels, Figure 03 pour des usages plus polyvalents' },
      { aspect: 'IA', detail: 'Helix, modele Vision-Language-Action embarque' },
      { aspect: 'Angle veille', detail: 'Passage du prototype humanoide a une logique de production industrielle' },
    ],
  },
  {
    slug: 'vivatech-2026-robots-humanoides-realite-industrielle',
    title: 'VivaTech 2026 : les robots humanoides deviennent une realite industrielle',
    date: '2026-06-18',
    tag: 'Humanoide',
    bornage: 'Bornage 1 - Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "A VivaTech 2026, les demonstrations de robots humanoïdes ont confirme la montee en maturite de l'Embodied AI, avec des cas d'usage plus concrets pour l'industrie, la logistique et la maintenance.",
    description: `Robot Magazine presente VivaTech 2026 comme une edition charniere pour la robotique humanoide. Les demonstrations observees les 17 et 18 juin a Paris montrent des robots capables de marcher, manipuler des objets, interagir avec des humains et viser des taches professionnelles concretes.

L'article insiste sur l'Embodied AI : l'IA ne reste plus seulement dans les logiciels, elle s'incarne dans des machines capables d'agir dans le monde physique. Des plateformes comme KANGAROO de PAL Robotics illustrent la volonte europeenne de rester presente dans cette course, avec une approche tournee vers les usages industriels, logistiques et scientifiques.

Les entreprises cherchent a demontrer un retour sur investissement face a la penurie de main-d'oeuvre, aux taches repetitives et aux enjeux de souverainete industrielle.`,
    source: 'https://www.robot-magazine.fr/vivatech-2026-lannee-ou-les-robots-humanoides-sont-devenus-une-realite-industrielle/?utm_source=rss&utm_medium=rss&utm_campaign=vivatech-2026-lannee-ou-les-robots-humanoides-sont-devenus-une-realite-industrielle',
    sourceLabel: 'Robot Magazine',
    pdf: '/pdfs/news_juin_10_vivatech_2026_robots_humanoides.pdf',
    keyPoints: [
      { aspect: 'Evenement', detail: 'VivaTech 2026, Paris, 17 et 18 juin' },
      { aspect: 'Tendance', detail: 'L Embodied AI rapproche IA et action physique' },
      { aspect: 'Exemple', detail: 'KANGAROO de PAL Robotics comme vitrine europeenne' },
      { aspect: 'Angle veille', detail: 'Humanoides orientes industrie, logistique, maintenance et ROI' },
    ],
  },
  {
    slug: 'alia-humanoid-open-source-developpement-juillet-2026',
    title: 'Alia Humanoid : un humanoide open source en developpement ouvert',
    date: '2026-07-18',
    tag: 'Open source',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "Alia Humanoid documente un nouveau jalon de son humanoide open source : la boucle de contrôle de la cheville a ete validee sur banc a 625 Hz, avec des ameliorations du suivi des articulations et du demarrage a chaud.",
    description: `Alia Humanoid documente publiquement un nouveau jalon de son humanoide open source. La boucle de controle de la cheville a ete validee sur banc a 625 Hz, avec des ameliorations du suivi des articulations, du demarrage a chaud et de la securite du mouvement.

Le projet publie aussi une note technique sur la reconstruction deterministe des offsets au demarrage et fait evoluer le logiciel vers une licence GPLv3. La feuille de route prevoit une ouverture progressive des composants mecaniques, des STL aux futures sources CAD.

Le projet avance par iterations materielles et logicielles partagees, en distinguant les validations en simulation des validations sur materiel.`,
    source: 'https://github.com/aliahumanoid/alia-humanoid-core',
    sourceLabel: 'Alia Humanoid - GitHub',
    pdf: '/pdfs/news_juillet_11_alia_humanoid_open_source.pdf',
    keyPoints: [
      { aspect: 'Projet', detail: 'Alia Humanoid, robot humanoide a actionnement par tendons' },
      { aspect: 'Avancee', detail: 'Boucle de controle de cheville validee a 625 Hz sur banc' },
      { aspect: 'Ouverture', detail: 'Firmware, documentation materielle et STL publics' },
      { aspect: 'Angle veille', detail: 'Reproductibilite et developpement open source d une plateforme humanoide' },
    ],
  },
  {
    slug: 'xiaomi-robotics-u0-world-model-juillet-2026',
    title: 'Xiaomi-Robotics-U0 : un World Model pour les robots',
    date: '2026-07-13',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 — World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "Xiaomi presente Xiaomi-Robotics-U0, un modele de monde autoregressif de 38 milliards de parametres capable de generer des scenes robotiques multi-vues, des transferts d embodiment et des videos d interaction.",
    description: `Xiaomi presente Xiaomi-Robotics-U0, un modele de monde autoregressif de 38 milliards de parametres entraine pour l intelligence incarnee. Le modele relie generation d images, generation de scenes robotiques multi-vues, transfert d embodiment et generation de videos robotiques.

Le modele peut produire des observations robotiques physiquement plausibles et predire des interactions futures a partir d une image, d une consigne et d une action. Xiaomi met egalement en avant une acceleration FlashAR+ destinee a rendre la generation plus exploitable.

U0 utilise les world models comme moteurs de donnees synthetiques pour diversifier l entrainement des politiques robotiques et ameliorer leur robustesse sur des taches de manipulation.`,
    source: 'https://robotics.xiaomi.com/xiaomi-robotics-u0.html',
    sourceLabel: 'Xiaomi Robotics',
    pdf: '/pdfs/news_juillet_12_xiaomi_robotics_u0_world_model.pdf',
    keyPoints: [
      { aspect: 'Modele', detail: 'Xiaomi-Robotics-U0, world foundation model de 38 milliards de parametres' },
      { aspect: 'Capacites', detail: 'Scenes robotiques multi-vues, transfert d embodiment et videos d interaction' },
      { aspect: 'Architecture', detail: 'Modele multimodal autoregressif avec acceleration FlashAR+' },
      { aspect: 'Angle veille', detail: 'Generation de donnees synthetiques pour l entrainement robotique' },
    ],
  },
  {
    slug: 'nvidia-world-action-models-manipulation-robotique-aout-2026',
    title: 'NVIDIA : les World Action Models pour la manipulation robotique',
    date: '2026-08-04',
    tag: 'IA & Robotique',
    bornage: 'Bornage 2 — World Models IA : comprendre le monde physique pour la robotique',
    bornageId: 'B2',
    summary: "NVIDIA explique comment les World Action Models associent un modele video du monde a une politique robotique pour predire l evolution d une scene lorsqu une action est executee.",
    description: `NVIDIA explique comment les World Action Models (WAM) peuvent associer un modele video du monde a une politique robotique. Au lieu de seulement reconnaitre une scene, le systeme cherche a predire son evolution lorsqu une action est executee.

Cette approche apporte un a priori physique aux politiques de manipulation : le robot peut evaluer les consequences probables d un mouvement avant de l appliquer. NVIDIA presente Cosmos 3, modele de monde ouvert, comme une base pour construire ces systemes specialises.

Le world model devient une brique directement reliee au controle et a la planification, au-dela de la generation de videos ou de simulations.`,
    source: 'https://developer.nvidia.com/blog/beyond-vlas-how-world-action-models-reshape-robot-manipulation/',
    sourceLabel: 'NVIDIA Developer Blog',
    pdf: '/pdfs/news_aout_13_nvidia_world_action_models_robotique.pdf',
    keyPoints: [
      { aspect: 'Concept', detail: 'World Action Model, modele de monde couple a une politique d action' },
      { aspect: 'Capacite', detail: 'Prediction de l evolution d une scene conditionnee par une action' },
      { aspect: 'Plateforme', detail: 'NVIDIA Cosmos 3 comme base ouverte pour la Physical AI' },
      { aspect: 'Angle veille', detail: 'Passage des world models vers la manipulation et le controle robotique' },
    ],
  },
  {
    slug: 'xpeng-iron-financement-robotique-humanoide-aout-2026',
    title: 'XPENG Robotics leve plus de 900 millions de dollars',
    date: '2026-08-24',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "XPENG annonce une levee de plus de 900 millions de dollars pour accelerer la production de ses robots humanoïdes et les iterations de ses modèles de Physical AI.",
    description: `XPENG annonce une levee de plus de 900 millions de dollars pour son activite robotique, valorisee a plus de 6,3 milliards de dollars. Ce financement doit accelerer la production de robots humanoides et les iterations de ses modeles de Physical AI.

Le robot humanoide XPENG IRON est developpe comme une plateforme generaliste : il combine une architecture mecanique integree, 76 degres de liberte et une informatique embarquee fondee sur trois puces Turing AI. XPENG vise une production de masse d ici la fin de 2026.

L industrialisation des humanoides depend autant du financement, de la fabrication et de la qualite industrielle que des performances de l IA embarquee.`,
    source: 'https://www.xpeng.com/pressroom/news/01a03797fccda01e0de68a02a256006a',
    sourceLabel: 'XPENG - communique officiel',
    pdf: '/pdfs/news_aout_14_xpeng_iron_financement_robotique.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'XPENG Robotics, entreprise de Physical AI et de robotique humanoide' },
      { aspect: 'Financement', detail: 'Plus de 900 millions de dollars, valorisation superieure a 6,3 milliards' },
      { aspect: 'Robot', detail: 'XPENG IRON, plateforme generaliste de 76 degres de liberte' },
      { aspect: 'Angle veille', detail: 'Passage de la R&D humanoide a la production et au deploiement commercial' },
    ],
  },
  {
    slug: 'generalist-gen-1-5-apprentissage-demonstration-aout-2026',
    title: 'Generalist GEN-1.5 : apprendre un geste robotique apres une demonstration',
    date: '2026-08-19',
    tag: 'IA & Robotique',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "La startup Generalist presente GEN-1.5, un modele robotique capable d'executer certaines taches courtes apres une seule demonstration de 3 a 12 secondes, sans nouvel entrainement.",
    description: `Generalist a annonce GEN-1.5 le 19 aout 2026. Ce modele de fondation pour la robotique utilise une courte sequence de demonstration dans son contexte pour deduire la tache a effectuer. Selon l'entreprise, il peut reproduire certaines manipulations apres 3 a 12 secondes d'exemple, sans ajustement de ses poids.

Generalist rapporte un taux de reussite moyen de 59 % sur dix taches courtes avec une seule demonstration. Avec environ cinq minutes de donnees et dix etapes d'adaptation, ce taux atteint 83 %. Le modele peut aussi enchainer deux demonstrations et, dans certains cas, transferer au robot un geste montre par une personne.

Ces resultats restent limites a des manipulations simples et de courte duree, evaluees par Generalist. Pour le bornage 1, ils illustrent la progression d'une startup qui cherche a rendre les robots plus rapides a programmer pour de nouvelles taches physiques.`,
    source: 'https://generalistai.com/blog/gen-1.5',
    sourceLabel: 'Generalist AI - annonce officielle',
    pdf: '/pdfs/news_aout_15_generalist_gen_1_5.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Generalist AI, startup specialisee dans les modeles de fondation robotiques' },
      { aspect: 'Apprentissage', detail: 'Une demonstration de 3 a 12 secondes, sans fine-tuning pour les essais one-shot' },
      { aspect: 'Resultat annonce', detail: '59 % de reussite moyenne sur dix taches courtes en one-shot' },
      { aspect: 'Limite', detail: 'Manipulations simples et de courte duree ; resultats communiques par l entreprise' },
    ],
  },
  {
    slug: 'world-labs-atlas-world-model-robotique-septembre-2026',
    title: 'World Labs Atlas : un world model pour simuler des scenes robotiques',
    date: '2026-09-01',
    tag: 'World model',
    bornage: 'Bornage 2 — World Models IA pour la robotique',
    bornageId: 'B2',
    summary: 'World Labs presente Atlas, un modele multimodal capable de reconstruire des scenes en 3D et de generer de nouvelles vues utiles aux simulations de navigation et de manipulation robotiques.',
    description: `World Labs a presente Atlas le 1er septembre 2026. Ce modele multimodal exploite du texte, des images, des videos et des donnees 3D pour generer ou reconstruire des scenes coherentes dans l'espace. Il peut produire des images et des videos avec un controle explicite de la camera et reconstituer des environnements a partir de quelques vues.

Pour la robotique, World Labs montre un usage Real-to-Sim : Atlas reconstruit un espace a partir d'enregistrements reels, puis genere les images RGB et les cartes de profondeur qu'un robot verrait sur differents parcours. Le meme principe peut aider a varier objets, eclairage et mouvements dans une simulation de manipulation.

Cette annonce concerne directement le bornage 2, car elle relie un modele de monde a la creation de donnees et d'environnements d'entrainement robotiques. Les exemples publies sont des demonstrations de recherche ; ils ne prouvent pas a eux seuls un deploiement industriel generalise.`,
    source: 'https://www.worldlabs.ai/blog/atlas',
    sourceLabel: 'World Labs - annonce officielle',
    pdf: '/pdfs/news_septembre_16_world_labs_atlas.pdf',
    keyPoints: [
      { aspect: 'Modele', detail: 'Atlas, modele de monde multimodal de World Labs' },
      { aspect: 'Capacites', detail: 'Generation de vues controlees et reconstruction 3D depuis quelques images' },
      { aspect: 'Usage robotique', detail: 'Real-to-Sim pour navigation et manipulation, avec vues RGB et profondeur' },
      { aspect: 'Statut', detail: 'Acces anticipe ; demonstrations de recherche publiees par World Labs' },
    ],
  },
  {
    slug: 'figure-helix-2-5-generalisation-humanoide-septembre-2026',
    title: 'Figure Helix 2.5 : un humanoide teste dans 30 maisons inconnues',
    date: '2026-09-17',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: 'La startup Figure annonce avoir evalue Helix 2.5 sur trois taches domestiques dans 30 maisons inconnues du robot, sans collecte de donnees ni adaptation dans ces lieux.',
    description: `Figure a presente Helix 2.5 le 17 septembre 2026. La startup a entraine son modele robotique sur Index, un jeu de donnees de comportements humains, puis l'a evalue dans 30 maisons qu'il n'avait pas vues pendant l'entrainement. Les trois comportements testes sont ranger des objets, plier des serviettes et faire un lit.

Selon Figure, le pre-entrainement sur Index porte le taux de reussite de 9 % a 56 % dans une comparaison ou les donnees propres aux taches et les autres parametres sont maintenus constants. Le robot ne collecte pas de nouvelles donnees dans les maisons de test et ses poids n'y sont pas adaptes. Les taches ont toutefois ete preparees avec des donnees provenant d'autres environnements.

Pour le bornage 1, l'interet est la capacite annoncee d'une startup humanoide a reutiliser une meme base d'apprentissage dans des lieux differents. Les resultats sont publies par Figure ; ils portent sur trois comportements et ne demontrent pas encore une autonomie generale.`,
    source: 'https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization',
    sourceLabel: 'Figure - annonce officielle',
    pdf: '/pdfs/news_septembre_17_figure_helix_2_5.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Figure, startup de robotique humanoide' },
      { aspect: 'Evaluation', detail: 'Trois comportements dans 30 maisons inconnues du robot' },
      { aspect: 'Comparaison annoncee', detail: '9 % de reussite sans pre-entrainement Index contre 56 % avec Index' },
      { aspect: 'Limite', detail: 'Taches preparees ailleurs ; evaluation et resultats publies par Figure' },
    ],
  },
  {
    slug: 'agile-robots-nvidia-agile-one-sn-octobre-2026',
    title: 'Agile ONE SN : un humanoide de recherche cle en main avec NVIDIA',
    date: '2026-10-21',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "La startup allemande Agile Robots lance avec NVIDIA l'Agile ONE SN, un humanoide compact livre preconfigure avec Jetson Thor et Isaac GR00T pour les laboratoires de recherche.",
    description: `Agile Robots a presente l'Agile ONE SN le 21 octobre 2026, lors de la GTC de NVIDIA a Berlin. Ce robot humanoide compact mesure environ 1,40 m et reprend le corps de l'Agile ONE S. Il embarque le calculateur NVIDIA Jetson Thor et la pile logicielle Isaac GR00T, deja installes et configures.

L'objectif est de faire gagner du temps aux laboratoires : au lieu d'assembler materiel et logiciels, les chercheurs recoivent une plateforme prete a entrainer et tester des competences robotiques. Ces competences doivent ensuite pouvoir etre transferees vers l'Agile ONE, la version industrielle grande taille. NVIDIA cite l'interet d'institutions comme Stanford et l'ETH Zurich.

La disponibilite est annoncee pour debut 2027. Agile Robots vise 1 000 a 2 000 humanoides produits l'an prochain, un objectif de l'entreprise et non un volume confirme. Pour le bornage 1, l'annonce montre une startup europeenne qui s'appuie sur l'ecosysteme NVIDIA pour se faire une place sur le marche des humanoides.`,
    source: 'https://www.agile-robots.com/en/news/detail/agile-robots-launches-agile-one-sn/',
    sourceLabel: 'Agile Robots - annonce officielle',
    pdf: '/pdfs/news_octobre_18_agile_one_sn.pdf',
    keyPoints: [
      { aspect: 'Acteurs', detail: 'Agile Robots (Munich) avec NVIDIA, presentation a la GTC Berlin' },
      { aspect: 'Plateforme', detail: 'Humanoide de 1,40 m, Jetson Thor et Isaac GR00T preconfigures' },
      { aspect: 'Cible', detail: 'Laboratoires de recherche, avec transfert vers l Agile ONE industriel' },
      { aspect: 'Limite', detail: 'Disponible debut 2027 ; objectifs de production annonces par l entreprise' },
    ],
  },
  {
    slug: 'google-deepmind-genie-4-world-model-octobre-2026',
    title: 'Genie 4 : le world model de Google DeepMind simule un humanoide',
    date: '2026-10-27',
    tag: 'World model',
    bornage: 'Bornage 2 — World Models IA pour la robotique',
    bornageId: 'B2',
    summary: 'Google DeepMind presente Genie 4, un world model qui genere des environnements interactifs en temps reel et montre son usage pour simuler un robot humanoide guide par Gemini.',
    description: `Google DeepMind a annonce Genie 4 le 27 octobre 2026. Ce modele genere en temps reel des environnements interactifs dans lesquels on peut se deplacer et agir. Par rapport a Genie 3, il ameliore la physique, les mouvements humains et ajoute l'audio et le dialogue.

DeepMind a montre un usage robotique : Genie 4 simule le robot humanoide Apollo d'Apptronik jouant aux dames, pendant qu'un modele Gemini decoupe la tache en etapes et les transmet au world model. L'idee est de tester le comportement d'un robot dans un monde genere avant de le faire agir dans le monde reel.

Genie 4 est pour l'instant un apercu de recherche reserve a des testeurs selectionnes. Google n'a publie que des demonstrations choisies, sans evaluation chiffree ni etude de transfert vers un vrai robot. Pour le bornage 2, c'est un signal fort : un grand laboratoire positionne explicitement son world model comme outil de simulation pour la robotique.`,
    source: 'https://www.techtarget.com/news/google-genie-4-brings-world-models-closer-to-robot-and-ai-testing/873464/',
    sourceLabel: 'TechTarget',
    pdf: '/pdfs/news_octobre_19_genie_4.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Google DeepMind, successeur de Genie 3' },
      { aspect: 'Capacites', detail: 'Mondes interactifs en temps reel, physique amelioree, audio' },
      { aspect: 'Usage robotique', detail: 'Simulation de l humanoide Apollo pilote par un modele Gemini' },
      { aspect: 'Limite', detail: 'Apercu de recherche ; demonstrations sans evaluation chiffree' },
    ],
  },
  {
    slug: 'agility-robotics-nasdaq-aglt-novembre-2026',
    title: 'Agility Robotics entre en bourse : premier fabricant d humanoides cote aux Etats-Unis',
    date: '2026-11-05',
    tag: 'Humanoide',
    bornage: 'Bornage 1 — Startups robotique & open source humanoide',
    bornageId: 'B1',
    summary: "La startup Agility Robotics, qui fabrique l'humanoide Digit, fait ses debuts au Nasdaq sous le symbole AGLT apres sa fusion avec le SPAC Churchill Capital Corp XI.",
    description: `Agility Robotics a fait ses debuts au Nasdaq le 5 novembre 2026, sous le symbole AGLT. L'entreprise devient le premier fabricant d'humanoïdes "pure player" cote aux Etats-Unis. L'introduction passe par une fusion avec le SPAC Churchill Capital Corp XI, approuvee par ses actionnaires le 2 novembre et finalisee le 4 novembre.

L'operation apporte environ 465 millions de dollars bruts : environ 164 millions issus du SPAC apres rachats, 201 millions d'un placement prive mene par Foxconn, et 100 millions leves juste apres l'annonce. L'action a ouvert a 11,26 dollars, au-dessus du prix de reference de 10 dollars.

Agility fabrique Digit, un humanoide deja deploye en logistique, notamment chez GXO. Pour le bornage 1, c'est une etape importante : une startup humanoide passe du capital-risque aux marches publics. Il faudra suivre le cours et les resultats financiers, car les volumes de deploiement restent modestes face a la valorisation.`,
    source: 'https://gcn.com/humanoid-robot-agility-robotics-becomes-first/23082/',
    sourceLabel: 'GCN',
    pdf: '/pdfs/news_novembre_20_agility_nasdaq.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Agility Robotics, fabricant de l humanoide Digit' },
      { aspect: 'Operation', detail: 'Fusion avec le SPAC Churchill Capital Corp XI, cotation Nasdaq AGLT le 5 novembre' },
      { aspect: 'Financement', detail: 'Environ 465 M$ bruts, dont un placement prive mene par Foxconn' },
      { aspect: 'Limite', detail: 'Valorisation elevee face a des deploiements encore limites' },
    ],
  },
  {
    slug: 'runway-praxis-1-world-action-model-novembre-2026',
    title: 'Praxis-1 : Runway publie en open source un world action model pour robots',
    date: '2026-11-11',
    tag: 'World model',
    bornage: 'Bornage 2 — World Models IA pour la robotique',
    bornageId: 'B2',
    summary: "Runway rend disponible Praxis-1, un modele de 27 milliards de parametres qui predit a la fois la video et les actions d'un robot, publie en poids ouverts sous licence Apache 2.0.",
    description: `Runway, connu pour ses modèles de generation video, a publie Praxis-1 le 11 novembre 2026. C'est un "world action model" : un modele mixture-of-experts de 27 milliards de parametres qui predit en meme temps la suite d'une video et les actions que le robot doit faire.

Les poids sont ouverts sous licence Apache 2.0, usage commercial compris, avec le code d'inference et de fine-tuning. Le modele est disponible sur GitHub et Hugging Face avec support LeRobot, et tourne sur GPU NVIDIA comme sur Jetson Thor. Noble Machines, Standard Bots et Ultra sont partenaires de lancement.

Runway annonce 46,2 % de reussite sur le benchmark RoboLab-120, devant Cosmos3 Nano et pi0.5. Ces chiffres viennent de Runway, et l'article note des affirmations contradictoires sur son classement. Pour le bornage 2, c'est un signal fort : un acteur de la video generative transforme son savoir-faire en world model pour la robotique, en open source.`,
    source: 'https://www.therobotreport.com/runways-praxis-1-world-action-model-for-robotics-is-now-available/',
    sourceLabel: 'The Robot Report',
    pdf: '/pdfs/news_novembre_21_runway_praxis_1.pdf',
    keyPoints: [
      { aspect: 'Acteur', detail: 'Runway, specialiste de la video generative' },
      { aspect: 'Modele', detail: 'MoE de 27 Md de parametres, predit video et actions ensemble' },
      { aspect: 'Ouverture', detail: 'Poids Apache 2.0, GitHub, Hugging Face et LeRobot' },
      { aspect: 'Limite', detail: 'Benchmarks annonces par Runway ; classement RoboLab contradictoire' },
    ],
  },
];

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
