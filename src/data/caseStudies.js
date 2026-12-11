// Case study pages, keyed by project `id` (see projects.js).
// A project with an entry here gets a "Lire l'étude de cas →" link on its card
// and a page at /projets/<id>.
// Sections, all optional, shown in this order: context, contribution, method,
// results (with an optional resultsIntro), limits, gallery, skills.
// Inline `code` is supported in `contribution`, `method`, `results` and `limits`.
// Gallery images live in public/<src>: drop PNGs there, they are converted to
// WebP by scripts/optimize-images.mjs. Images that are missing are not shown.
export const caseStudies = {
  'needle-in-a-haystack': {
    title: 'Needle in a Haystack : enquête OSINT',
    subtitle:
      'Projet Epitech (2e année) · Binôme · Novembre–décembre 2026 · Mon rôle : Analyse des traces (géolocalisation, métadonnées, chronologie, mindmap)',
    metaTitle: 'Needle in a Haystack, enquête OSINT | Khaled Arayed',
    context:
      "Enquête OSINT passive menée en binôme pour une cliente fictive : établir qui utilise sa voiture à son insu, uniquement à partir de sources ouvertes, et livrer un rapport entièrement sourcé. Le sujet impose la confidentialité : cette page décrit uniquement la méthode et les outils, sans nom, lieu, conclusion ni capture de l'enquête.",
    contribution: [
      "Collecte reproductible des comptes publics via l'API Mastodon : script Bash avec curl et jq (profils, publications, abonnés, médias, pagination).",
      "Récupération de photos supprimées ou remplacées après publication, grâce à l'historique des modifications des publications.",
      'Datation précise des publications en décodant les identifiants Snowflake.',
      'Vérification des métadonnées EXIF des 61 images collectées : aucune donnée GPS, supprimée par la plateforme.',
      "Géolocalisation visuelle d'une photo : azimut du soleil (SunCalc), registre des antennes de l'ANFR (Cartoradio), visibilité depuis les points candidats (HeyWhatsThat).",
      'Chronologie fusionnée de toutes les publications et modifications (script Python), croisée avec des événements externes datés.',
      "Mindmap de l'enquête (draw.io), pistes écartées comprises.",
    ],
    method: 'Chaque fait du rapport est classé Confirmé, Probable ou Hypothèse, avec sa source.',
  },
  codewash: {
    title: "CodeWash : reprise d'un jeu legacy",
    subtitle:
      'Projet Epitech (2e année) · Binôme · Novembre–décembre 2026 · Mon rôle : Dette technique, filet de sécurité et refactorisation',
    metaTitle: "CodeWash, reprise d'un jeu legacy | Khaled Arayed",
    context:
      "Reprise en binôme d'un jeu éducatif React/Electron codé sans méthode. Nous avons d'abord recensé la dette technique et posé un filet de sécurité (tests, CI), puis mené des refactorisations ciblées et ajouté de nouvelles fonctionnalités.",
    contribution: [
      'Registre de dette technique (`DEBT.md`), priorisé par matrice de risque.',
      'Tests de caractérisation avant chaque refactorisation, pour garantir un comportement inchangé.',
      "CI GitHub Actions sur un miroir privé, les minutes de l'organisation étant épuisées : tests, seuils de couverture, analyse statique et complexité ESLint.",
      'Refactorisations : sauvegarde centralisée, hasard et horloge injectables, logique de combat extraite en fonctions pures.',
      "Correction d'un bug réel : les sons de combat n'étaient jamais joués (chemins de dossiers dupliqués et erreurs avalées par un `catch` vide).",
      "Fonctionnalité Quiz avec l'API Open Trivia DB : appels réseau injectés pour les tests, nouvelle tentative sur erreur 429, 10 questions de secours hors ligne.",
      'Décisions documentées en ADR, workflow une issue = une branche = une PR avec relecture croisée.',
    ],
    resultsIntro: 'Mesures avant → après, sur le projet en binôme :',
    results: [
      'Couverture de code : 0 % → 70,95 %',
      'Tests : 0 → 374',
      'Duplication : 5,95 % → 0,94 %',
      'Poids des fichiers du jeu : 241 Mo → 38 Mo',
    ],
    limits: [
      "`App.jsx` n'est que partiellement découpé. Le plan de la suite est documenté dans le registre de dette.",
    ],
  },
  persona: {
    title: 'Persona : newsletter IA par chatbot',
    subtitle:
      'Projet Epitech (2e année) · Binôme · Novembre 2026 · Mon rôle : Sécurité, authentification et RGPD',
    metaTitle: 'Persona, newsletter IA par chatbot | Khaled Arayed',
    context:
      "Service de newsletter personnalisée sans interface, entièrement piloté par un chatbot dans n8n, avec sélection et résumé des articles par un agent IA. Je me suis chargé de la sécurité, de l'authentification et de la conformité RGPD. Le reste du projet (agent IA, sélection et envoi des articles) a été réalisé par mon binôme.",
    contribution: [
      'Authentification dans le chat : mots de passe hachés (scrypt), sessions côté serveur, verrouillage après 5 échecs, limitation du nombre de messages.',
      'RGPD : consentement, export des données, désinscription en un clic, suppression du compte.',
      "Isolation entre utilisateurs : impossible de lire les données d'un autre ou de devenir administrateur.",
      "Deux failles trouvées en testant dans un vrai n8n, puis corrigées : les mots de passe visibles en clair dans l'historique des exécutions, et un risque de phishing par prompt injection (un article piégé pouvait pousser l'IA à insérer un lien malveillant dans la newsletter, d'où le filtrage des liens dans les résumés).",
      'Limite documentée : écritures concurrentes sur le stockage de n8n pendant un envoi.',
    ],
  },
  'sentinel-x': {
    title: "Sentinel X : observabilité et détection d'attaques (SIEM)",
    subtitle:
      'Projet Epitech (2e année) · Équipe de 3 · Octobre–novembre 2026 · Mon rôle : Développeur / Observabilité',
    metaTitle: "Sentinel X, détection d'attaques (SIEM) | Khaled Arayed",
    context:
      "À partir d'une application web volontairement vulnérable (SupportDesk, en Node.js), notre équipe a construit une chaîne complète de surveillance et de détection d'intrusions. J'ai rendu l'application observable : logs structurés en JSON, exploités par le SIEM Wazuh, et métriques Prometheus visualisées dans un dashboard Grafana. Nous avons validé le tout face à de vraies attaques (force brute, injection SQL, scan de pages), toutes détectées en quelques secondes.",
    contribution: [
      "Logger JSON sur mesure (middleware Express) : 12 champs normalisés et 8 types d'événements, conçus pour être lus directement par le décodeur JSON de Wazuh.",
      "Détection fiable des échecs de connexion, malgré une redirection HTTP 302 identique au succès : analyse de l'en-tête `Location`.",
      "Sécurité des logs : masquage des mots de passe, troncature des champs, récupération de l'IP réelle derrière Docker (`X-Forwarded-For`).",
      "Endpoint `/metrics` avec `prom-client` : requêtes, temps de réponse (histogramme) et tentatives de connexion. Labels conçus pour éviter l'explosion de cardinalité. Format validé avec `promtool`.",
      'Stack de monitoring Docker : Prometheus, plus un dashboard Grafana de 5 panneaux chargé automatiquement au démarrage (provisioning).',
      '60 tests fonctionnels (Jest + Supertest), 97 % de couverture de code.',
      "Contrat technique d'équipe (format des logs, ports, conventions), qui a permis aux 3 membres de travailler en parallèle.",
    ],
    results: [
      "3 scénarios d'attaque (force brute avec Hydra, injection SQL, scan web), tous détectés en quelques secondes, avec un niveau de gravité et une technique MITRE ATT&CK.",
      'Démonstration live devant le jury : attaque en direct, pic visible dans Grafana, puis alerte niveau 12 dans Wazuh.',
    ],
    gallery: [
      { src: 'projects/sentinel-x/grafana.webp', caption: "Dashboard Grafana : pic de requêtes pendant l'attaque par force brute" },
      { src: 'projects/sentinel-x/wazuh-alerte.webp', caption: 'Alerte Wazuh 100102, niveau 12, avec la technique MITRE ATT&CK' },
      { src: 'projects/sentinel-x/log-json.webp', caption: 'Log JSON structuré produit par le middleware Express' },
      { src: 'projects/sentinel-x/tests.webp', caption: '60 tests Jest + Supertest, 97 % de couverture' },
    ],
    skills:
      "Observabilité · Logs structurés · Monitoring · SIEM · Détection d'intrusions · Tests automatisés · Travail en équipe Blue / Red team",
  },
}

export default caseStudies
