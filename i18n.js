// Bilingual content store (French default, English toggle).
// Single source of truth: CV_OTHMANE_AJI_AI_DS.pdf (no phone, no photo, no invented facts).
// To enable the direct PDF download once you add a sanitized public CV (no phone/photo):
// set PUBLIC_CV_URL = './CV_Othmane_Aji_public.pdf'
window.PORTFOLIO_CONFIG = {
  PUBLIC_CV_URL: null,
  EMAIL: 'othmaneaji@gmail.com',
  GITHUB_URL: 'https://github.com/Othmane-Aji',
  LINKEDIN_URL: 'https://linkedin.com/in/othmane-aji',
  DEFAULT_LANG: 'fr',
};

window.I18N = {
  fr: {
    metaTitle: 'Othmane Aji — Ingénieur IA, Data Scientist & ML Engineer',
    metaDesc:
      'Portfolio interactif d’Othmane Aji, ingénieur IA, data scientist et ML engineer au Maroc. Enquête sur un incident de pipeline : LogSolveAI, LLaMA-3.2 LoRA, Churn MLOps et Amajas.',
    skipLink: 'Aller au contenu principal',
    caseBadge: 'DOSSIER N° 500',
    langSwitchLabel: 'Choisir la langue',
    intro: {
      tape: 'SCÈNE DE CRIME NUMÉRIQUE — NE PAS FRANCHIR',
      kicker: 'Alerte dispatch · Incident détecté',
      lines: [
        '[00:00.2] Détection d’une anomalie : pipeline sans ingénieur IA.',
        '[00:00.9] Ouverture du dossier confidentiel n° 500…',
        '[00:01.6] Quatre pièces à conviction prêtes pour inspection.',
      ],
      skip: 'Passer l’intro',
      replay: 'Rejouer l’ouverture',
    },
    hero: {
      errorCode: 'ERROR 500 · TeamIncompleteError : aucun ingénieur IA détecté dans votre pipeline',
      stamp: 'Confidentiel · Dossier n° 500',
      title: 'Un crime a été commis dans votre pipeline.',
      lead: 'Je suis <strong>Othmane Aji</strong>, <strong>ingénieur IA</strong>, <strong>data scientist</strong> et <strong>ML engineer</strong> au Maroc. Je conçois des systèmes multi-agents, des pipelines GCP et des LLM optimisés — ici, l’enquête mène à la solution.',
      ctaStart: 'Lancer l’enquête',
      ctaAll: 'Tout afficher',
      ctaSim: 'Casser un pipeline',
      ctaCv: 'Télécharger le CV',
      cvPendingNote:
        'La version publique du CV (sans numéro de téléphone ni photo) n’est pas encore déposée dans ce dépôt. Vous pouvez la demander directement par e-mail.',
      cvRequestLink: 'Demander le CV par e-mail',
      cvMailSubject: 'Demande de CV public — Portfolio',
      metaRole: 'IA Générative · Multi-Agents · MLOps · Cloud',
      metaLoc: 'Maroc · Arabe / Français / Anglais',
    },
    rail: {
      label: 'Étapes de l’enquête',
      steps: ['Scène', 'Preuves', 'Suspect', 'Verdict', 'Contact'],
      waiting: '$ en attente d’un recruteur… Choisissez une étape ou affichez tout.',
      showAllLog: '[mode pressé] Les 5 actes du dossier sont ouverts.',
      stepLogs: [
        '[Cloud Logging] Acte I — Scène ouverte : TeamIncompleteError identifiée.',
        '[Pub/Sub] Acte II — 4 pièces à conviction déclassifiées (LogSolveAI, LoRA, Churn, Amajas).',
        '[Eventarc] Acte III — Fiche du suspect extraite : formation, langues et stack technique.',
        '[Cloud Run] Acte IV — Verdict rendu : cause racine confirmée.',
        '[BigQuery] Acte V — Rapport archivé. Canaux de contact disponibles.',
      ],
      nextPrefix: 'Étape suivante : ',
      restart: 'Revenir à l’acte I',
    },
    labels: {
      problem: 'Problème',
      approach: 'Approche',
      stack: 'Stack',
      result: 'Résultat',
      evidencePrefix: 'Pièce à conviction',
    },
    acts: {
      scene: {
        eyebrow: 'Acte I · Scène de crime',
        title: 'Constat d’incident',
        summary:
          'Lorsqu’un pipeline de données tombe, l’équipe perd du temps à fouiller les logs, remonter au code source et comprendre ce qui a cassé. Mon profil réunit l’ingénierie IA, la data science et le MLOps pour automatiser ce diagnostic et livrer des modèles en production.',
        facts: [
          { label: 'Profil', value: 'Ingénieur d’État en IA (diplôme 2023–2026)' },
          { label: 'Expériences', value: 'INTELCIA (2026) · ALTEN (2025)' },
          { label: 'Spécialités', value: 'Multi-agents, LLM / LoRA, GCP, AWS, MLOps' },
          { label: 'Base', value: 'Maroc (FR courant, EN professionnel, AR maternelle)' },
        ],
        jumpHint: 'Passez à l’Acte II pour inspecter les quatre pièces à conviction.',
      },
      evidence: {
        eyebrow: 'Acte II · Preuves',
        title: 'Quatre dossiers vérifiables',
        intro: 'Chaque dossier résume le problème, l’approche, la stack et le résultat documenté.',
        cases: [
          {
            id: 'logsolveai',
            num: '01',
            tag: 'INTELCIA · Casablanca · Fév. 2026 – Août 2026',
            title: 'LogSolveAI — SRE multi-agents autonome',
            role: 'Data Scientist',
            problem:
              'Les pannes des pipelines de données demandent un diagnostic rapide entre les logs d’exécution, le code et la configuration.',
            approach:
              'Conception et déploiement d’un système SRE multi-agents autonome qui intercepte les défaillances en temps réel via une architecture événementielle serverless sur GCP, récupère le code et les configurations via l’API Gitea, résume les erreurs et propose des solutions.',
            stack: ['GCP', 'Cloud Logging', 'Pub/Sub', 'Eventarc', 'Cloud Run', 'Gitea API', 'Langfuse', 'BigQuery'],
            result:
              'Observabilité assurée par Langfuse, rapports d’analyse stockés dans BigQuery et réduction du temps moyen d’analyse (MTTA).',
            hasArch: true,
          },
          {
            id: 'lora',
            num: '02',
            tag: 'ALTEN · Fès · Juil. 2025 – Sept. 2025',
            title: 'LLaMA-3.2 adapté avec LoRA',
            role: 'Ingénieur IA',
            problem:
              'Le fine-tuning complet d’un LLM comme LLaMA-3.2 est coûteux en temps de calcul et en mémoire.',
            approach:
              'Adaptation de LLaMA-3.2 avec LoRA et évaluation du fine-tuning paramétrique en précision bfloat16 pour une tâche de correction de texte.',
            stack: ['LLaMA-3.2', 'LoRA', 'bfloat16', 'PyTorch', 'NLP'],
            result:
              'Par rapport au fine-tuning complet : temps d’entraînement réduit de 63 % et RAM réduite de 39 %. Évaluation : précision de 71 %, score BLEU de 88,82 et latence d’inférence de 0,75 s.',
            hasLora: true,
          },
          {
            id: 'churn',
            num: '03',
            tag: 'Projet personnel · 2025',
            title: 'Prédiction de l’attrition (Churn) — MLOps',
            role: 'ML Engineer',
            problem:
              'Passer d’un modèle de classification d’attrition en notebook à un service fiable, testé, versionné et déployable.',
            approach:
              'Entraînement XGBoost avec versioning via MLflow, automatisation des tests et des builds Docker via GitHub Actions, puis déploiement en API REST et interface utilisateur sur AWS EC2 via AWS ECR.',
            stack: ['XGBoost', 'MLflow', 'GitHub Actions', 'Docker', 'AWS ECR', 'AWS EC2', 'REST API'],
            result:
              'Chaîne MLOps end-to-end reproductible exposant le modèle sous forme d’API REST et d’UI.',
          },
          {
            id: 'amajas',
            num: '04',
            tag: 'Projet personnel · 2025',
            title: 'Amajas — Recherche d’emploi automatisée',
            role: 'Ingénieur IA',
            problem:
              'La veille, le filtrage d’offres, l’analyse de CV et la rédaction de lettres de motivation sont répétitifs et chronophages.',
            approach:
              'Développement d’un système multi-agents couvrant le scraping, le matching et la candidature, avec intégration de LangChain, LangGraph et de l’API Gemini.',
            stack: ['LangChain', 'LangGraph', 'Gemini API', 'Multi-Agents', 'Python'],
            result:
              'Pipeline multi-agents fonctionnel capable d’analyser un CV, d’évaluer la correspondance avec une offre et de rédiger des lettres de motivation.',
          },
        ],
        githubCta: 'Voir le profil GitHub',
      },
      suspect: {
        eyebrow: 'Acte III · Fiche du suspect',
        title: 'Othmane Aji',
        bio: 'Ingénieur d’État en Intelligence Artificielle, spécialisé en développement Python, IA Générative et Cloud Computing. Expérience pratique chez INTELCIA et ALTEN dans la conception de systèmes multi-agents, le développement d’API avec FastAPI, l’automatisation de pipelines sur GCP et l’optimisation de modèles LLM.',
        eduTitle: 'Formation',
        education: [
          {
            school: 'École Nationale d’Intelligence Artificielle et du Digital',
            place: 'Berkane, Maroc',
            degree: 'Diplôme d’Ingénieur d’État en Intelligence Artificielle',
            dates: '2023 – 2026',
          },
          {
            school: 'École Supérieure de Technologie',
            place: 'Fès, Maroc',
            degree: 'Diplôme Universitaire de Technologie en Informatique Décisionnelle',
            dates: '2021 – 2023',
          },
        ],
        langTitle: 'Langues',
        languages: [
          { name: 'Arabe', level: 'Maternelle' },
          { name: 'Français', level: 'Courant' },
          { name: 'Anglais', level: 'Professionnel' },
        ],
        skillsTitle: 'Compétences techniques',
        skills: [
          {
            group: 'Data Science & IA/ML',
            items: ['Python (Pandas, Scikit-learn, Prophet)', 'XGBoost', 'PyTorch', 'TensorFlow', 'NLP', 'RAG & GenAI', 'LangChain', 'LangGraph'],
          },
          {
            group: 'Programmation & Backend',
            items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'SQL', 'TypeScript'],
          },
          {
            group: 'DevOps, MLOps & Cloud',
            items: ['Docker / Kubernetes', 'Git / GitLab CI/CD', 'GitHub Actions', 'MLflow', 'Linux', 'AWS', 'GCP'],
          },
          {
            group: 'Business Intelligence & Data',
            items: ['Power BI', 'SQL (PostgreSQL, MySQL)', 'Data Warehouse', 'Modélisation en Étoile', 'Reporting', 'Analyse fonctionnelle', 'Recueil de besoins'],
          },
          {
            group: 'Data Engineering & Big Data',
            items: ['Talend Open Studio', 'Spark', 'Hadoop/Cloudera', 'Databricks', 'Airflow', 'Kafka', 'ETL'],
          },
          {
            group: 'Visualisation de Données',
            items: ['Power BI', 'Grafana', 'Matplotlib', 'Seaborn'],
          },
        ],
      },
      verdict: {
        eyebrow: 'Acte IV · Verdict',
        title: 'Cause racine identifiée',
        rootCause: 'root_cause: Othmane Aji n’a pas encore rejoint votre équipe',
        text: 'Le dossier rassemble une architecture SRE multi-agents événementielle sur GCP (LogSolveAI), une optimisation LLM mesurée avec LoRA (−63 % de temps d’entraînement, −39 % de RAM), un déploiement MLOps complet sur AWS (Churn) et un système multi-agents LangGraph + Gemini (Amajas).',
        highlights: [
          'Conçoit des systèmes multi-agents autonomes de bout en bout',
          'Maîtrise Python, SQL, FastAPI, LangGraph, Docker, GCP et AWS',
          'Bilingue technique : français courant et anglais professionnel',
        ],
      },
      contact: {
        eyebrow: 'Acte V · Contact',
        title: 'Clôturer le dossier',
        text: 'Une opportunité en ingénierie IA, Data Science ou MLOps ? Ouvrons une conversation.',
        emailBtn: 'Écrire un e-mail',
        emailSubject: 'Incident résolu : parlons-nous',
        linkedinBtn: 'LinkedIn',
        githubBtn: 'GitHub',
        privacyNote: 'Par souci de confidentialité, aucun numéro de téléphone ni photo n’est publié sur cette page.',
      },
    },
    arch: {
      title: 'Architecture de LogSolveAI (GCP événementiel)',
      subtitle: 'Cliquez sur une étape pour inspecter son rôle dans le flux de diagnostic.',
      caption: 'Flux basé sur les composants documentés dans le CV (à confirmer : détail exact du routage sink Cloud Logging → Pub/Sub).',
      mainFlowLabel: 'Flux d’interception temps réel',
      sideFlowLabel: 'Contexte, observabilité & rapports',
      nodes: [
        {
          id: 'logging',
          step: '01',
          name: 'Cloud Logging',
          role: 'Capte les erreurs et exceptions des pipelines de données.',
        },
        {
          id: 'pubsub',
          step: '02',
          name: 'Pub/Sub',
          role: 'Découple et transporte l’événement d’erreur vers les déclencheurs.',
        },
        {
          id: 'eventarc',
          step: '03',
          name: 'Eventarc',
          role: 'Route l’événement et déclenche l’exécution serverless.',
        },
        {
          id: 'cloudrun',
          step: '04',
          name: 'Cloud Run',
          role: 'Héberge le système SRE multi-agents qui résume l’erreur et suggère un correctif.',
        },
        {
          id: 'gitea',
          step: '05',
          name: 'Gitea API',
          role: 'Fournit le code source et les configurations du pipeline incriminé.',
        },
        {
          id: 'langfuse',
          step: '06',
          name: 'Langfuse',
          role: 'Assure l’observabilité des appels LLM et des traces multi-agents.',
        },
        {
          id: 'bigquery',
          step: '07',
          name: 'BigQuery',
          role: 'Stocke les rapports d’analyse structurés pour le suivi.',
        },
      ],
    },
    lora: {
      heading: 'Comparatif LoRA vs fine-tuning complet',
      toggleOff: 'Activer LoRA',
      toggleOn: 'Désactiver LoRA (base 100 %)',
      timeLabel: 'Temps d’entraînement',
      ramLabel: 'RAM utilisée',
      baseNote: 'Base 100 = fine-tuning complet · Avec LoRA : −63 % temps, −39 % RAM.',
      metrics: [
        { label: 'Précision', value: '71 %' },
        { label: 'Score BLEU', value: '88,82' },
        { label: 'Latence', value: '0,75 s' },
        { label: 'Précision num.', value: 'bfloat16' },
      ],
    },
    board: {
      eyebrow: 'Pièces reliées',
      title: 'Le tableau d’enquête',
      desc: 'Déplacez les cartes à la souris, au doigt ou aux flèches du clavier : les fils rouges suivent. Sélectionnez une carte pour lire la déposition.',
      resetBtn: 'Réinitialiser le tableau',
      defaultNote: 'Cinq fiches épinglées, un seul suspect. Sélectionnez une preuve.',
      kbdHint: 'Astuce clavier : Tab pour sélectionner une carte, Entrée pour lire, flèches pour déplacer.',
      cards: [
        {
          id: 'suspect',
          title: 'Suspect : O. Aji',
          x: 28,
          y: 40,
          note: 'Suspect : O. Aji — Ingénieur d’État en IA (ENIAD Berkane, 2023–2026). Python, IA générative, cloud et MLOps.',
        },
        {
          id: 'logsolve',
          title: 'Preuve A : LogSolveAI',
          x: 3,
          y: 4,
          note: 'Preuve A : LogSolveAI — INTELCIA, Casablanca (2026). SRE multi-agents serverless sur GCP avec Gitea, Langfuse et BigQuery.',
        },
        {
          id: 'lora',
          title: 'Preuve B : LoRA',
          x: 53,
          y: 4,
          note: 'Preuve B : LLaMA-3.2 + LoRA — ALTEN, Fès (2025). −63 % de temps d’entraînement, −39 % de RAM, BLEU 88,82, 0,75 s.',
        },
        {
          id: 'churn',
          title: 'Preuve C : Churn',
          x: 3,
          y: 74,
          note: 'Preuve C : Churn MLOps (2025) — XGBoost, MLflow, GitHub Actions, Docker, API REST et UI sur AWS EC2 via ECR.',
        },
        {
          id: 'amajas',
          title: 'Preuve D : Amajas',
          x: 53,
          y: 74,
          note: 'Preuve D : Amajas (2025) — Agents LangChain, LangGraph et API Gemini pour le scraping, le matching et les candidatures.',
        },
      ],
    },
    lab: {
      badge: 'SIMULATION · DONNÉES FICTIVES',
      title: 'Cassez mon pipeline',
      desc: 'Choisissez une panne fictive et observez la séquence de diagnostic inspirée de LogSolveAI. Aucune donnée réelle ni API externe n’est utilisée.',
      ready: '$ simulation prête. Pipeline fictif opérationnel… pour l’instant.',
      replay: 'Relancer',
      scorePrefix: 'Pannes simulées résolues : ',
      scoreSuffix: ' sur 3',
      allSolved: ' — Dossier complet. Pour un vrai pipeline : othmaneaji@gmail.com',
      scenarios: [
        {
          btn: 'Changer un schéma',
          err: 'KeyError: colonne « client_id » introuvable',
          cause: 'une colonne a été renommée en amont dans le flux source.',
          fix: 'mettre à jour le mapping et ajouter une validation de schéma.',
        },
        {
          btn: 'Saturer la mémoire',
          err: 'MemoryError: conteneur arrêté (limite RAM atteinte)',
          cause: 'tout le fichier est chargé en mémoire d’un seul bloc.',
          fix: 'traiter par lots (batch) puis ajuster la limite mémoire Cloud Run.',
        },
        {
          btn: 'Expirer un accès',
          err: '403 PermissionDenied sur BigQuery',
          cause: 'le rôle du compte de service a expiré.',
          fix: 'rétablir le rôle minimal nécessaire et suivre son expiration.',
        },
      ],
      steps: [
        '💥 [SIMULATION] Erreur injectée : ',
        '📡 Cloud Logging capte l’événement d’erreur',
        '📨 Pub/Sub → Eventarc réveillent le service Cloud Run',
        '🔎 Gitea API : lecture du code et de la config',
        '🧠 Langfuse trace l’analyse · Cause : ',
        '🛠️ Correctif suggéré : ',
        '🗄️ BigQuery : rapport de simulation archivé',
      ],
    },
    footer: {
      text: 'Othmane Aji · Portfolio interactif basé uniquement sur le CV public (sans téléphone ni photo).',
      note: 'Les scénarios « Cassez mon pipeline » sont des simulations côté navigateur.',
    },
  },

  en: {
    metaTitle: 'Othmane Aji — AI Engineer, Data Scientist & ML Engineer',
    metaDesc:
      'Interactive portfolio of Othmane Aji, AI Engineer, Data Scientist and ML Engineer in Morocco. Pipeline incident investigation: LogSolveAI, LLaMA-3.2 LoRA, Churn MLOps and Amajas.',
    skipLink: 'Skip to main content',
    caseBadge: 'CASE FILE #500',
    langSwitchLabel: 'Choose language',
    intro: {
      tape: 'DIGITAL CRIME SCENE — DO NOT CROSS',
      kicker: 'Dispatch alert · Incident detected',
      lines: [
        '[00:00.2] Anomaly detected: pipeline missing an AI engineer.',
        '[00:00.9] Opening confidential case file #500…',
        '[00:01.6] Four exhibits ready for inspection.',
      ],
      skip: 'Skip intro',
      replay: 'Replay opening',
    },
    hero: {
      errorCode: 'ERROR 500 · TeamIncompleteError: no AI engineer detected in your pipeline',
      stamp: 'Confidential · Case #500',
      title: 'A crime was committed in your pipeline.',
      lead: 'I’m <strong>Othmane Aji</strong>, an <strong>AI Engineer</strong>, <strong>Data Scientist</strong> and <strong>ML Engineer</strong> based in Morocco. I build multi-agent systems, GCP pipelines and optimized LLMs — this investigation leads to the fix.',
      ctaStart: 'Start investigation',
      ctaAll: 'Show everything',
      ctaSim: 'Break my pipeline',
      ctaCv: 'Download CV',
      cvPendingNote:
        'A public version of the CV (without phone number or photo) has not been added to this repository yet. You can request it directly by email.',
      cvRequestLink: 'Request CV by email',
      cvMailSubject: 'Public CV request — Portfolio',
      metaRole: 'GenAI · Multi-Agents · MLOps · Cloud',
      metaLoc: 'Morocco · Arabic / French / English',
    },
    rail: {
      label: 'Investigation steps',
      steps: ['Scene', 'Evidence', 'Suspect', 'Verdict', 'Contact'],
      waiting: '$ awaiting recruiter… Pick a step or show everything.',
      showAllLog: '[fast-track mode] All 5 acts of the case file are open.',
      stepLogs: [
        '[Cloud Logging] Act I — Crime scene opened: TeamIncompleteError flagged.',
        '[Pub/Sub] Act II — 4 exhibits declassified (LogSolveAI, LoRA, Churn, Amajas).',
        '[Eventarc] Act III — Suspect dossier retrieved: education, languages and stack.',
        '[Cloud Run] Act IV — Verdict issued: root cause confirmed.',
        '[BigQuery] Act V — Report archived. Contact channels available.',
      ],
      nextPrefix: 'Next step: ',
      restart: 'Back to Act I',
    },
    labels: {
      problem: 'Problem',
      approach: 'Approach',
      stack: 'Stack',
      result: 'Result',
      evidencePrefix: 'Exhibit',
    },
    acts: {
      scene: {
        eyebrow: 'Act I · Crime Scene',
        title: 'Incident report',
        summary:
          'When a data pipeline fails, teams lose time digging through logs, tracing back to source code and isolating the root cause. My background combines AI engineering, data science and MLOps to automate diagnosis and ship reliable models.',
        facts: [
          { label: 'Profile', value: 'State Engineer in AI (degree 2023–2026)' },
          { label: 'Experience', value: 'INTELCIA (2026) · ALTEN (2025)' },
          { label: 'Focus', value: 'Multi-agents, LLM / LoRA, GCP, AWS, MLOps' },
          { label: 'Base', value: 'Morocco (French fluent, English professional, Arabic native)' },
        ],
        jumpHint: 'Continue to Act II to inspect all four exhibits.',
      },
      evidence: {
        eyebrow: 'Act II · Evidence',
        title: 'Four verifiable case files',
        intro: 'Each dossier covers the problem, approach, stack and documented result.',
        cases: [
          {
            id: 'logsolveai',
            num: '01',
            tag: 'INTELCIA · Casablanca · Feb. 2026 – Aug. 2026',
            title: 'LogSolveAI — Autonomous Multi-Agent SRE',
            role: 'Data Scientist',
            problem:
              'Data pipeline failures require fast root-cause diagnosis across runtime logs, source code and configuration.',
            approach:
              'Designed and deployed an autonomous multi-agent SRE system that intercepts failures in real time via a serverless event-driven GCP architecture, pulls code and configs via the Gitea API, summarizes errors and suggests fixes.',
            stack: ['GCP', 'Cloud Logging', 'Pub/Sub', 'Eventarc', 'Cloud Run', 'Gitea API', 'Langfuse', 'BigQuery'],
            result:
              'LLM observability via Langfuse, analysis reports stored in BigQuery, and reduced mean time to analyze (MTTA).',
            hasArch: true,
          },
          {
            id: 'lora',
            num: '02',
            tag: 'ALTEN · Fès · Jul. 2025 – Sep. 2025',
            title: 'LLaMA-3.2 adapted with LoRA',
            role: 'AI Engineer',
            problem:
              'Full fine-tuning of an LLM such as LLaMA-3.2 is expensive in training time and memory.',
            approach:
              'Adapted LLaMA-3.2 with LoRA and evaluated parametric fine-tuning with bfloat16 precision on a text correction task.',
            stack: ['LLaMA-3.2', 'LoRA', 'bfloat16', 'PyTorch', 'NLP'],
            result:
              'Compared to full fine-tuning: 63% less training time and 39% less RAM. Evaluation: 71% accuracy, 88.82 BLEU score and 0.75 s inference latency.',
            hasLora: true,
          },
          {
            id: 'churn',
            num: '03',
            tag: 'Personal project · 2025',
            title: 'Churn Prediction — End-to-End MLOps',
            role: 'ML Engineer',
            problem:
              'Moving a churn classification model from notebook experiments to a tested, versioned, deployable service.',
            approach:
              'Trained an XGBoost classifier with MLflow versioning, automated tests and Docker builds with GitHub Actions, and deployed a REST API and UI on AWS EC2 via AWS ECR.',
            stack: ['XGBoost', 'MLflow', 'GitHub Actions', 'Docker', 'AWS ECR', 'AWS EC2', 'REST API'],
            result:
              'Reproducible end-to-end MLOps pipeline serving the model via a REST API and web UI.',
          },
          {
            id: 'amajas',
            num: '04',
            tag: 'Personal project · 2025',
            title: 'Amajas — Automated Job Search',
            role: 'AI Engineer',
            problem:
              'Tracking listings, filtering opportunities, analyzing CVs and drafting cover letters are repetitive and time-consuming.',
            approach:
              'Built a multi-agent system automating scraping, matching and applications using LangChain, LangGraph and the Gemini API.',
            stack: ['LangChain', 'LangGraph', 'Gemini API', 'Multi-Agents', 'Python'],
            result:
              'Working multi-agent workflow capable of analyzing a CV, matching offers and generating cover letters.',
          },
        ],
        githubCta: 'View GitHub profile',
      },
      suspect: {
        eyebrow: 'Act III · Suspect File',
        title: 'Othmane Aji',
        bio: 'State Engineer in Artificial Intelligence specializing in Python, Generative AI and Cloud Computing. Hands-on experience at INTELCIA and ALTEN building multi-agent systems, FastAPI services, automated GCP pipelines and optimized LLMs.',
        eduTitle: 'Education',
        education: [
          {
            school: 'École Nationale d’Intelligence Artificielle et du Digital',
            place: 'Berkane, Morocco',
            degree: 'State Engineer Diploma in Artificial Intelligence',
            dates: '2023 – 2026',
          },
          {
            school: 'École Supérieure de Technologie',
            place: 'Fès, Morocco',
            degree: 'University Diploma of Technology (DUT) in Business Intelligence',
            dates: '2021 – 2023',
          },
        ],
        langTitle: 'Languages',
        languages: [
          { name: 'Arabic', level: 'Native' },
          { name: 'French', level: 'Fluent' },
          { name: 'English', level: 'Professional' },
        ],
        skillsTitle: 'Technical skills',
        skills: [
          {
            group: 'Data Science & AI/ML',
            items: ['Python (Pandas, Scikit-learn, Prophet)', 'XGBoost', 'PyTorch', 'TensorFlow', 'NLP', 'RAG & GenAI', 'LangChain', 'LangGraph'],
          },
          {
            group: 'Programming & Backend',
            items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'SQL', 'TypeScript'],
          },
          {
            group: 'DevOps, MLOps & Cloud',
            items: ['Docker / Kubernetes', 'Git / GitLab CI/CD', 'GitHub Actions', 'MLflow', 'Linux', 'AWS', 'GCP'],
          },
          {
            group: 'Business Intelligence & Data',
            items: ['Power BI', 'SQL (PostgreSQL, MySQL)', 'Data Warehouse', 'Star Schema', 'Reporting', 'Functional Analysis', 'Requirements Gathering'],
          },
          {
            group: 'Data Engineering & Big Data',
            items: ['Talend Open Studio', 'Spark', 'Hadoop/Cloudera', 'Databricks', 'Airflow', 'Kafka', 'ETL'],
          },
          {
            group: 'Data Visualization',
            items: ['Power BI', 'Grafana', 'Matplotlib', 'Seaborn'],
          },
        ],
      },
      verdict: {
        eyebrow: 'Act IV · Verdict',
        title: 'Root cause identified',
        rootCause: 'root_cause: Othmane Aji has not joined your team yet',
        text: 'The case file documents an event-driven multi-agent SRE architecture on GCP (LogSolveAI), measured LLM optimization with LoRA (−63% training time, −39% RAM), an end-to-end MLOps deployment on AWS (Churn) and a LangGraph + Gemini multi-agent workflow (Amajas).',
        highlights: [
          'Builds autonomous multi-agent systems end to end',
          'Strong with Python, SQL, FastAPI, LangGraph, Docker, GCP and AWS',
          'Works comfortably in French and English (Arabic native)',
        ],
      },
      contact: {
        eyebrow: 'Act V · Contact',
        title: 'Close the case',
        text: 'Hiring for AI Engineering, Data Science or MLOps? Let’s start a conversation.',
        emailBtn: 'Send an email',
        emailSubject: 'Incident resolved: let us talk',
        linkedinBtn: 'LinkedIn',
        githubBtn: 'GitHub',
        privacyNote: 'For privacy, no phone number or photo is published on this page.',
      },
    },
    arch: {
      title: 'LogSolveAI Architecture (event-driven GCP)',
      subtitle: 'Select any node to inspect its role in the diagnostic flow.',
      caption: 'Flow built from the components documented in the CV (to verify: exact Cloud Logging sink → Pub/Sub routing details).',
      mainFlowLabel: 'Real-time failure interception flow',
      sideFlowLabel: 'Context, observability & reports',
      nodes: [
        {
          id: 'logging',
          step: '01',
          name: 'Cloud Logging',
          role: 'Captures errors and exceptions emitted by data pipelines.',
        },
        {
          id: 'pubsub',
          step: '02',
          name: 'Pub/Sub',
          role: 'Decouples and transports the error event to downstream triggers.',
        },
        {
          id: 'eventarc',
          step: '03',
          name: 'Eventarc',
          role: 'Routes the event and triggers the serverless handler.',
        },
        {
          id: 'cloudrun',
          step: '04',
          name: 'Cloud Run',
          role: 'Runs the multi-agent SRE system that summarizes errors and suggests fixes.',
        },
        {
          id: 'gitea',
          step: '05',
          name: 'Gitea API',
          role: 'Supplies source code and configuration for the failing pipeline.',
        },
        {
          id: 'langfuse',
          step: '06',
          name: 'Langfuse',
          role: 'Provides observability for LLM calls and multi-agent traces.',
        },
        {
          id: 'bigquery',
          step: '07',
          name: 'BigQuery',
          role: 'Stores structured analysis reports for review and tracking.',
        },
      ],
    },
    lora: {
      heading: 'LoRA vs. full fine-tuning comparison',
      toggleOff: 'Enable LoRA',
      toggleOn: 'Disable LoRA (100% baseline)',
      timeLabel: 'Training time',
      ramLabel: 'RAM used',
      baseNote: 'Base 100 = full fine-tuning · With LoRA: −63% time, −39% RAM.',
      metrics: [
        { label: 'Accuracy', value: '71%' },
        { label: 'BLEU score', value: '88.82' },
        { label: 'Latency', value: '0.75 s' },
        { label: 'Precision', value: 'bfloat16' },
      ],
    },
    board: {
      eyebrow: 'Connected evidence',
      title: 'The detective board',
      desc: 'Drag cards with mouse, touch, or keyboard arrow keys — the red strings follow. Select any card to read the deposition.',
      resetBtn: 'Reset board',
      defaultNote: 'Five pinned cards, one suspect. Select an exhibit.',
      kbdHint: 'Keyboard tip: Tab to select a card, Enter to read, arrow keys to move.',
      cards: [
        {
          id: 'suspect',
          title: 'Suspect: O. Aji',
          x: 28,
          y: 40,
          note: 'Suspect: O. Aji — State Engineer in AI (ENIAD Berkane, 2023–2026). Python, GenAI, cloud and MLOps.',
        },
        {
          id: 'logsolve',
          title: 'Exhibit A: LogSolveAI',
          x: 3,
          y: 4,
          note: 'Exhibit A: LogSolveAI — INTELCIA, Casablanca (2026). Serverless multi-agent SRE on GCP with Gitea, Langfuse and BigQuery.',
        },
        {
          id: 'lora',
          title: 'Exhibit B: LoRA',
          x: 53,
          y: 4,
          note: 'Exhibit B: LLaMA-3.2 + LoRA — ALTEN, Fès (2025). −63% training time, −39% RAM, BLEU 88.82, 0.75 s.',
        },
        {
          id: 'churn',
          title: 'Exhibit C: Churn',
          x: 3,
          y: 74,
          note: 'Exhibit C: Churn MLOps (2025) — XGBoost, MLflow, GitHub Actions, Docker, REST API and UI on AWS EC2 via ECR.',
        },
        {
          id: 'amajas',
          title: 'Exhibit D: Amajas',
          x: 53,
          y: 74,
          note: 'Exhibit D: Amajas (2025) — LangChain, LangGraph and Gemini API agents for scraping, matching and applications.',
        },
      ],
    },
    lab: {
      badge: 'SIMULATION · FICTIONAL DATA',
      title: 'Break my pipeline',
      desc: 'Pick a fictional failure and watch the diagnostic sequence inspired by LogSolveAI. No real data or external API is used.',
      ready: '$ simulation ready. Fictional pipeline healthy… for now.',
      replay: 'Replay',
      scorePrefix: 'Simulated failures resolved: ',
      scoreSuffix: ' of 3',
      allSolved: ' — Case complete. For a real pipeline: othmaneaji@gmail.com',
      scenarios: [
        {
          btn: 'Change a schema',
          err: 'KeyError: column "client_id" not found',
          cause: 'a column was renamed upstream in the source feed.',
          fix: 'update the mapping and add a schema validation check.',
        },
        {
          btn: 'Exhaust memory',
          err: 'MemoryError: container killed (RAM limit reached)',
          cause: 'the entire file is loaded into memory at once.',
          fix: 'process in batches and tune the Cloud Run memory limit.',
        },
        {
          btn: 'Expire an access',
          err: '403 PermissionDenied on BigQuery',
          cause: 'the service account role has expired.',
          fix: 'restore the least-privilege role and monitor expiration.',
        },
      ],
      steps: [
        '💥 [SIMULATION] Injected error: ',
        '📡 Cloud Logging captures the error event',
        '📨 Pub/Sub → Eventarc trigger Cloud Run',
        '🔎 Gitea API: fetches code and config context',
        '🧠 Langfuse traces analysis · Cause: ',
        '🛠️ Suggested fix: ',
        '🗄️ BigQuery: simulation report archived',
      ],
    },
    footer: {
      text: 'Othmane Aji · Interactive portfolio sourced strictly from the CV (no phone number or photo).',
      note: '“Break my pipeline” scenarios are client-side simulations.',
    },
  },
};
