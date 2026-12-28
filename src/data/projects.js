export const PROJECTS = [
  {
    slug: 'dominion',
    numeral: 'ᚱ',
    category: 'universitaire',
    images: [
      '/projets/dominion-1.jpg',
      '/projets/dominion-2.jpg',
      '/projets/dominion-3.jpg',
      '/projets/dominion-4.jpg',
    ],
    title: 'Dominion',
    tagline: 'Jeu de deck-building solo et multijoueur',
    summary: "Deck-building solo et multijoueur, né d'un projet universitaire Java et continué en solo : 10 extensions dont une inédite.",
    period: 'Avril 2026 - Septembre 2026',
    role: 'Développeur solo',
    stack: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Hibernate', 'React', 'TypeScript', 'Docker', 'Flyway'],
    context: [
      "Le jeu est né d'un projet universitaire de programmation orientée objet en Java, que j'ai ensuite continué en dehors des cours. Il s'agit d'une représentation complète de Dominion sous forme de jeu vidéo, avec ses mécaniques de deck-building, de pioche, de défausse et de points de victoire. Le projet s'est enrichi de 10 extensions, dont une inédite conçue spécialement pour ce jeu. C'est mon premier gros projet mené en solo.",
      "À l'origine, le projet universitaire était divisé en deux parties : le back-end, que j'ai repris ensuite pour développer ma propre version en Kotlin, puis le front-end.",
      "Cette base Java a ensuite été migrée vers Kotlin pour profiter des coroutines et d'une généricité améliorée, avec un back-end Spring Boot adossé à PostgreSQL et Hibernate, et un front-end React et TypeScript. Le jeu est aujourd'hui jouable en multijoueur : plusieurs joueurs peuvent participer à une même partie via le serveur.",
    ],
    progress: {
      metrics: [
        {
          value: '12',
          label: 'Extensions au total',
          detail: '10 officielles disponibles, Futaba originale et Nocturne en cours.',
        },
        {
          value: '415',
          label: 'Cartes enregistrées',
          detail: 'Cartes du jeu de base et des extensions reliées au catalogue jouable.',
        },
      ],
      note:
        'Nocturne contient 49 cartes implémentées, mais elles ne sont pas encore reliées au catalogue jouable et ne sont donc pas incluses dans ce total.',
    },
    learnings: [
      {
        title: 'Extensions de cartes',
        description: "Implémentation de 10 extensions de Dominion, dont une création originale. Chaque extension est organisée en factories et règles dédiées pour gérer les nouvelles cartes et leurs effets.",
      },
      {
        title: 'DSL Kotlin pour les cartes',
        description: "Création d'un langage interne (DSL) pour décrire les effets des cartes : builders, actions et règles d'extensions, afin de rendre les cartes faciles à définir et à maintenir.",
      },
      {
        title: 'Migration Java → Kotlin',
        description: "Migration d'une base Java existante vers Kotlin pour bénéficier des coroutines (programmation asynchrone) et d'une généricité améliorée, avec des APIs plus souples et typées.",
      },
      {
        title: 'Back-end Spring Boot',
        description: "Architecture Spring Boot avec persistance PostgreSQL via Hibernate et migrations de base de données avec Flyway, pour un back-end robuste et versionné.",
      },
      {
        title: 'Multijoueur WebSocket',
        description: "Gestion des clients, des sessions et synchronisation de l'état de partie entre plusieurs joueurs via WebSocket, pour une partie en ligne fluide.",
      },
      {
        title: 'Authentification & utilisateurs',
        description: "Authentification JWT, statistiques utilisateurs et persistance des thèmes pour personnaliser l'expérience de jeu.",
      },
      {
        title: 'Front-end & Docker',
        description: "Front-end React + TypeScript avec Vite, connecté à l'API, et conteneurisation de l'application avec Docker Compose.",
      },
    ],
    outro:
      "Ce projet m'a permis de monter en compétences sur Kotlin et l'écosystème Spring Boot, et de mener une application complète en solo. La migration d'une base Java existante a été l'occasion de revoir ma façon d'aborder la généricité et la programmation asynchrone, et le multijoueur m'a fait découvrir les enjeux de synchronisation entre client et serveur.",
    en: {
      tagline: 'Single-player and multiplayer deck-building game',
      summary:
        'A solo and multiplayer deck-building game that grew from a university Java project, continued independently with 10 expansions, including one original set.',
      period: 'April 2026 - September 2026',
      role: 'Solo developer',
      context: [
        'The game began as a university object-oriented programming project in Java, which I continued independently. It is a complete video game adaptation of Dominion, including its deck-building, drawing, discarding, and victory-point mechanics. The project grew to include 10 expansions, including one created specifically for this game. It was my first major project developed solo.',
        'The original university project was split into two parts: a back end, which I later took forward to build my own version in Kotlin, followed by a front end.',
        'I later migrated the Java codebase to Kotlin to use coroutines and improved generics, with a Spring Boot back end using PostgreSQL and Hibernate and a React and TypeScript front end. The game now supports multiplayer, allowing several players to join the same game through the server.',
      ],
      progress: {
        metrics: [
          {
            value: '12',
            label: 'Expansions in total',
            detail: '10 official expansions available, the original Futaba set, and Nocturne in progress.',
          },
          {
            value: '415',
            label: 'Registered cards',
            detail: 'Base-game and expansion cards registered in the playable catalog.',
          },
        ],
        note:
          'Nocturne has 49 card implemented, but they are not yet connected to the playable catalog and are excluded from this total.',
      },
      learnings: [
        {
          title: 'Card expansions',
          description:
            'Implemented 10 Dominion expansions, including an original one. Each expansion uses dedicated factories and rules to manage new cards and their effects.',
        },
        {
          title: 'A Kotlin DSL for cards',
          description:
            'Created a domain-specific language to describe card effects with builders, actions, and expansion rules, making cards easier to define and maintain.',
        },
        {
          title: 'Java to Kotlin migration',
          description:
            'Migrated an existing Java codebase to Kotlin to use coroutines and improved generics, with more flexible, type-safe APIs.',
        },
        {
          title: 'Spring Boot back end',
          description:
            'Built a Spring Boot architecture with PostgreSQL persistence through Hibernate and versioned database migrations using Flyway.',
        },
        {
          title: 'WebSocket multiplayer',
          description:
            'Managed clients and sessions, and synchronized game state between players over WebSocket for smooth online play.',
        },
        {
          title: 'Authentication and users',
          description:
            'Implemented JWT authentication, user statistics, and saved themes to customize the game experience.',
        },
        {
          title: 'Front end and Docker',
          description:
            'Built a React and TypeScript front end with Vite, connected it to the API, and containerized the application with Docker Compose.',
        },
      ],
      outro:
        'This project helped me deepen my knowledge of Kotlin and the Spring Boot ecosystem while building a complete application on my own. Migrating an existing Java codebase gave me a chance to rethink generics and asynchronous programming, while multiplayer introduced me to the challenges of synchronizing clients and servers.',
    },
    gitLink: "https://github.com/JulienSuuu/Dominion",
  },
  {
    slug: 'projet-alumni',
    numeral: 'ᛉ',
    category: 'universitaire',
    images: ['/projets/projet-alumni.jpg'],
    title: 'Projet Alumni',
    tagline: 'Plateforme de centralisation des anciens étudiants',
    summary: 'Plateforme PHP natif pour centraliser les alumni, avec offres et événements pour départements et PREA.',
    period: 'Octobre 2026 - Février 2027',
    role: 'Scrum master & développeur',
    stack: ['PHP natif', 'MVC', 'JavaScript', 'PostgreSQL', 'Docker', 'Git', 'Trello'],
    context: [
      "Dans le cadre d'un projet universitaire de deuxième année de BUT Informatique, notre équipe de 6 étudiants a développé un site pour un client institutionnel : Le Pôle Relation Entreprises et Alternances. C'était mon premier projet de grande ampleur mené au sein d'une équipe nombreuse. Le projet a suivi une méthode Agile, structurée en 4 sprints de 3 semaines avec des reviews à chaque itération.",
      "Le site s'adresse aux anciens étudiants de l'IUT et centralise leurs données et leurs parcours. Les alumni peuvent y proposer des offres (stages, alternances, emplois) que les départements et le PREA peuvent consulter et récupérer ; le PREA ou les départements peuvent également y proposer des événements.",
      "J'y ai tenu le rôle de scrum master : animation des daily meetings et suivi de la charte avec graphe burndown.",
    ],
    learnings: [
      {
        title: 'Pagination & filtres',
        description: "Ajout d'une pagination et de filtres multiples sur les repositories pour parcourir et filtrer les données plus facilement.",
      },
      {
        title: 'Injection de dépendances',
        description: "Mise en place d'un container d'injection de dépendances en PHP, avec injection par réflexion des dépendances des contrôleurs pour un code découplé.",
      },
      {
        title: 'Routage & sécurité',
        description: "Routage sécurisé par annotations PHP avec permissions par rôles, et double authentification (A2F) par email.",
      },
      {
        title: 'Principes SOLID',
        description: "Application des principes SOLID dans la conception du code pour une architecture maintenable et évolutive.",
      },
      {
        title: 'Scrum master',
        description: "Animation des daily meetings et suivi du burndown en tant que scrum master pour une équipe de 6, avec Git et Trello.",
      },
      {
        title: 'PHP natif en MVC',
        description: "Conception d'une application PHP natif en architecture MVC, sans framework, avec JavaScript sans fetch pour les interactions côté client.",
      },
      {
        title: 'Tests PHPUnit',
        description: "Écriture de tests unitaires avec PHPUnit pour valider les fonctionnalités et garantir la qualité du code.",
      },
    ],
    outro:
      "Cette expérience m'a beaucoup appris sur la gestion de projet agile : animer des daily meetings et tenir un burndown demande de la rigueur et beaucoup de communication. Techniquement, j'ai approfondi PHP natif en architecture MVC et la conception d'une base centralisée pour les alumni.",
    en: {
      title: 'Alumni Project',
      tagline: 'A platform connecting former students',
      summary:
        'A native PHP platform for alumni, with job listings and events for academic departments and the Employer Relations and Work-Study Office (PREA).',
      period: 'October 2026 - February 2027',
      role: 'Scrum Master & Developer',
      context: [
        'As part of a second-year university project in computer science, our team of six students built a website for an institutional client, the Employer Relations and Work-Study Office. It was my first major project in a large team. We followed an Agile process with four three-week sprints and a review at the end of each iteration.',
        'The site is for former IUT students and brings together their information and career paths. Alumni can post internship, work-study, and job listings for academic departments and the PREA to browse; both can also post events.',
        'I served as Scrum Master, running daily meetings and tracking the project charter with a burndown chart.',
      ],
      learnings: [
        {
          title: 'Pagination and filters',
          description:
            'Added pagination and multiple repository filters to make it easier to browse and narrow down data.',
        },
        {
          title: 'Dependency injection',
          description:
            'Built a PHP dependency-injection container that uses reflection to inject controller dependencies and keep the code decoupled.',
        },
        {
          title: 'Routing and security',
          description:
            'Implemented annotation-based PHP routing with role permissions and email-based two-factor authentication.',
        },
        {
          title: 'SOLID principles',
          description:
            'Applied SOLID principles to create a maintainable, extensible architecture.',
        },
        {
          title: 'Scrum Master',
          description:
            'Ran daily meetings and tracked the burndown for a six-person team using Git and Trello.',
        },
        {
          title: 'Native PHP with MVC',
          description:
            'Designed a framework-free PHP application using MVC, with client-side interactions handled by JavaScript without fetch.',
        },
        {
          title: 'PHPUnit testing',
          description:
            'Wrote PHPUnit unit tests to validate features and maintain code quality.',
        },
      ],
      outro:
        'This experience taught me a lot about Agile project management: running daily meetings and maintaining a burndown chart takes discipline and clear communication. Technically, I deepened my knowledge of native PHP with MVC and designing a centralized alumni database.',
    },
    gitLink: "",
  },
  {
    slug: 'code-game-jam',
    numeral: 'ᛞ',
    category: 'hackaton',
    images: [
      '/projets/gamejam-1.jpg',
      '/projets/gamejam-2.jpg',
      '/projets/gamejam-3.jpg',
      '/projets/gamejam-4.jpg',
      '/projets/gamejam-5.jpg',
    ],
    title: 'Code Game Jam 2026',
    tagline: 'Créer un jeu vidéo sous Godot durant une game jam',
    summary: 'Jeu vidéo sous Godot avec trois niveaux, des PNJ, de la musique et un score, créé durant la Code Game Jam 2026.',
    period: 'Janvier 2026',
    role: 'Développeur & game designer',
    stack: ['Godot', 'C#', 'Git'],
    context: [
      "Création d'un jeu vidéo sous Godot durant la Code Game Jam 2026, en équipe, en complément de mon cursus en BUT Informatique.",
      'Le jeu propose trois niveaux, des PNJ, de la musique et un système de score.',
    ],
    learnings: [
      {
        title: 'Godot & C#',
        description: 'Prise en main du moteur Godot et du langage C# pour développer un jeu complet dans le format court d’une game jam.',
      },
      {
        title: 'Niveaux, PNJ, musique & score',
        description: 'Développement de trois niveaux, de PNJ, de la gestion de la musique et d’un système de score pour le jeu.',
      },
      {
        title: 'Travail en équipe',
        description: 'Collaboration sur un dépôt Git partagé pendant la game jam, avec division des tâches et intégration progressive.',
      },
    ],
    outro:
      "Cette game jam m'a permis d'explorer un terrain de développement autre que le web et de découvrir Godot et C#. C'est une piste que je garde ouverte dans ma vision de développeur back-end, web ou jeu vidéo.",
    en: {
      tagline: 'Building a video game in Godot during a game jam',
      summary:
        'A Godot game with three levels, NPCs, music, and a scoring system, created during Code Game Jam 2026.',
      period: 'January 2026',
      role: 'Developer & Game Designer',
      context: [
        'Created a video game in Godot as part of a team during Code Game Jam 2026, alongside my computer science degree.',
        'The game features three levels, NPCs, music, and a scoring system.',
      ],
      learnings: [
        {
          title: 'Godot and C#',
          description:
            'Learned the Godot engine and C# to build a complete game within the short time frame of a game jam.',
        },
        {
          title: 'Levels, NPCs, music, and score',
          description:
            'Developed three levels, NPCs, music management, and a scoring system for the game.',
        },
        {
          title: 'Teamwork',
          description:
            'Collaborated on a shared Git repository during the game jam, splitting tasks and integrating work incrementally.',
        },
      ],
      outro:
        'This game jam let me explore development beyond the web and discover Godot and C#. Game development remains an option as I consider a future in back-end, web, or video game development.',
    },
    gitLink: "https://github.com/artieur262/code-game-jam-2026-duckS3",
  },
]
