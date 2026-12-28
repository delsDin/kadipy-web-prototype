export const repository = 'https://github.com/delsDin/kadipy'
const docs = 'https://delsDin.github.io/kadipy/latest/'
export type Language = 'fr' | 'en'
export const localePaths = { fr: '', en: 'en/' } satisfies Record<Language, string>
export const socialLocales = { fr: 'fr_FR', en: 'en_US' } satisfies Record<Language, string>

export const copy = {
  fr: {
    title: 'KadiPy — Données agricoles. Mieux chercher.',
    meta: 'Une bibliothèque Python open source pour les données agricoles au Bénin et en Afrique de l’Ouest.',
    home: 'Accueil KadiPy', menu: 'Navigation principale', footerMenu: 'Navigation de pied de page', language: 'Langue',
    overview: 'Présentation', workflow: 'Parcours', documentation: 'Documentation', about: 'À propos de KadiPy', contribute: 'Contribuer', top: 'Retour en haut', skip: 'Aller au contenu',
    tagline: 'Python open source pour la recherche agricole.',
    badge: 'CODE OUVERT · PYTHON · AGRICULTURE',
    heading: ['Données agricoles.', 'Mieux chercher.'],
    intro: 'KadiPy est une bibliothèque Python open source pour travailler avec les données agricoles du Bénin et d’Afrique de l’Ouest. Collectez, nettoyez et validez vos données pour une recherche reproductible.',
    explore: 'Explorer KadiPy', readDocs: 'Lire la documentation', facts: ['Bénin et Afrique de l’Ouest', 'Bibliothèque Python', 'Open source'],
    seed: {
      description: 'Une graine entourée de fiches sur les données agricoles, leur validation et les méthodes de recherche.',
      title: 'LA GRAINE KADIPY', figure: 'FIG. 01', caption: 'DES DONNÉES ANCRÉES DANS LE TERRAIN',
      pause: 'Mettre l’animation en pause', play: 'Relancer l’animation',
      notes: [
        ['Validation des données', 'Nettoyage et cohérence'],
        ['Données agricoles', 'Relevés de terrain et cultures'],
        ['Méthodes de recherche', 'Analyses reproductibles'],
      ],
    },
    workflowTitle: 'Du terrain aux résultats.',
    workflowIntro: 'Trois étapes pour préparer vos données agricoles à la recherche.',
    scenes: [
      { title: 'Collecter', caption: 'Rassembler les données', description: 'Réunissez vos observations de terrain, relevés de cultures et jeux de données régionaux.' },
      { title: 'Traiter', caption: 'Structurer les données', description: 'Nettoyez les relevés, harmonisez les formats et validez les données avant de les analyser.' },
      { title: 'Étudier', caption: 'Explorer et partager', description: 'Explorez les données dans des notebooks Python, comparez vos observations et documentez vos méthodes.' },
    ],
    docsHeading: 'Prendre en main KadiPy.',
    docsIntro: 'Retrouvez les guides officiels, les notebooks du projet et la documentation correspondant à votre version.',
    docsHome: docs, officialDocs: 'Ouvrir la documentation officielle',
    resources: [
      { title: 'Installation', description: 'Installez KadiPy et configurez votre environnement Python.', href: `${docs}#installation` },
      { title: 'Démarrage rapide', description: 'Lisez et inspectez vos premières données avec KadiPy.', href: `${docs}#demarrage-rapide` },
      { title: 'Modules', description: 'Découvrez les modules et leurs rôles dans la bibliothèque.', href: `${docs}#ce-que-fait-kadipy` },
      { title: 'Exemples pratiques', description: 'Consultez les notebooks Jupyter du projet sur GitHub.', href: `${repository}/tree/HEAD/examples` },
      { title: 'Référence de l’API', description: 'Accédez à la référence des entrées et sorties de KadiPy.', href: `${docs}io/` },
      { title: 'Documentation par version', description: 'Choisissez votre version dans le sélecteur de la documentation.', href: docs },
    ],
    contribution: `${repository}#licence-et-contribution`,
    aboutLink: `${docs}#ce-que-fait-kadipy`,
  },
  en: {
    title: 'KadiPy — Agricultural data. Better research.',
    meta: 'An open-source Python library for agricultural data in Benin and West Africa.',
    home: 'KadiPy home', menu: 'Main navigation', footerMenu: 'Footer navigation', language: 'Language',
    overview: 'Overview', workflow: 'Workflow', documentation: 'Documentation', about: 'About KadiPy', contribute: 'Contribute', top: 'Back to top', skip: 'Skip to content',
    tagline: 'Open-source Python for agricultural research.',
    badge: 'OPEN SOURCE · PYTHON · AGRICULTURE',
    heading: ['Agricultural data.', 'Better research.'],
    intro: 'KadiPy is an open-source Python library for working with agricultural data in Benin and West Africa. Collect, clean, and validate data for research you can reproduce.',
    explore: 'Explore KadiPy', readDocs: 'Read the documentation', facts: ['Benin & West Africa', 'Python library', 'Open source'],
    seed: {
      description: 'An illustrated seed surrounded by data validation, agricultural datasets, and scientific workflows.',
      title: 'THE KADIPY SEED', figure: 'FIG. 01', caption: 'DATA, ROOTED IN THE FIELD',
      pause: 'Pause animation', play: 'Resume animation',
      notes: [
        ['Data validation', 'Clean & consistent'],
        ['Agricultural datasets', 'Field & crop records'],
        ['Scientific workflows', 'Reproducible analysis'],
      ],
    },
    workflowTitle: 'From field to findings.',
    workflowIntro: 'Three stages take agricultural records from collection to research-ready data.',
    scenes: [
      { title: 'Collect', caption: 'Gather your inputs', description: 'Bring agricultural data together, from field observations and crop records to regional datasets.' },
      { title: 'Process', caption: 'Build a consistent dataset', description: 'Give raw data a consistent structure. Clean records, standardize formats, and validate what goes into your analysis.' },
      { title: 'Research', caption: 'Explore and share', description: 'Use organized datasets in Python notebooks to explore patterns, compare observations, and document your methods.' },
    ],
    docsHeading: 'Get started with KadiPy.',
    docsIntro: 'Find the official guides, project notebooks, and documentation for your version.',
    docsHome: `${docs}en/`, officialDocs: 'Open the official documentation',
    resources: [
      { title: 'Installation', description: 'Install KadiPy and configure your Python environment.', href: `${docs}en/#installation` },
      { title: 'Quickstart', description: 'Read and inspect your first dataset with KadiPy.', href: `${docs}en/#quick-start` },
      { title: 'Modules', description: 'See how the library is organized and what each module does.', href: `${docs}en/#what-kadipy-does` },
      { title: 'Practical examples', description: 'Browse the project’s Jupyter notebooks on GitHub.', href: `${repository}/tree/HEAD/examples` },
      { title: 'API reference', description: 'Read the reference for KadiPy’s input and output functions.', href: `${docs}en/io/` },
      { title: 'Versioned documentation', description: 'Choose your version in the documentation’s version selector.', href: `${docs}en/` },
    ],
    contribution: `${repository}/blob/HEAD/docs/README.EN.md#license-and-contribution`,
    aboutLink: `${docs}en/#what-kadipy-does`,
  },
}

export type PageCopy = (typeof copy)[Language]
