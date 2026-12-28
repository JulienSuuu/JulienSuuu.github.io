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
    period: '2025',
    role: 'Développeur solo',
    stack: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Hibernate', 'React', 'TypeScript', 'Docker', 'Flyway'],
    context: [
      "Le jeu est né d'un projet universitaire de programmation orientée objet en Java, que j'ai ensuite continué en dehors des cours. Devenu un deck-building inspiré de Dominion, avec ses mécaniques de deck, pioches, défausses et points de victoire, le projet s'est enrichi de 10 extensions, dont une inédite conçue spécialement pour ce jeu.",
      "Cette base Java a ensuite été migrée vers Kotlin pour profiter des coroutines et d'une généricité améliorée, avec un back-end Spring Boot adossé à PostgreSQL et Hibernate, et un front-end React et TypeScript. Le jeu est aujourd'hui jouable en multijoueur : plusieurs joueurs peuvent participer à une même partie via le serveur.",
    ],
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
    period: '2025',
    role: 'Scrum master & développeur',
    stack: ['PHP natif', 'MVC', 'JavaScript', 'PostgreSQL', 'Docker', 'Git', 'Trello'],
    context: [
      "Dans le cadre d'un projet universitaire de deuxième année de BUT Informatique, notre équipe de 6 étudiants a développé un site pour un client institutionnel : l'IUT. Le projet a suivi une méthode Agile, structurée en 4 sprints de 3 semaines avec des reviews à chaque itération.",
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
    period: '2026',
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
    gitLink: "https://github.com/artieur262/code-game-jam-2026-duckS3",
  },
]
