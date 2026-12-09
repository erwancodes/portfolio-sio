export type TypeRealisation = 'TP' | 'Stage' | 'RP';

import cybernewsScreen from '../assets/realisations/ap-cybernews/screen.png';

export interface SousCompetence {
  code: string;
  label: string;
}

export interface Competence {
  code: string;
  title: string;
  sousCompetences: SousCompetence[];
}

export type Preuve =
  | { type: 'image'; src: string; caption?: string }
  | { type: 'pdf'; href: string; label: string; caption?: string }
  | { type: 'lien'; href: string; label: string; caption?: string }
  | { type: 'code'; language?: string; content: string; caption?: string };

export type Bloc = 'B1' | 'B2' | 'B3';

export interface PreuvesParBloc {
  bloc: Bloc;
  obligatoire?: boolean;
  preuves: Preuve[];
}

export interface Realisation {
  slug: string;
  nom: string;
  type: TypeRealisation;
  periode?: string;
  resume?: string;
  /** Activites du referentiel mobilisees, au format "B1.x-y" : competence officielle B1.x (B1.1 a B1.6), activite n°y de cette competence. */
  sousCompetences: string[];
  /** Histoire de la RP : problematique, besoin, environnement humain. */
  contexte?: string;
  /** Stack technique : langages, frameworks, OS, outils. */
  environnementTechno?: string[];
  /** Preuves regroupees par bloc. B1 obligatoire ; B2/B3 pour valoriser. */
  preuves?: PreuvesParBloc[];
}

export const competencesB1: Competence[] = [
  {
    code: 'B1.1',
    title: 'Gerer le patrimoine informatique',
    sousCompetences: [
      { code: 'B1.1-1', label: 'Recenser et identifier les ressources numeriques' },
      { code: 'B1.1-2', label: 'Exploiter des referentiels, normes et standards adoptes par le prestataire informatique' },
      { code: 'B1.1-3', label: "Mettre en place et verifier les niveaux d'habilitation associes a un service" },
      { code: 'B1.1-4', label: "Verifier les conditions de la continuite d'un service informatique" },
      { code: 'B1.1-5', label: 'Gerer des sauvegardes' },
      { code: 'B1.1-6', label: "Verifier le respect des regles d'utilisation des ressources numeriques" },
    ],
  },
  {
    code: 'B1.2',
    title: "Repondre aux incidents et aux demandes d'assistance et d'evolution",
    sousCompetences: [
      { code: 'B1.2-1', label: 'Collecter, suivre et orienter des demandes' },
      { code: 'B1.2-2', label: 'Traiter des demandes concernant les services reseau et systeme, applicatifs' },
      { code: 'B1.2-3', label: 'Traiter des demandes concernant les applications' },
    ],
  },
  {
    code: 'B1.3',
    title: "Developper la presence en ligne de l'organisation",
    sousCompetences: [
      { code: 'B1.3-1', label: "Participer a la valorisation de l'image de l'organisation sur les medias numeriques en tenant compte du cadre juridique et des enjeux economiques" },
      { code: 'B1.3-2', label: "Referencer les services en ligne de l'organisation et mesurer leur visibilite" },
      { code: 'B1.3-3', label: "Participer a l'evolution d'un site Web exploitant les donnees de l'organisation" },
    ],
  },
  {
    code: 'B1.4',
    title: 'Travailler en mode projet',
    sousCompetences: [
      { code: 'B1.4-1', label: "Analyser les objectifs et les modalites d'organisation d'un projet" },
      { code: 'B1.4-2', label: 'Planifier les activites' },
      { code: 'B1.4-3', label: "Evaluer les indicateurs de suivi d'un projet et analyser les ecarts" },
    ],
  },
  {
    code: 'B1.5',
    title: 'Mettre a disposition des utilisateurs un service informatique',
    sousCompetences: [
      { code: 'B1.5-1', label: "Realiser les tests d'integration et d'acceptation d'un service" },
      { code: 'B1.5-2', label: 'Deployer un service' },
      { code: 'B1.5-3', label: "Accompagner les utilisateurs dans la mise en place d'un service" },
    ],
  },
  {
    code: 'B1.6',
    title: 'Organiser son developpement professionnel',
    sousCompetences: [
      { code: 'B1.6-1', label: "Mettre en place son environnement d'apprentissage personnel" },
      { code: 'B1.6-2', label: 'Mettre en oeuvre des outils et strategies de veille informationnelle' },
      { code: 'B1.6-3', label: 'Gerer son identite professionnelle' },
      { code: 'B1.6-4', label: 'Developper son projet professionnel' },
    ],
  },
];

export const realisations: Realisation[] = [
  {
    slug: 'ap-cybernews',
    nom: 'AP — CyberNews',
    type: 'TP',
    periode: '2026',
    resume:
      'Site Web de veille cybersecurite developpe en PHP/MySQL : consultation de news classees par categorie, fiches detaillees, sources externes et documents PDF associes.',
    sousCompetences: ['B1.3-1', 'B1.3-3', 'B1.5-1', 'B1.5-2', 'B1.6-2'],
    contexte:
      'CyberNews est une realisation d\'atelier professionnel dont l\'objectif est de presenter des actualites importantes en cybersecurite, avec un focus sur les donnees personnelles. Le site sert de support de veille : l\'utilisateur consulte les informations par categorie, ouvre une fiche detaillee et accede aux sources externes ainsi qu\'aux documents PDF conserves dans le projet.\n\nLe dossier du projet contient une application PHP proceduralisee autour de plusieurs fichiers : une page d\'accueil, une page detaillee de news, un menu dynamique, une connexion MySQL, une feuille de style, un logo, un dossier de documents PDF et un dump SQL. La base `esa_cybernewsbd` contient les tables `categories` et `news`, reliees par une cle etrangere, afin d\'organiser les actualites par themes.\n\nLe contenu de veille reference plusieurs cas concrets : fuite de donnees chez Bouygues Telecom, attaques DDoS contre Glitz Paris, cyberattaque des lycees des Hauts-de-France, fuite Inovie Labosud, faille GLPI, Urssaf Pajemploi, CAF, ministere de l\'Interieur, HubEE, sanctions CNIL, KeepCool, ministere des Sports, ANTS et Rockstar Games. Chaque entree stocke un titre, un auteur, une date, un resume, une source Web, un PDF source et une categorie.\n\nUne attention particuliere a ete portee a la securite applicative : validation de l\'identifiant de news avec `FILTER_VALIDATE_INT`, requetes preparees pour charger une fiche, echappement des sorties HTML avec `htmlspecialchars`, ouverture securisee des liens externes avec `rel="noopener noreferrer"` et encodage `utf8mb4` pour la base de donnees. Le menu est genere dynamiquement depuis MySQL, ce qui permet d\'ajouter des categories ou des news sans modifier le HTML.',
    environnementTechno: [
      'PHP 8.2',
      'MySQL 8.3',
      'Apache / environnement local',
      'mysqli',
      'HTML5',
      'CSS3',
      'phpMyAdmin',
      'UTF-8 / utf8mb4',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: cybernewsScreen.src,
            caption:
              'Capture de la page CyberNews : menu dynamique des categories, fiche detaillee d\'une news, metadonnees, liens source et resume.',
          },
          {
            type: 'code',
            language: 'sql',
            caption: 'Modele de donnees : categories et news avec relation entre les deux tables.',
            content:
              'CREATE TABLE IF NOT EXISTS `categories` (\n  `idCategorie` int NOT NULL AUTO_INCREMENT,\n  `nomCategorie` varchar(38) NOT NULL,\n  PRIMARY KEY (`idCategorie`)\n);\n\nCREATE TABLE IF NOT EXISTS `news` (\n  `idNews` int NOT NULL AUTO_INCREMENT,\n  `titreNews` varchar(255) NOT NULL,\n  `auteurNews` varchar(38) NOT NULL,\n  `dateNews` date NOT NULL,\n  `resumeNews` text NOT NULL,\n  `lienNews` varchar(255) NOT NULL,\n  `pdfNews` varchar(255) NOT NULL,\n  `categoriesNews` int NOT NULL,\n  PRIMARY KEY (`idNews`),\n  KEY `fk_Categorie` (`categoriesNews`)\n);\n\nALTER TABLE `news`\n  ADD CONSTRAINT `fk_Categorie`\n  FOREIGN KEY (`categoriesNews`) REFERENCES `categories` (`idCategorie`);',
          },
          {
            type: 'code',
            language: 'php',
            caption: 'Connexion a MySQL, encodage utf8mb4 et detection des tables attendues.',
            content:
              '$esaConnexion = mysqli_connect("localhost", "root", "", "esa_cybernewsbd");\n\nif (!$esaConnexion) {\n    die("La connexion a la base de donnees a echoue.");\n}\n\nmysqli_set_charset($esaConnexion, "utf8mb4");\n\n$esaTableCategories = esaTrouverNomTable($esaConnexion, "esa_categorie", "categories");\n$esaTableNews = esaTrouverNomTable($esaConnexion, "esa_news", "news");',
          },
          {
            type: 'code',
            language: 'php',
            caption: 'Securisation de la fiche news : validation de l\'ID, requete preparee et echappement HTML.',
            content:
              '$idNews = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);\n\n$requeteNews = mysqli_prepare(\n    $esaConnexion,\n    "SELECT n.idNews, n.titreNews, n.auteurNews, n.dateNews, n.resumeNews, n.lienNews, n.pdfNews, c.nomCategorie\n     FROM {$esaTableNews} AS n\n     INNER JOIN {$esaTableCategories} AS c ON n.categoriesNews = c.idCategorie\n     WHERE n.idNews = ?"\n);\n\nmysqli_stmt_bind_param($requeteNews, "i", $idNews);\n\necho htmlspecialchars($newsCourante[\'titreNews\']);',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'php',
            caption: 'Menu dynamique : categories chargees depuis la base, puis news associees a chaque categorie.',
            content:
              '$requeteCategories = mysqli_query(\n    $esaConnexion,\n    "SELECT idCategorie, nomCategorie FROM {$esaTableCategories} ORDER BY nomCategorie ASC"\n);\n\n$requeteNews = mysqli_prepare(\n    $esaConnexion,\n    "SELECT idNews, titreNews\n     FROM {$esaTableNews}\n     WHERE categoriesNews = ?\n     ORDER BY dateNews DESC"\n);',
          },
          {
            type: 'code',
            language: 'html',
            caption: 'Page d\'accueil : presentation du site et objectif de veille cybersecurite.',
            content:
              '<h2>Presentation du site</h2>\n<p>Ce site a pour objectif de vous presenter les news les plus importantes de ces derniers mois en matiere de cybersecurite.</p>\n<p>Les news presentees traitent plus particulierement de la cybersecurite autour des donnees personnelles.</p>\n<p>Chaque article propose une source externe et une version imprimable pour conserver l\'information.</p>',
          },
        ],
      },
      {
        bloc: 'B3',
        preuves: [
          {
            type: 'code',
            language: 'php',
            caption: 'Acces aux sources et aux documents PDF pour justifier chaque actualite de veille.',
            content:
              '<a href="<?php echo htmlspecialchars($newsCourante[\'lienNews\']); ?>" target="_blank" rel="noopener noreferrer">Consulter la source</a>\n<a href="esa_news_pdf.php?id=<?php echo (int) $newsCourante[\'idNews\']; ?>" target="_blank" rel="noopener noreferrer">Version PDF imprimable</a>\n<a href="<?php echo htmlspecialchars($newsCourante[\'pdfNews\']); ?>" target="_blank" rel="noopener noreferrer">Document source PDF</a>',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Exemples de categories et de sujets presents dans le dump SQL du projet.',
            content:
              'Categories : Fuite de donnees, Attaques DDoS, Faille critique, Cybersecurite.\n\nExemples de news :\n- Fuite de donnees chez Bouygues Telecom\n- Attaques DDoS contre Glitz Paris\n- Cyberattaque sur les lycees des Hauts-France\n- Faille GLPI non patchee, 3 600 organisations francaises compromises\n- Urssaf Pajemploi victime d\'un vol massif de donnees\n- Sanctions CNIL pour manquements de securite\n- Fuite de donnees a l\'ANTS\n- Rockstar Games : fuite massive de 78,6 millions d\'enregistrements internes',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-site-web-astronomie',
    nom: 'TP — Site Web statique Astronomie',
    type: 'TP',
    periode: '2026',
    resume:
      'Site Web statique realise en equipe pour presenter l\'astronomie, les missions spatiales et les exoplanetes sur plusieurs pages responsives.',
    sousCompetences: ['B1.3-1', 'B1.3-3', 'B1.4-1', 'B1.4-2'],
    contexte:
      'Site pedagogique realise en equipe avec Thomas Sauveur, organise autour du systeme solaire, du Soleil, des galaxies, des exoplanetes, des agences spatiales et des entreprises privees.\n\nLe developpement comprend une arborescence multi-pages, une navigation commune, des ressources graphiques, du contenu editorial et une adaptation aux differentes tailles d\'ecran.',
    environnementTechno: ['HTML5', 'CSS3', 'Responsive design', 'Navigation multi-pages', 'Travail en equipe'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-site-web-astronomie/screen-astronomie.png',
            caption: 'Capture du site Astronomie : accueil, navigation multi-pages et contenu responsive.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Arborescence du site : pages, feuilles de style et ressources graphiques.',
            content:
              'index.html\npages/systeme_solaire.html\npages/exoplanets.html\npages/agences_spatiales.html\nassets/css/styleserwan.css\nassets/images/logo.png',
          },
        ],
      },
      {
        bloc: 'B3',
        preuves: [
          {
            type: 'code',
            language: 'html',
            caption: 'Navigation thematique et contenu accessible avec des textes alternatifs sur les images.',
            content:
              '<nav class="navbar">\n  <a href="pages/systeme_solaire.html">Systeme Solaire</a>\n  <a href="pages/exoplanets.html">Exoplanetes</a>\n</nav>\n\n<img src="assets/images/astronomie.jpg" alt="Astronomie">',
          },
        ],
      },
    ],
  },
  {
    slug: 'stage-gestion-cles-andelys',
    nom: 'Stage — Gestion des cles des Andelys',
    type: 'Stage',
    periode: '2026',
    resume:
      'Application Web interne pour tracer les remises et retours de cles, avec scan de codes, historique, dashboard et parcours mobile.',
    sousCompetences: ['B1.1-6', 'B1.2-3', 'B1.3-3', 'B1.4-1', 'B1.4-2', 'B1.5-1', 'B1.5-2', 'B1.5-3'],
    contexte:
      'Le projet repond au besoin de la Mairie des Andelys de fiabiliser la remise de cles aux agents, prestataires et intervenants exterieurs. L\'application remplace un suivi manuel par un parcours de scan ou de saisie, puis conserve la cle, l\'emprunteur, les dates et le retour dans un historique.\n\nUne interface mobile permet de realiser les actions rapides au guichet. Le projet prend aussi en compte la protection des donnees : les informations de l\'emprunteur restent dans les operations d\'emprunt et ne sont pas gerees comme un annuaire de personnes.',
    environnementTechno: [
      'React',
      'TanStack Start',
      'TanStack Router',
      'Prisma',
      'PostgreSQL',
      'Docker',
      'Code-barres / QR',
      'PWA mobile',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/stage-gestion-cles-andelys/screen-stage-gestion-cles.png',
            caption: 'Capture de la page de présentation de l’application interne de gestion des clés.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Ressources gerees et tracees par l\'application.',
            content:
              'secteurs -> cles -> emprunts\n\nEmprunt : cle, emprunteur, date_emprunt, date_retour, statut\nHistorique conserve apres le retour',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Parcours de traitement d\'une remise et d\'un retour par scan.',
            content:
              'Scan ou saisie manuelle\n  -> resolution de la cle / du trousseau\n  -> verification de la disponibilite\n  -> enregistrement de la remise ou du retour\n  -> mise a jour du dashboard',
          },
          {
            type: 'code',
            language: 'typescript',
            caption: 'Journalisation des opérations — src/server/keys.server.ts (extrait).',
            content: `const agent = (input.agent ?? '').trim().slice(0, 120) || 'Agent non identifie'
await client.auditLog.create({
  data: {
    action: input.action,
    entite: input.entite,
    cible: input.cible.slice(0, 200),
    details: input.details?.slice(0, 500) || null,
    agent,
  },
})`,
          },
        ],
      },
    ],
  },
  {
    slug: 'stage-gestion-entretiens-professionnels',
    nom: 'Stage — Gestion des entretiens professionnels',
    type: 'Stage',
    periode: '2026',
    resume:
      'Application Symfony de dematerialisation des fiches d\'entretien annuel : workflow de signatures, suivi RH, notifications, revision et export PDF.',
    sousCompetences: ['B1.1-3', 'B1.1-6', 'B1.2-1', 'B1.2-3', 'B1.3-3', 'B1.4-1', 'B1.4-2', 'B1.5-2', 'B1.6-1'],
    contexte:
      'La Mairie des Andelys gerait le circuit des entretiens professionnels sur papier, avec des deplacements entre signataires et peu de tracabilite. Le projet vise a dematerialiser le cycle complet : saisie, verrouillage progressif, signatures, notification, demande de revision et archivage PDF.\n\nLe besoin impose une gestion fine des roles (agent, evaluateur, RH, direction et autorite territoriale), des journaux d\'audit et des regles de conservation compatibles avec un usage administratif.',
    environnementTechno: [
      'PHP 8.3',
      'Symfony 7',
      'Doctrine ORM',
      'PostgreSQL 16',
      'Twig',
      'Symfony Security',
      'Symfony Mailer',
      'DomPDF',
      'Docker Compose',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/stage-gestion-entretiens-professionnels/screen-stage-entretiens.png',
            caption: 'Capture de l’écran de connexion de l’application de gestion des entretiens professionnels.',
          },
          {
            type: 'image',
            src: '/realisations/stage-gestion-entretiens-professionnels/screen-guide-entretiens.png',
            caption: 'Guide intégré : présentation du fonctionnement et des rôles dans l’application.',
          },
          {
            type: 'image',
            src: '/realisations/stage-gestion-entretiens-professionnels/screen-circuit-signatures.png',
            caption: 'Circuit de signatures : ordre des intervenants et verrouillage progressif des étapes.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Ressources et habilitations prises en compte dans le service.',
            content:
              'Roles : AGENT, EVALUATEUR, RH, ADMIN\nFiche -> signatures -> notification -> archivage PDF\nJournal horodate des actions\nPurge RGPD planifiee',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Workflow bloquant de traitement d\'une fiche.',
            content:
              'Agent -> Evaluateur -> Agent -> N+2 -> N+3 -> DGS -> Maire\n\nChaque etape est debloquee apres validation de la precedente.',
          },
          {
            type: 'code',
            language: 'php',
            caption: 'Rôle de signature associé à chaque étape — src/Service/WorkflowService.php.',
            content: `public function roleSignaturePour(FicheStatut $statut): ?string
{
    return match ($statut) {
        FicheStatut::SAISIE_EVALUATEUR => Signature::ROLE_EVALUATEUR,
        FicheStatut::SIGNATURE_AGENT => Signature::ROLE_AGENT,
        FicheStatut::VISA_N2 => Signature::ROLE_N2,
        FicheStatut::VISA_N3 => Signature::ROLE_N3,
        FicheStatut::VISA_DGS => Signature::ROLE_DGS,
        FicheStatut::VISA_AUTORITE => Signature::ROLE_AUTORITE,
        FicheStatut::NOTIFICATION => Signature::ROLE_NOTIFICATION,
        default => null,
    };
}`,
          },
        ],
      },
    ],
  },
  {
    slug: 'stage-gestion-budget-andelys',
    nom: 'Stage — Gestion budgetaire des Andelys',
    type: 'Stage',
    periode: '2026',
    resume:
      'Application Web interne de preparation, arbitrage et export des budgets par section, exercice et type de depense.',
    sousCompetences: ['B1.1-3', 'B1.2-1', 'B1.3-3', 'B1.4-1', 'B1.4-2', 'B1.4-3', 'B1.5-2', 'B1.6-1'],
    contexte:
      'Le projet centralise les demandes budgetaires des sections de la ville et remplace les tableaux isoles par un cycle partage : saisie, soumission, arbitrage, decision et export. Les responsables travaillent sur l\'exercice principal et peuvent comparer les annees de reference.\n\nLa conception s\'appuie sur un modele de donnees relationnel, des droits par role et un historique des decisions. La documentation du projet decrit egalement le deploiement Symfony/PostgreSQL dans Docker.',
    environnementTechno: [
      'PHP',
      'Symfony',
      'Doctrine ORM',
      'PostgreSQL',
      'Twig',
      'PhpSpreadsheet',
      'Dompdf',
      'Docker Compose',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/stage-gestion-budget-andelys/screen-stage-budget.png',
            caption: 'Capture de l’écran de connexion de l’application de gestion budgétaire.',
          },
          {
            type: 'image',
            src: '/realisations/stage-gestion-budget-andelys/screen-guide-budget.png',
            caption: 'Guide utilisateur intégré : saisie, arbitrage, cycle de vie des lignes et exports.',
          },
          {
            type: 'image',
            src: '/realisations/stage-gestion-budget-andelys/screen-formulaire-budget.png',
            caption: 'Formulaire vierge de création d’une ligne budgétaire avec contrôle de complétude.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Patrimoine fonctionnel gere : sections, lignes, montants et decisions.',
            content:
              'Utilisateur <-> Section\nSection -> Ligne budgetaire -> Montants par exercice\nLigne budgetaire -> Decision d\'arbitrage\nAcces affine par role et par section',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Cycle de traitement d\'une demande budgetaire.',
            content:
              'Saisie -> Soumission -> Analyse -> Arbitrage -> Validation / Refus / Correction\n\nChaque decision est historisee et peut etre restituee dans les exports.',
          },
          {
            type: 'code',
            language: 'php',
            caption: 'Restriction des exports aux sections autorisées — src/Controller/ExportController.php (extrait).',
            content: `$isGlobal = array_intersect(['ROLE_ADMIN', 'ROLE_DIRECTION_GENERALE', 'ROLE_MAIRE'], $roles) !== [];
if (!$isGlobal) {
    $sectionIds = [];
    foreach ($user->getSections() as $s) {
        $sectionIds[] = $s->getId();
    }
    if ($sectionIds === []) {
        $qb->andWhere('l.creePar = :u')->setParameter('u', $user);
    } else {
        $qb->andWhere('l.section IN (:sids) OR l.creePar = :u')
            ->setParameter('sids', $sectionIds)
            ->setParameter('u', $user);
    }
}`,
          },
        ],
      },
    ],
  },
  {
    slug: 'ap-administration-parc-fog',
    nom: 'AP — Administration de parc avec FOG',
    type: 'TP',
    periode: '2026',
    resume:
      'Mise en place d\'un serveur FOG pour enregistrer des postes, inventorier leur materiel et leurs logiciels, puis preparer le deploiement.',
    sousCompetences: ['B1.1-1', 'B1.1-4', 'B1.2-2', 'B1.5-2', 'B1.5-3'],
    contexte:
      'Administration d\'un parc de postes Windows depuis un serveur FOG installe sur Ubuntu : installation du serveur, enregistrement des hotes avec leurs adresses MAC et IP, puis inventaire du materiel, du stockage et des logiciels.\n\nDeploiement de logiciels et d\'images systeme pour reproduire une configuration sur des postes de test.',
    environnementTechno: ['FOG Project', 'Ubuntu Server', 'Windows 10', 'Interface Web', 'Inventaire materiel et logiciel', 'Deploiement d\'image'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/ap-administration-parc-fog/screen-new-host.png',
            caption: 'Capture FOG : enregistrement d\'un nouveau poste avec son nom et son adresse MAC.',
          },
          {
            type: 'image',
            src: '/realisations/ap-administration-parc-fog/screen-all-hosts.png',
            caption: 'Capture FOG : liste des postes inventoriés dans le parc.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Cycle de gestion du parc documente dans les comptes rendus FOG.',
            content:
              'Serveur FOG Ubuntu\n  -> enregistrement d\'un poste (nom, adresse MAC, adresse IP)\n  -> inventaire materiel et logiciel\n  -> deploiement de logiciels ou d\'une image systeme\n  -> verification du poste client',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Mise en service d\'un poste client et controle des resultats.',
            content:
              'Installation du service FOG\nConfiguration du client Windows\nLancement d\'une tache d\'inventaire\nVerification des logiciels detectes et de l\'image deployee',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-gestion-utilisateurs-linux',
    nom: 'TP — Gestion des utilisateurs Linux',
    type: 'TP',
    periode: '2026',
    resume:
      'Creation, modification et suppression d\'utilisateurs et de groupes sous Ubuntu, avec gestion du proprietaire et des permissions de fichiers.',
    sousCompetences: ['B1.1-3', 'B1.2-2', 'B1.5-2'],
    contexte:
      'Le compte rendu du TP met en pratique l\'administration des comptes locaux et des groupes sous Ubuntu. Les manipulations couvrent la creation d\'utilisateurs, l\'affectation a un groupe, le renommage et la suppression, puis la verification dans les fichiers systeme.\n\nLa seconde partie applique ces droits a un fichier : changement de proprietaire et de groupe, lecture des permissions et utilisation de chmod pour limiter les acces.',
    environnementTechno: ['Ubuntu / Linux', 'Shell', 'Utilisateurs et groupes', 'Permissions Unix', 'sudo'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-gestion-utilisateurs-linux/screen-users-linux.png',
            caption: 'Capture du terminal Ubuntu : verification du compte Linux apres sa creation.',
          },
          {
            type: 'code',
            language: 'bash',
            caption: 'Commandes du compte rendu pour administrer les comptes et les permissions.',
            content:
              'sudo useradd etudiant1\nsudo groupadd formation\nsudo usermod -aG formation etudiant1\nsudo chown etudiant_renomme secret.txt\nsudo chgrp atelier secret.txt\nsudo chmod 750 secret.txt',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'bash',
            caption: 'Verification de l\'identite et des droits effectifs.',
            content:
              'whoami\ngroups etudiant_renomme\nls -l secret.txt\n\nLes tests permettent de controler l\'acces du proprietaire, du groupe et des autres utilisateurs.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-partage-samba',
    nom: 'TP — Partage de fichiers avec Samba',
    type: 'TP',
    periode: '2026',
    resume:
      'Installation et configuration d\'un serveur Samba sous Ubuntu, avec partages ouverts et partages restreints a des utilisateurs.',
    sousCompetences: ['B1.1-3', 'B1.2-2', 'B1.5-2', 'B1.5-3'],
    contexte:
      'Mise en place d\'un service de partage de fichiers sur Ubuntu : installation et activation de Samba, configuration de smb.conf et creation de plusieurs espaces avec des regles d\'acces differentes.\n\nTest d\'un partage ouvert et d\'un partage associe a un utilisateur Samba, avec verification des droits d\'acces effectifs.',
    environnementTechno: ['Ubuntu / Linux', 'Samba', 'smb.conf', 'systemctl', 'Droits d\'acces'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-partage-samba/screen-samba-service.png',
            caption: 'Capture du terminal Ubuntu : activation du service Samba avec systemctl.',
          },
          {
            type: 'code',
            language: 'bash',
            caption: 'Installation du service et preparation des comptes autorises.',
            content:
              'sudo apt install samba\nsudo systemctl enable smbd\nsudo systemctl restart smbd\nsudo adduser smbuser01\nsudo smbpasswd -a smbuser01',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Deux niveaux de partage testes dans le compte rendu.',
            content:
              'Partage simple : acces ouvert\nPartage utilisateur : lecture ou ecriture selon le compte\n\nChaque modification de smb.conf est suivie d\'un redemarrage du service et d\'un test d\'acces.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-dhcp-windows-server',
    nom: 'TP — Serveur DHCP Windows Server',
    type: 'TP',
    periode: '2026',
    resume:
      'Installation et configuration du role DHCP, creation d\'une etendue, reservation d\'adresse et observation des echanges reseau.',
    sousCompetences: ['B1.1-1', 'B1.2-2', 'B1.5-1', 'B1.5-2'],
    contexte:
      'Le TP porte sur le deploiement d\'un service DHCP sous Windows Server. La configuration comprend l\'installation du role, la definition d\'une etendue, la reservation d\'une adresse IP et la verification du fonctionnement.\n\nLes journaux DHCP et l\'Observateur d\'evenements sont consultes. Une capture Wireshark des echanges DHCP complete les tests en reliant la configuration du serveur aux paquets observes sur le reseau.',
    environnementTechno: ['Windows Server', 'DHCP', 'Etendue IP', 'Reservations DHCP', 'Observateur d\'evenements', 'Wireshark'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-dhcp-windows-server/screen-dhcp-support.png',
            caption: 'Capture du support de TP : installation, etendue et reservation du serveur DHCP.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Elements de configuration documentes dans le compte rendu.',
            content:
              'Role DHCP Windows Server\nEtendue d\'adresses\nReservation d\'une adresse IP\nJournaux DHCP et Observateur d\'evenements',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Validation du service par observation des echanges.',
            content:
              'Client DHCP\n  -> demande d\'adresse\n  -> proposition du serveur\n  -> attribution\n  -> confirmation\n\nVerification realisee avec les journaux et une capture Wireshark.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-serveur-iis-windows',
    nom: 'TP — Serveur IIS sous Windows Server',
    type: 'TP',
    periode: '2026',
    resume:
      'Installation et configuration d\'un serveur Web IIS avec reseau, DNS, site, repertoire virtuel et protection d\'un dossier.',
    sousCompetences: ['B1.1-1', 'B1.2-2', 'B1.5-1', 'B1.5-2'],
    contexte:
      'Ce TP met en œuvre un serveur Web Microsoft IIS dans un environnement Windows Server. Le compte rendu decrit l\'installation du role, la configuration reseau du serveur et du client, la mise en place du DNS puis la creation d\'un site Web.\n\nUn repertoire virtuel et un dossier protege sont ajoutes afin de tester une configuration Web plus complete qu\'une simple page par defaut.',
    environnementTechno: ['Windows Server', 'IIS', 'DNS', 'HTTP', 'Repertoire virtuel', 'Tests client / serveur'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-serveur-iis-windows/screen-iis-role.png',
            caption: 'Capture du compte rendu : role IIS et services Web selectionnes dans Windows Server.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Architecture de test du serveur IIS documentee dans le TP.',
            content:
              'Serveur Windows Server : service IIS + DNS\nClient Windows : poste de test\n\nLe nom du site est resolu par le DNS avant d\'etre teste depuis le client.',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Fonctionnalites IIS configurees et verifiees.',
            content:
              'Installation du role IIS\nCreation du site Web\nAjout du repertoire virtuel /test\nProtection du dossier /secret\nTest depuis le poste client',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-reseau-cisco-packet-tracer',
    nom: 'TP — Premiers pas avec Cisco Packet Tracer',
    type: 'TP',
    periode: '2026',
    resume:
      'Simulation d\'une infrastructure reseau avec Cisco Packet Tracer, adressage des equipements et validation de la communication.',
    sousCompetences: ['B1.1-1', 'B1.1-4', 'B1.2-2', 'B1.5-1'],
    contexte:
      'Construction d\'une topologie reseau de test dans Cisco Packet Tracer : connexion des equipements, adressage et verification avec les outils de simulation.\n\nModelisation de l\'infrastructure, application des configurations, observation des echanges et correction des erreurs de connectivite.',
    environnementTechno: ['Cisco Packet Tracer', 'TCP/IP', 'Adressage IP', 'Topologie reseau', 'Simulation de paquets'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-reseau-cisco-packet-tracer/screen-packet-tracer.png',
            caption: 'Capture Cisco Packet Tracer : topologie et manipulation guidee d\'un equipement reseau.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Maquette reseau construite dans le simulateur.',
            content:
              'Postes clients -> commutateur -> routeur\n\nAdressage des interfaces et des postes\nConfiguration enregistree dans le fichier Packet Tracer',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Verification de la connectivite dans le mode simulation.',
            content:
              'Configuration\n  -> envoi d\'un paquet de test\n  -> observation du chemin\n  -> verification de la livraison\n  -> correction si l\'echange echoue',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-sql-base-films',
    nom: 'TP — Base de donnees Films en SQL Server',
    type: 'TP',
    periode: '2026',
    resume:
      'Creation d\'une base de donnees de films, definition des relations et exploitation des donnees avec des requetes SQL.',
    sousCompetences: ['B1.2-3', 'B1.5-1'],
    contexte:
      'Creation de la base BDFilms a partir d\'un jeu de donnees de films et d\'artistes. Les tables de genres, artistes, films et distribution sont reliees par des cles primaires et etrangeres.\n\nEcriture de requetes de selection, de jointure, de regroupement et de comptage, puis verification des resultats.',
    environnementTechno: ['SQL Server', 'T-SQL', 'SQL Server Management Studio', 'Modele relationnel', 'Jointures et GROUP BY'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-sql-base-films/screen-sql-model.png',
            caption: 'Capture du sujet SQL : modele relationnel BDFilms avec T_Artiste, T_Film, T_GENRE et T_JOUER.',
          },
          {
            type: 'code',
            language: 'sql',
            caption: 'Schema relationnel du TP BDFilms avec les noms de tables du script.',
            content:
              'CREATE DATABASE BDFilms;\n\nCREATE TABLE T_GENRE (...);\nCREATE TABLE T_Artiste (... ART_ANNEENAISS INTEGER);\nCREATE TABLE T_Film (... FIL_ANNEE INTEGER, GEN_ID INT);\nCREATE TABLE T_JOUER (ART_ID INT, FIL_ID INT, NOMROLE varchar(50));',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'sql',
            caption: 'Exploitation des relations entre films, genres et artistes.',
            content:
              'SELECT f.FIL_TITRE, g.GEN_LIBELLE\nFROM T_Film AS f\nINNER JOIN T_GENRE AS g ON g.GEN_ID = f.GEN_ID;\n\n-- Autres axes du TP : GROUP BY, COUNT et jointures avec T_JOUER',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-chiffrement-fichiers',
    nom: 'TP — Chiffrement de fichiers',
    type: 'TP',
    periode: '2026',
    resume:
      'Mise en pratique d\'une methode de chiffrement de fichiers et verification de la restitution dans un environnement de TP.',
    sousCompetences: ['B1.1-6', 'B1.2-2', 'B1.5-1'],
    contexte:
      'Protection de fichiers par chiffrement : identification du fichier source, application de la procedure et verification de la restitution du fichier initial.\n\nControle de l\'integrite des donnees apres chiffrement et restitution.',
    environnementTechno: ['Windows / Linux selon l\'atelier', 'Chiffrement de fichiers', 'Verification d\'integrite', 'Protection des donnees'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-chiffrement-fichiers/screen-bitlocker.png',
            caption: 'Capture du compte rendu : etat de protection et de chiffrement d\'un volume Windows.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Chaine de traitement documentee dans le TP de chiffrement.',
            content:
              'Fichier source\n  -> application de la procedure de chiffrement\n  -> fichier protege\n  -> procedure de restitution\n  -> verification du contenu obtenu',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Test de controle apres chiffrement et restitution.',
            content:
              'Comparer le fichier restitue au fichier source\nVerifier que le contenu attendu est lisible\nConserver les observations dans le compte rendu',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-analyse-pdf-malveillant',
    nom: 'TP — Analyse d\'un PDF malveillant en laboratoire',
    type: 'TP',
    periode: '2026',
    resume:
      'Etude encadree d\'un document PDF suspect, identification d\'indicateurs et redaction d\'un compte rendu d\'analyse.',
    sousCompetences: ['B1.1-6', 'B1.2-2', 'B1.5-1'],
    contexte:
      'Analyse d\'un PDF suspect dans un laboratoire pedagogique isole de l\'environnement de production : observation de la structure du document et recherche d\'indicateurs.\n\nTravail sur un echantillon de test sans diffusion du fichier, puis redaction d\'une synthese des constats.',
    environnementTechno: ['Laboratoire de securite', 'Analyse de fichiers PDF', 'Indicateurs de compromission', 'Compte rendu technique'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-analyse-pdf-malveillant/screen-pdf-analysis.png',
            caption: 'Capture du compte rendu : analyse structurelle et recherche d\'indicateurs dans un PDF suspect.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Demarche d\'analyse appliquee sur un document de test.',
            content:
              'Echantillon PDF de laboratoire\n  -> observation des proprietes et composants\n  -> releve des indicateurs suspects\n  -> qualification du risque\n  -> synthese dans le compte rendu',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Validation de l\'analyse par une restitution structuree.',
            content:
              'Contexte et objectif\nObservations techniques\nIndicateurs identifies\nConclusion et precautions\n\nLe fichier suspect reste cantonne a l\'environnement de TP.',
          },
        ],
      },
    ],
  },
  {
    slug: 'linkedin',
    nom: 'Profil LinkedIn',
    type: 'TP',
    resume: 'Construction et optimisation de la presence professionnelle en ligne.',
    sousCompetences: ['B1.3-1', 'B1.3-3', 'B1.6-3'],
  },
  {
    slug: 'ap-site-web-equipe',
    nom: 'AP — Site Web Equipe',
    type: 'TP',
    periode: '2025-2026',
    resume: 'Realisation collective d\'un site Web d\'equipe.',
    sousCompetences: ['B1.3-3', 'B1.4-1', 'B1.4-2', 'B1.5-2'],
    contexte:
      'Atelier professionnel mene en equipe avec Thomas Sauveur d\'octobre 2025 a janvier 2026 : realiser un site Web statique sur un theme choisi (l\'astronomie), l\'heberger, puis le dynamiser avec une base de donnees. Le site lui-meme est detaille dans la realisation « TP — Site Web statique Astronomie » ; cette fiche porte sur la conduite du projet.\n\nLe projet suivait une organisation imposee : un chef de projet par equipe, des livrables prefixes par le code equipe `ESA`, un fichier `seanceNN.txt` livre a chaque debut de seance (date et absents) et la saisie de toutes les taches dans Trello, avec estimation des durees et suivi a chaque seance. Les etapes : choix du theme, arborescence du site, charte graphique, realisation des pages, etude des hebergeurs, conception de la base de donnees (au moins 5 tables en relation) puis dynamisation.\n\nPour l\'hebergement, une etude comparative a ete realisee (GitHub Pages, Vercel, Netlify, OVHcloud, Hostinger, Wix, Infomaniak, InfinityFree). Le site statique a ete publie gratuitement sur GitHub Pages. La base `esa_bd_astronomie` organise ensuite les planetes autour d\'une table centrale `solar_system`, completee par des tables pour les galaxies, exoplanetes, agences spatiales, missions, telescopes et entreprises privees.',
    environnementTechno: [
      'HTML5 / CSS3',
      'GitHub Pages',
      'MySQL / phpMyAdmin',
      'Trello',
      'Excalidraw (arborescence)',
      'Travail en equipe',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'lien',
            href: 'https://erwanexplorer.github.io/Site_web_equipe_Statique/',
            label: 'Site heberge sur GitHub Pages',
            caption: 'URL de publication livree a l\'issue de l\'etude des hebergeurs.',
          },
          {
            type: 'pdf',
            href: '/realisations/ap-site-web-equipe/charte-graphique.pdf',
            label: 'Charte graphique du site',
            caption: 'Maquette et charte graphique livrees avant la realisation des pages.',
          },
          {
            type: 'code',
            language: 'text',
            content:
              'ESA_seance2.txt : 02/10/2025, aucun absent\nESA_seance3.txt : 24/11/2025, aucun absent\nESA_seance4.txt : 27/11/2025, aucun absent\nESA_seance5.txt : 20/01/2026, aucun absent\nESA_seance6.txt : 21/01/2026, aucun absent\nESA_seance7.txt : 27/01/2026, aucun absent\nESA_seance8.txt : 28/01/2026, aucun absent',
            caption: 'Suivi des seances livre par le chef de projet a chaque debut de seance.',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'image',
            src: '/realisations/ap-site-web-equipe/schema-bd-astronomie.png',
            caption: 'Schema de la base esa_bd_astronomie dans phpMyAdmin : tables des planetes reliees a solar_system.',
          },
          {
            type: 'code',
            language: 'text',
            content:
              'GitHub Pages : 100 % gratuit (retenu)\nVercel       : gratuit + abonnement\nNetlify      : gratuit + abonnement\nOVHcloud     : a partir de 0,99 EUR/mois\nHostinger    : offre payante\nWix          : gratuit\nInfomaniak   : essai gratuit\nInfinityFree : 100 % gratuit',
            caption: 'Etude comparative des hebergeurs realisee avant la mise en ligne.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ap-cms-wordpress',
    nom: 'AP — CMS WordPress',
    type: 'TP',
    periode: '2025-2026',
    resume: 'Mise en place et configuration d\'un site WordPress.',
    sousCompetences: ['B1.5-2', 'B1.5-3'],
    contexte:
      'Cet atelier professionnel, realise en binome, consistait a installer et configurer un site WordPress sur une pile Apache / MySQL / PHP, puis a y publier des articles (titre, contenu, categorie, image mise en avant).\n\nLe site a ete installe en local sous le nom `esa - CyberNews`, servi par un VirtualHost Apache (`esamonsitedecuisine.fr`) et une base MySQL dediee. Le theme Twenty Twenty-Four a ete active puis personnalise via l\'editeur de blocs (FSE), avec une page d\'accueil et un menu de navigation.\n\nEn parallele, j\'ai redige un document de synthese : comparaison CMS / generateur de site en ligne, tableau des principaux CMS et generateurs avec leurs parts de marche (W3Techs 2025), definitions du vocabulaire essentiel (back-office, front-office, VirtualHost, DNS, hachage, theme, extension, widget, article / page) et recensement des comptes crees avec leurs roles (Administrateur, Editeur, Auteur, Contributeur, Abonne, FTP/SSH, phpMyAdmin).',
    environnementTechno: [
      'WordPress',
      'Apache (VirtualHost)',
      'MySQL / phpMyAdmin',
      'PHP',
      'Theme Twenty Twenty-Four',
      'Editeur de blocs (FSE)',
    ],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'pdf',
            href: '/realisations/ap-cms-wordpress/cms-wordpress-document.pdf',
            label: 'Document CMS & WordPress',
            caption: 'Synthese redigee : CMS vs generateurs, vocabulaire et comptes crees.',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            content:
              'Administrateur  : acces complet (themes, extensions, utilisateurs, reglages)\nEditeur         : gere tous les contenus editoriaux\nAuteur          : publie et gere ses propres articles\nContributeur    : redige sans pouvoir publier (validation)\nAbonne          : lecture et gestion de son profil\nFTP / SSH       : acces aux fichiers du serveur\nphpMyAdmin      : administration de la base MySQL',
            caption: 'Recensement des comptes et hierarchie des roles, appliquant le principe du moindre privilege.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-windows-10-journalisation',
    nom: 'TP2 — Windows 10 et la journalisation',
    type: 'TP',
    periode: '2025-2026',
    resume:
      'Comparaison de NTFS (journalise) et d\'un systeme de fichiers sans journal sur un support de test, puis controle et reparation avec chkdsk.',
    sousCompetences: ['B1.1-4', 'B1.2-2'],
    contexte:
      'Ce TP etudie l\'effet de la journalisation NTFS sur la recuperation des donnees sous Windows. NTFS enregistre dans un journal les operations en cours sur les fichiers et dossiers (creation, suppression, modification) : apres une coupure de courant ou un plantage, le systeme relit ce journal au redemarrage pour remettre le volume dans un etat coherent.\n\nUn support de stockage a ete prepare puis formate en NTFS, des fichiers de test y ont ete crees, et la recuperation a ete observee apres redemarrage. La meme experience a ensuite ete menee sur un volume formate sans journalisation (FAT32 / exFAT), et chaque volume a ete verifie avec `chkdsk /f /r`.\n\nConclusion du compte rendu : NTFS est plus adapte aux environnements exposes aux coupures, car il repare automatiquement les erreurs de structure. La journalisation a toutefois ses limites : elle ne restaure ni un fichier supprime ou ecrase, ni des donnees perdues sur un disque physiquement endommage. Elle ne remplace donc pas une sauvegarde.',
    environnementTechno: ['Windows 10 / 11', 'NTFS', 'FAT32 / exFAT', 'chkdsk', 'Gestion des disques', 'Invite de commandes administrateur'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-windows-10-journalisation/screen-chkdsk-ntfs.png',
            caption: 'chkdsk sur le volume NTFS : verification des index, des descripteurs de securite et espace occupe par le fichier journal.',
          },
          {
            type: 'image',
            src: '/realisations/tp-windows-10-journalisation/screen-chkdsk-exfat.png',
            caption: 'chkdsk D: /f /r sur le volume exFAT : aucune ligne de fichier journal, verification limitee a la structure.',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Protocole de test suivi dans le compte rendu.',
            content:
              'Preparation du support -> formatage NTFS\n  -> creation de fichiers de test\n  -> redemarrage et controle de la recuperation\n  -> chkdsk /f /r\n\nMeme protocole apres formatage sans journalisation\n  -> comparaison des resultats NTFS / FAT',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            caption: 'Analyse des resultats redigee dans le compte rendu.',
            content:
              'NTFS : le journal garde une trace des operations, les erreurs sont reparees au redemarrage.\nFAT32 : pas de journal, un fichier endommage ne peut pas etre repare, risque de perte plus eleve.\n\nLimites : la journalisation ne restaure pas un fichier supprime ou ecrase\net ne protege pas d\'une panne physique du disque.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-ms-dos',
    nom: 'TP — MS-DOS',
    type: 'TP',
    periode: '2025-2026',
    resume:
      'Serie de TP en invite de commandes : navigation et filtres, redirections, variables d\'environnement, scripts batch de sauvegarde et archivage tar.',
    sousCompetences: ['B1.1-1', 'B1.1-5', 'B1.2-2'],
    contexte:
      'Cette serie de TP couvre l\'administration de Windows en ligne de commande. Le TP1 porte sur les commandes de base : parcours des repertoires avec `dir` et ses filtres (fichiers caches, systeme, executables), redirections `>`, `>>`, `<` et pipe `| MORE`, recherche avec `FIND`, creation et suppression d\'arborescences, attributs de fichiers avec `ATTRIB`.\n\nLe TP2 introduit les variables d\'environnement, et le TP3 l\'ecriture de scripts batch : une sauvegarde automatique des fichiers texte, un menu interactif, un script de gestion de fichiers qui journalise ses erreurs dans `erreurs.log`, puis une sauvegarde differentielle qui ne copie que les fichiers nouveaux ou modifies et produit un rapport.\n\nLe TP de revision reprend l\'ensemble : creation d\'une arborescence de travail, redirection vers un fichier de rendu, variables, execution d\'un script et archivage final du dossier avec `tar`.',
    environnementTechno: ['Windows', 'Invite de commandes (cmd)', 'Scripts batch (.bat)', 'Variables d\'environnement', 'Redirections et filtres', 'tar'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-ms-dos/screen-tar-revision.png',
            caption: 'TP de revision : contenu du dossier Rendu puis archivage et verification avec tar.',
          },
          {
            type: 'code',
            language: 'bat',
            caption: 'Script de sauvegarde automatique des fichiers texte — sauvegarde.bat (TP3).',
            content:
              '@echo off\nREM Verification et creation du dossier\nIF NOT EXIST Sauvegarde MD Sauvegarde\nREM Copie des fichiers .txt vers le dossier Sauvegarde\nCOPY *.txt Sauvegarde\nECHO La copie des fichiers est terminee !\nPAUSE',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'bat',
            caption: 'Sauvegarde differentielle : copie des seuls fichiers nouveaux ou plus recents, avec rapport — sauvegarde_diff.bat (extrait).',
            content:
              'set logfile=sauvegarde.log\necho RAPPORT DE SAUVEGARDE DU %DATE% A %TIME% > %logfile%\nset compteur=0\nif not exist "%dest%" md "%dest%"\n\nfor %%f in ("%source%\\*.*") do (\n  set "copier=non"\n  if not exist "%dest%\\%%~nxf" (\n    set "copier=oui"\n  ) else (\n    xcopy "%%f" "%dest%\\" /D /L /Y | find "%%~nxf" > nul\n    if !errorlevel! equ 0 set "copier=oui"\n  )\n  if "!copier!"=="oui" (\n    copy /y "%%f" "%dest%\\" > nul\n    echo Fichier : %%~nxf - Taille : %%~zf octets >> %logfile%\n    set /a compteur+=1\n  )\n)',
          },
          {
            type: 'code',
            language: 'bat',
            caption: 'Gestion des erreurs et journalisation — gestion.bat (extrait).',
            content:
              'set /p nomFichier=Nom du fichier :\nif not exist "%nomFichier%" (\n  echo Le fichier "%nomFichier%" est introuvable.\n  echo Fichier "%nomFichier%" introuvable a "%date% %time%" >> erreurs.log\n  exit /b\n)\nif not exist "Archives" mkdir "Archives"\ncopy "%nomFichier%" "Archives" > nul',
          },
        ],
      },
    ],
  },
  {
    slug: 'tp-powershell',
    nom: 'TP — PowerShell',
    type: 'TP',
    periode: '2025-2026',
    resume:
      'Cinq TP d\'administration Windows en PowerShell : inventaire du poste, pipelines et filtres, scripts de journalisation, boucles et fonctions de diagnostic.',
    sousCompetences: ['B1.1-1', 'B1.1-4', 'B1.2-2'],
    contexte:
      'Cette serie de TP utilise PowerShell pour administrer un poste Windows. Le TP1 decouvre les cmdlets d\'information (`Get-ComputerInfo`, `Get-Process`, `Get-Service`, `Get-Help`), les variables et les operateurs, avec un scenario de responsable informatique : lister les comptes locaux, verifier l\'espace disque, l\'etat du service Windows Update et les erreurs systeme des dernieres 24 heures.\n\nLe TP2 travaille le pipeline avec `Where-Object`, `Sort-Object` et `Select-Object` : processus les plus gourmands en memoire ou en CPU, services arretes, proprietaires des processus via WMI, evenements systeme du jour. Le TP3 passe aux scripts : manipulation de fichiers et dossiers, parametres, puis scripts qui generent des fichiers de log horodates.\n\nLes TP4 et TP5 ajoutent conditions, boucles et fonctions. Le dernier exercice regroupe trois fonctions de diagnostic (espace disque, services arretes, processus gourmands avec un seuil parametrable) qui produisent un rapport.',
    environnementTechno: ['PowerShell 5 / 7', 'Windows', 'Cmdlets Get-*', 'Pipeline et filtres', 'WMI', 'Journal d\'evenements', 'Scripts .ps1'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/tp-powershell/screen-get-psdrive.png',
            caption: 'Scenario responsable informatique : espace utilise et libre sur chaque lecteur avec Get-PSDrive.',
          },
          {
            type: 'code',
            language: 'powershell',
            caption: 'Commandes d\'inventaire et de diagnostic du poste (TP1 et TP2).',
            content:
              'Get-LocalUser\nGet-PSDrive -PSProvider FileSystem\nGet-Service -Name wuauserv\nGet-EventLog -LogName System -EntryType Error -After (Get-Date).AddDays(-1)\n\nGet-Process | Sort-Object CPU -Descending | Select-Object -First 5\nGet-Service | Where-Object { $_.Status -ne "Running" }',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'powershell',
            caption: 'Fonction de controle de l\'espace disque produisant un rapport — TP5, exercice.ps1 (extrait).',
            content:
              'Function Verifier-EspaceDisque {\n    $disques = Get-PSDrive -PSProvider FileSystem\n    $rapport = @()\n    foreach ($disque in $disques) {\n        if ($disque.Used -ne $null -and $disque.Free -ne $null) {\n            $libreGo = [math]::Round($disque.Free / 1GB, 2)\n            $totalGo = [math]::Round(($disque.Used + $disque.Free) / 1GB, 2)\n            $ligne = "Disque $($disque.Name): : $libreGo Go libres sur $totalGo Go"\n            Write-Output $ligne\n            $rapport += $ligne\n        }\n    }\n    return $rapport\n}',
          },
          {
            type: 'code',
            language: 'powershell',
            caption: 'Generation d\'un fichier de log horodate — TP3, backup_exo3.ps1.',
            content:
              '$date = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"\nNew-Item -ItemType Directory -Path .\\Logs -ErrorAction SilentlyContinue\n"Log cree le : $(Get-Date)" | Out-File -FilePath ".\\Logs\\log_$date.txt"',
          },
        ],
      },
    ],
  },
  {
    slug: 'formatage-disque-windows',
    nom: 'Le Formatage de disque sous Windows',
    type: 'TP',
    periode: '2025-2026',
    resume: 'TP d’administration système consacré à la préparation et au formatage d’un disque sous Windows.',
    sousCompetences: ['B1.1-1', 'B1.2-2'],
    contexte:
      'Ce TP d\'administration systeme portait sur la preparation complete d\'un disque sous Windows en ligne de commande, avec l\'utilitaire DiskPart lance en administrateur.\n\nLa demarche suit les etapes d\'un technicien qui recoit un nouveau support : identifier le bon disque (`list disk`, `select disk`), l\'effacer (`clean`), choisir le style de table de partitions (MBR ou GPT), creer une partition primaire, la formater (NTFS ou FAT32) puis lui attribuer une lettre de lecteur.\n\nLe TP comportait aussi une partie theorique : differences entre MBR et GPT (nombre de partitions, taille maximale, compatibilite BIOS / UEFI), entre NTFS et FAT32 (taille maximale de fichier, droits, journalisation) et entre formatage rapide et complet. Une attention particuliere est portee au choix du disque : une erreur de `select disk` suivie d\'un `clean` efface definitivement les donnees.',
    environnementTechno: ['Windows 10 / 11', 'DiskPart', 'Invite de commandes (administrateur)', 'NTFS / FAT32', 'MBR / GPT'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'code',
            language: 'bat',
            content:
              'diskpart\nlist disk\nselect disk 1\nclean\nconvert gpt\ncreate partition primary\nformat fs=ntfs label="DONNEES" quick\nassign letter=E\nlist volume\nexit',
            caption: 'Sequence DiskPart : selection, nettoyage, partitionnement GPT, formatage NTFS et attribution de lettre.',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'text',
            content:
              'MBR   : 4 partitions primaires max, disque <= 2 To, BIOS\nGPT   : 128 partitions, disques > 2 To, UEFI\nNTFS  : droits, journalisation, fichiers > 4 Go\nFAT32 : compatibilite maximale, fichiers <= 4 Go\nquick : efface la table des fichiers sans verifier les secteurs',
            caption: 'Synthese des notions theoriques abordees dans le TP.',
          },
        ],
      },
    ],
  },
  {
    slug: 'installation-apache-linux',
    nom: 'Installation du Service Apache sur Linux',
    type: 'TP',
    periode: '2025-2026',
    resume:
      'Installation d\'Apache sous Ubuntu, ouverture du pare-feu, publication d\'un site, hote virtuel dedie et passage en HTTPS avec un certificat auto-signe.',
    sousCompetences: ['B1.1-1', 'B1.5-1', 'B1.5-2'],
    contexte:
      'Activite de l\'atelier professionnel Linux consacree a la mise en service d\'un serveur Web Apache sur Ubuntu. Apres la mise a jour du systeme, le paquet apache2 est installe et l\'etat du service controle avec systemctl. Le pare-feu UFW est ensuite configure pour autoriser le profil Apache, puis le serveur est teste depuis un navigateur.\n\nLa page par defaut de /var/www/html est remplacee par une page personnalisee, puis un hote virtuel est cree : dossier dedie appartenant a www-data, fichier de configuration dans sites-available, activation avec a2ensite et rechargement du service. La resolution du nom du site est ensuite mise en place pour y acceder depuis le navigateur.\n\nLa derniere etape securise le site en HTTPS : activation du module SSL, creation d\'un certificat auto-signe, configuration d\'un VirtualHost sur le port 443 et activation du site securise.',
    environnementTechno: ['Ubuntu', 'Apache 2', 'systemctl', 'UFW', 'VirtualHost', 'mod_ssl / HTTPS', 'Certificat auto-signe'],
    preuves: [
      {
        bloc: 'B1',
        obligatoire: true,
        preuves: [
          {
            type: 'image',
            src: '/realisations/installation-apache-linux/screen-apache-default.jpg',
            caption: 'Test navigateur apres installation : page par defaut Apache2 servie par le serveur Ubuntu.',
          },
          {
            type: 'code',
            language: 'bash',
            caption: 'Installation du service, controle et ouverture du pare-feu.',
            content:
              'sudo apt update\nsudo apt full-upgrade\nsudo apt install apache2\nsystemctl status apache2\n\nsudo ufw app list\nsudo ufw allow \'Apache\'\nsudo ufw status',
          },
        ],
      },
      {
        bloc: 'B2',
        preuves: [
          {
            type: 'code',
            language: 'bash',
            caption: 'Mise en place de l\'hote virtuel dedie.',
            content:
              'sudo mkdir /var/www/site-virtuel\nsudo chown www-data:www-data /var/www/site-virtuel\nsudo nano /var/www/site-virtuel/index.html\nsudo nano /etc/apache2/sites-available/site-virtuel.conf\nsudo a2ensite site-virtuel.conf\nsudo systemctl reload apache2',
          },
          {
            type: 'code',
            language: 'text',
            caption: 'Etapes de securisation du site documentees dans le compte rendu.',
            content:
              'Activation du module SSL\n  -> creation d\'un certificat auto-signe\n  -> configuration du VirtualHost HTTPS (port 443)\n  -> activation du site securise et rechargement d\'Apache',
          },
        ],
      },
    ],
  },
];

export const realisationBySlug = (slug: string): Realisation | undefined =>
  realisations.find((r) => r.slug === slug);

export const sousCompetenceByCode = (code: string): SousCompetence | undefined => {
  for (const c of competencesB1) {
    const sub = c.sousCompetences.find((s) => s.code === code);
    if (sub) return sub;
  }
  return undefined;
};

export const competenceByCode = (code: string): Competence | undefined =>
  competencesB1.find((c) => c.code === code);

/** Code officiel de la competence (B1.1 a B1.6) a partir d'un identifiant d'activite "B1.x-y". */
export const competenceCodeOf = (code: string): string => code.split('-')[0];

/** Codes officiels des competences mobilisees par une realisation, sans doublon, dans l'ordre du referentiel. */
export const competencesOf = (r: Realisation): string[] =>
  competencesB1.map((c) => c.code).filter((c) => r.sousCompetences.some((s) => competenceCodeOf(s) === c));
