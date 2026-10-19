import { Language } from './translation';

export type TranslationKey = 
  // Navbar
  | 'nav.about'
  | 'nav.experience'
  | 'nav.education'
  | 'nav.certifications'
  | 'nav.skills'
  | 'nav.projects'
  | 'nav.associations'
  | 'nav.contact'
  | 'nav.source'
  // Hero
  | 'hero.whoami'
  | 'hero.title'
  | 'hero.subtitle'
  | 'hero.description'
  | 'hero.projects'
  | 'hero.contact'
  | 'hero.year'
  | 'hero.certs'
  // About
  | 'about.title'
  | 'about.description'
  | 'about.education'
  | 'about.certified'
  | 'about.focus'
  | 'about.location'
  | 'about.insat'
  | 'about.certs'
  | 'about.focusText'
  // Contact
  | 'contact.title'
  | 'contact.description'
  | 'education.title'
  //education
  | 'education.period1'
  | 'education.school1'
  | 'education.program1'
  | 'education.period2'
  | 'education.school2'
  | 'education.program2'
  // Certifications
| 'certifications.title'
| 'certifications.view'
| 'certification.associate.name'
| 'certification.associate.issuer'
| 'certification.practitioner.name'
| 'certification.practitioner.issuer'
  // Certifications
  | 'certifications.title'
  | 'certifications.view'
  // Projects - UI
  | 'projects.title'
  | 'projects.github'
  | 'projects.diagram'
  | 'projects.click'
  // Projects - SecureSight
  | 'project.securesight.name'
  | 'project.securesight.description'
  | 'project.securesight.highlight1'
  | 'project.securesight.highlight2'
  | 'project.securesight.highlight3'
  | 'project.securesight.highlight4'
  | 'project.securesight.highlight5'
  // Projects - Guardrails
  | 'project.guardrails.name'
  | 'project.guardrails.description'
  | 'project.guardrails.highlight1'
  | 'project.guardrails.highlight2'
  | 'project.guardrails.highlight3'
  | 'project.guardrails.highlight4'
  // Projects - Observability
  | 'project.observability.name'
  | 'project.observability.description'
  | 'project.observability.highlight1'
  | 'project.observability.highlight2'
  | 'project.observability.highlight3'
  | 'project.observability.highlight4'
  | 'project.observability.highlight5'
  // Projects - Voting DApp
  | 'project.votingdapp.name'
  | 'project.votingdapp.description'
  | 'project.votingdapp.highlight1'
  | 'project.votingdapp.highlight2'
  | 'project.votingdapp.highlight3'
  | 'project.votingdapp.highlight4'
  | 'project.votingdapp.highlight5'
  | 'project.votingdapp.highlight6'
  // Projects - PetSit
  | 'project.petsit.name'
  | 'project.petsit.description'
  | 'project.petsit.highlight1'
  | 'project.petsit.highlight2'
  | 'project.petsit.highlight3'
  | 'project.petsit.highlight4'
  | 'project.petsit.highlight5'
  | 'project.petsit.highlight6'
  // Projects - MLOps
  | 'project.mlops.name'
  | 'project.mlops.description'
  | 'project.mlops.highlight1'
  | 'project.mlops.highlight2'
  | 'project.mlops.highlight3'
  | 'project.mlops.highlight4'
  // Skills
  | 'skills.title'
  // Skills - Categories
  | 'skills.cloud'
  | 'skills.iac'
  | 'skills.security'
  | 'skills.distributed'
  | 'skills.containers'
  | 'skills.cicd'
  | 'skills.observability'
  | 'skills.networking'
  | 'skills.databases'
  | 'skills.os'
  | 'skills.backend'
  | 'skills.frontend'
  | 'skills.languages'
  | 'skills.versioncontrol'
  // Experience
  | 'experience.title'
  | 'experience.period1'
  | 'experience.role1'
  | 'experience.org1'
  | 'experience.point1_1'
  | 'experience.point1_2'
  | 'experience.point1_3'
  | 'experience.period2'
  | 'experience.role2'
  | 'experience.org2'
  | 'experience.point2_1'
  | 'experience.point2_2'
  | 'experience.point2_3'
  | 'experience.period3'
  | 'experience.role3'
  | 'experience.org3'
  | 'experience.point3_1'
  | 'experience.point3_2'
  | 'experience.point3_3'
    // Associations
  | 'associations.title'
  | 'associations.jeinsat.name'
  | 'associations.jeinsat.role'
  | 'associations.jeinsat.period'
  | 'associations.jeinsat.description'
  | 'associations.jeinsat.highlight1'
  | 'associations.jeinsat.highlight2'
  | 'associations.jeinsat.highlight3'
  | 'associations.jeinsat.highlight4'
  | 'associations.jeinsat.highlight5'
  | 'associations.acm.name'
  | 'associations.acm.role'
  | 'associations.acm.period'
  | 'associations.acm.description'
  | 'associations.acm.highlight1'
  | 'associations.acm.highlight2'
  | 'associations.securinets.name'
  | 'associations.securinets.role'
  | 'associations.securinets.period'
  | 'associations.securinets.description'
  | 'associations.securinets.highlight1'
  | 'associations.securinets.highlight2'
  | 'associations.securinets.highlight3'
  // Footer
  | 'footer.built'
  | 'footer.source';

export const translations: Record<TranslationKey, Record<Language, string>> = {
  // Navbar
  'nav.about':          { en: 'About',    fr: 'À propos' },
  'nav.experience':     { en: 'Exp.',     fr: 'Expérience' },
  'nav.education':      { en: 'Education', fr: 'Formation' },
  'nav.certifications': { en: 'Certs',    fr: 'Certifs' },
  'nav.skills':         { en: 'Skills',   fr: 'Compétences' },
  'nav.projects':       { en: 'Projects', fr: 'Projets' },
  'nav.associations':   { en: 'Clubs',    fr: 'Clubs' },
  'nav.contact':        { en: 'Contact',  fr: 'Contact' },
  'nav.source': { en: 'Source', fr: 'Source' },

  // Hero
  'hero.whoami': { en: 'whoami', fr: 'qui suis-je' },
  'hero.title': { en: 'Amal Sboui', fr: 'Amal Sboui' },
  'hero.subtitle': { en: 'ICT Engineering Student', fr: 'Étudiante ingénieure en Réseaux et Télécommunications' },
  'hero.description': {
    en: 'I like understanding how systems work and figuring out how to make them better.',
    fr: 'J’aime comprendre comment les systèmes fonctionnent et trouver des moyens de les améliorer.'
  },
  'hero.projects': { en: 'View projects', fr: 'Voir les projets' },
  'hero.contact': { en: 'Get in touch', fr: 'Me contacter' },
  'hero.year': { en: 'Year ICT Engineering', fr: 'Année Ingénierie ICT' },
  'hero.certs': { en: 'AWS Certifications', fr: 'Certifications AWS' },

  // About
  'about.title': { en: 'About', fr: 'À propos' },
  'about.description': {
  en: "I'm a fifth-year Networking and Telecommunications Engineering student at INSAT, focusing on Cloud, DevOps, and Site Reliability Engineering.\n\nI've always loved digging around and figuring out how things work. That curiosity naturally led me toward cloud infrastructure, where every system brings new challenges to understand, troubleshoot, and improve. I like discovering new tools and concepts, connecting the dots between them, and finding practical solutions to problems.\n\nWhether it's automating a deployment, troubleshooting an issue, or improving an existing setup, I like building systems that are reliable, structured, and maintainable. I work with infrastructure, automation, containers, networking, and observability while continuously exploring new technologies.",

  fr: "Je suis actuellement en cinquième année d’ingénierie Réseaux et Télécommunications à l’INSAT, avec un intérêt particulier pour le Cloud, le DevOps et le Site Reliability Engineering.\n\nJ’ai toujours aimé chercher, explorer et comprendre comment les choses fonctionnent. Cette curiosité m’a naturellement menée vers l’infrastructure cloud, où chaque système apporte de nouveaux défis à comprendre, résoudre et améliorer. J’aime découvrir de nouveaux outils et concepts, comprendre comment ils s’intègrent ensemble et trouver des solutions concrètes aux problèmes rencontrés.\n\nQu’il s’agisse d’automatiser un déploiement, de résoudre un problème ou d’améliorer une configuration existante, j’aime construire des systèmes fiables, structurés et faciles à maintenir. Je travaille avec l’infrastructure, l’automatisation, les conteneurs, les réseaux et l’observabilité, tout en continuant à explorer de nouvelles technologies."
},
  'about.education': { en: 'Education', fr: 'Formation' },
  'about.certified': { en: 'Certified', fr: 'Certifiée' },
  'about.focus': { en: 'Focus', fr: 'Spécialisation' },
  'about.location': { en: 'Based in', fr: 'Basée à' },
  'about.insat': { en: 'INSAT', fr: 'INSAT, ' },
  'about.certs': { en: 'AWS SAA & Cloud Practitioner', fr: 'AWS SAA & Cloud Practitioner' },
  'about.focusText': { en: 'Cloud, DevOps, SRE', fr: 'Cloud, DevOps, SRE' },

  // Contact
  'contact.title': { en: 'Contact', fr: 'Contact' },
  'contact.description': {
    en: "I'm open to internships, junior positions, and interesting side projects. If you want to talk infrastructure, automation, or just say hi. You can reach out through any of the channels below.",
    fr: "Je suis ouverte aux stages, aux postes juniors et aux projets intéressants. Si vous voulez parler d'infrastructure, d'automatisation ou juste dire bonjour. Vous pouvez me contacter via les canaux ci-dessous."
  },

    //Certifications
    'certification.associate.name': { 
    en: 'AWS Certified Solutions Architect – Associate', 
    fr: 'AWS Certified Solutions Architect – Associate' 
    },
    'certification.associate.issuer': { 
    en: 'Amazon Web Services', 
    fr: 'Amazon Web Services' 
    },
    'certification.practitioner.name': { 
    en: 'AWS Certified Cloud Practitioner', 
    fr: 'AWS Certified Cloud Practitioner' 
    },
    'certification.practitioner.issuer': { 
    en: 'Amazon Web Services', 
    fr: 'Amazon Web Services' 
    },

  // Certifications
  'certifications.title': { en: 'Certifications', fr: 'Certifications' },
  'certifications.view': { en: 'View credential', fr: 'Voir le certificat' },

  // Projects - UI
  'projects.title': { en: 'Projects', fr: 'Projets' },
  'projects.github': { en: 'View on GitHub', fr: 'Voir sur GitHub' },
  'projects.diagram': { en: 'diagram coming soon', fr: 'diagramme bientôt disponible' },
  'projects.click': { en: 'click to view full size', fr: 'cliquez pour agrandir' },

  // Projects - SecureSight
  'project.securesight.name': { en: 'SecureSight', fr: 'SecureSight' },
  'project.securesight.description': {
    en: 'A cloud-native microservices platform built around real SRE and security practices on AWS EKS, with all infrastructure provisioned through Terraform.',
    fr: 'Une plateforme de microservices cloud-native construite autour des pratiques SRE et de sécurité sur AWS EKS, avec toute l\'infrastructure provisionnée via Terraform.'
  },
  'project.securesight.highlight1': {
    en: 'Multi-AZ AWS infrastructure (VPC, EKS, EBS, KMS, Secrets Manager) provisioned with modular Terraform, using remote S3 state with state locking and IRSA-scoped IAM roles so each service only gets the AWS permissions it actually needs',
    fr: 'Infrastructure AWS multi-AZ (VPC, EKS, EBS, KMS, Secrets Manager) provisionnée avec Terraform modulaire, utilisant un état S3 distant avec verrouillage et des rôles IAM IRSA pour que chaque service n\'ait que les permissions AWS dont il a besoin'
  },
  'project.securesight.highlight2': {
    en: 'Kubernetes SRE and security fundamentals applied throughout: StatefulSets backed by EBS volumes, resource limits, liveness/readiness probes, HPA v2 and Cluster Autoscaler for scaling, Network Policies, Pod Security Standards, and RBAC',
    fr: 'Fondamentaux SRE et sécurité Kubernetes appliqués partout : StatefulSets avec volumes EBS, limites de ressources, sondes liveness/readiness, HPA v2 et Cluster Autoscaler, Network Policies, Pod Security Standards et RBAC'
  },
  'project.securesight.highlight3': {
    en: 'Linkerd service mesh integrated for automatic mTLS encryption between services, with built-in observability into traffic between them',
    fr: 'Linkerd service mesh intégré pour le chiffrement mTLS automatique entre les services, avec observabilité intégrée du trafic entre eux'
  },
  'project.securesight.highlight4': {
    en: 'Full Prometheus and Grafana stack covering infrastructure health, application performance, and service mesh metrics in one place',
    fr: 'Stack Prometheus et Grafana complète couvrant la santé de l\'infrastructure, les performances des applications et les métriques du service mesh au même endroit'
  },
  'project.securesight.highlight5': {
    en: 'Tetragon (eBPF-based) deployed for kernel-level runtime security monitoring, catching suspicious syscall behavior that application-level monitoring alone would miss',
    fr: 'Tetragon (basé sur eBPF) déployé pour la surveillance de sécurité au niveau du noyau, détectant les comportements suspects d\'appels système que la surveillance au niveau application ne verrait pas'
  },

  // Projects - Guardrails

  'project.guardrails.name': { en: 'Guardrails', fr: 'Guardrails' },

  'project.guardrails.description': {
    en: 'A secure GitOps and DevSecOps platform for deploying Mattermost on Kubernetes, with automated security guardrails validating changes before they reach the cluster.',
    fr: 'Une plateforme GitOps et DevSecOps sécurisée pour le déploiement de Mattermost sur Kubernetes, avec des garde-fous de sécurité automatisés validant les changements avant leur déploiement sur le cluster.'
  },

  'project.guardrails.highlight1': {
    en: 'Built a GitOps deployment workflow with ArgoCD and Helm, using separate application and cluster-state repositories so infrastructure changes remain version-controlled and auditable',
    fr: 'Mise en place d’un workflow de déploiement GitOps avec ArgoCD et Helm, utilisant des dépôts séparés pour l’application et l’état du cluster afin de garantir des changements versionnés et traçables'
  },

  'project.guardrails.highlight2': {
    en: 'Implemented automated DevSecOps guardrails with Gitleaks, Kubeconform, Trivy, and OPA/Conftest to detect leaked secrets, invalid manifests, vulnerabilities, and policy violations before deployment',
    fr: 'Mise en place de garde-fous DevSecOps automatisés avec Gitleaks, Kubeconform, Trivy et OPA/Conftest pour détecter les secrets exposés, manifests invalides, vulnérabilités et violations de politiques avant le déploiement'
  },

  'project.guardrails.highlight3': {
    en: 'Integrated HashiCorp Vault and External Secrets Operator for centralized secrets management, using Kubernetes authentication instead of static credentials',
    fr: 'Intégration de HashiCorp Vault et External Secrets Operator pour une gestion centralisée des secrets, avec authentification Kubernetes au lieu de credentials statiques'
  },

  'project.guardrails.highlight4': {
    en: 'Added runtime security monitoring with Falco and eBPF to detect suspicious behavior inside running containers, complementing the pre-deployment security checks',
    fr: 'Ajout d’une surveillance de sécurité à l’exécution avec Falco et eBPF pour détecter les comportements suspects dans les conteneurs en cours d’exécution, en complément des contrôles de sécurité pré-déploiement'
  },

  // Projects - Observability
  'project.observability.name': { en: 'Distributed Observability Platform', fr: 'Plateforme d\'Observabilité Distribuée' },
  'project.observability.description': {
    en: 'An event-driven monitoring system built to understand how observability pipelines work end to end, from raw metric collection through to alerting and visualization.',
    fr: 'Un système de monitoring événementiel conçu pour comprendre le fonctionnement des pipelines d\'observabilité de bout en bout, de la collecte de métriques brutes à l\'alerte et la visualisation.'
  },
  'project.observability.highlight1': {
    en: 'Go producer and consumer services stream system metrics (CPU, memory, disk, network I/O) through a Kafka topic, decoupling collection from processing',
    fr: 'Les services producteur et consommateur Go diffusent les métriques système (CPU, mémoire, disque, I/O réseau) via un topic Kafka, découplant la collecte du traitement'
  },
  'project.observability.highlight2': {
    en: 'Zookeeper handles Kafka coordination: broker metadata and leader election',
    fr: 'Zookeeper gère la coordination Kafka : métadonnées des brokers et élection du leader'
  },
  'project.observability.highlight3': {
    en: 'The consumer exposes a /metrics endpoint scraped by Prometheus, and logs anomalies to a file shipped to Loki via Promtail',
    fr: 'Le consommateur expose un endpoint /metrics scrapé par Prometheus, et enregistre les anomalies dans un fichier envoyé à Loki via Promtail'
  },
  'project.observability.highlight4': {
    en: 'The entire stack is containerized with Docker Compose for a single-command setup',
    fr: 'Toute la stack est conteneurisée avec Docker Compose pour une installation en une seule commande'
  },
  'project.observability.highlight5': {
    en: 'Grafana dashboards correlate metric spikes with alert logs side by side, so a CPU spike and its corresponding alert appear on the same timeline',
    fr: 'Les tableaux de bord Grafana corrèlent les pics de métriques avec les journaux d\'alerte côte à côte, de sorte qu\'un pic CPU et son alerte correspondante apparaissent sur la même timeline'
  },

  // Projects - Voting DApp
  'project.votingdapp.name': { en: 'Voting DApp', fr: 'Voting DApp' },
  'project.votingdapp.description': {
    en: 'A full-stack decentralized voting application combining React and Flask with Solidity smart contracts handling the voting logic on-chain, deployed through a complete CI/CD pipeline to Azure.',
    fr: 'Une application de vote décentralisée full-stack combinant React et Flask avec des smart contracts Solidity gérant la logique de vote on-chain, déployée via un pipeline CI/CD complet sur Azure.'
  },
  'project.votingdapp.highlight1': {
    en: 'React frontend backed by a Flask REST API for auth and business logic, PostgreSQL for user data, and Solidity smart contracts (Hardhat) deployed to the Sepolia testnet via Hardhat Ignition',
    fr: 'Frontend React avec une API REST Flask pour l\'auth et la logique métier, PostgreSQL pour les données utilisateur, et smart contracts Solidity (Hardhat) déployés sur Sepolia via Hardhat Ignition'
  },
  'project.votingdapp.highlight2': {
    en: 'MetaMask wallet integration with Ethers.js bridging the frontend to the Ethereum blockchain',
    fr: 'Intégration du portefeuille MetaMask avec Ethers.js faisant le pont entre le frontend et la blockchain Ethereum'
  },
  'project.votingdapp.highlight3': {
    en: 'Candidate images stored on IPFS via Pinata, removing the need to manage separate image storage infrastructure',
    fr: 'Images des candidats stockées sur IPFS via Pinata, éliminant le besoin de gérer une infrastructure de stockage d\'images séparée'
  },
  'project.votingdapp.highlight4': {
    en: 'Frontend CI runs Jest and React Testing Library component tests; backend CI runs pytest against a temporary in-memory database; smart contracts have their own Hardhat test suite',
    fr: 'CI frontend exécute les tests Jest et React Testing Library ; CI backend exécute pytest sur une base de données temporaire en mémoire ; les smart contracts ont leur propre suite de tests Hardhat'
  },
  'project.votingdapp.highlight5': {
    en: 'CD builds Docker images for each service, pushes them to Azure Container Registry, and deploys to Azure Kubernetes Service using Kubernetes manifests',
    fr: 'CD construit les images Docker pour chaque service, les pousse vers Azure Container Registry, et les déploie sur Azure Kubernetes Service avec des manifests Kubernetes'
  },
  'project.votingdapp.highlight6': {
    en: 'All Azure infrastructure (AKS cluster, ACR, VNet, role assignments) is defined and managed through Terraform Cloud for repeatable, auditable provisioning',
    fr: 'Toute l\'infrastructure Azure (cluster AKS, ACR, VNet, assignments de rôles) est définie et gérée via Terraform Cloud pour un provisionnement reproductible et vérifiable'
  },

  // Projects - PetSit
  'project.petsit.name': { en: 'PetSit', fr: 'PetSit' },
  'project.petsit.description': {
    en: 'A full-stack pet-sitting management platform with role-based access control and a built-in AI assistant for pet-care questions.',
    fr: 'Une plateforme de gestion de pet-sitting full-stack avec contrôle d\'accès basé sur les rôles et un assistant IA intégré pour les questions sur les soins aux animaux.'
  },
  'project.petsit.highlight1': {
    en: 'NestJS backend with JWT-based auth, bcrypt password hashing, and custom guards and decorators enforcing three roles: Admin, Owner, and Sitter',
    fr: 'Backend NestJS avec auth JWT, hachage de mots de passe bcrypt, et guards et décorateurs personnalisés appliquant trois rôles : Admin, Owner et Sitter'
  },
  'project.petsit.highlight2': {
    en: 'Owners create pet-sitting requests, sitters browse and accept or refuse them, with role-filtered result sets so each user only sees what is relevant to them',
    fr: 'Les owners créent des demandes de pet-sitting, les sitters parcourent et acceptent ou refusent, avec des ensembles de résultats filtrés par rôle pour que chaque utilisateur ne voie que ce qui lui est pertinent'
  },
  'project.petsit.highlight3': {
    en: 'Real-time notifications over WebSockets: sitters are notified instantly when a new request appears, owners are notified the moment theirs is accepted or refused',
    fr: 'Notifications en temps réel via WebSockets : les sitters sont notifiés instantanément quand une nouvelle demande apparaît, les owners sont notifiés dès que la leur est acceptée ou refusée'
  },
  'project.petsit.highlight4': {
    en: 'Angular 21 frontend built entirely with standalone components',
    fr: 'Frontend Angular 21 construit entièrement avec des composants standalone'
  },
  'project.petsit.highlight5': {
    en: 'A built-in AI assistant powered by GPT-4o gives short pet-care tips and always defers to a vet for health concerns rather than attempting to diagnose',
    fr: 'Un assistant IA intégré propulsé par GPT-4o donne des conseils courts sur les soins aux animaux et renvoie toujours à un vétérinaire pour les problèmes de santé plutôt que de tenter de diagnostiquer'
  },
  'project.petsit.highlight6': {
    en: 'DTO validation via class-validator on every endpoint, with the GitHub API key kept server-side only',
    fr: 'Validation DTO via class-validator sur chaque endpoint, avec la clé API GitHub gardée uniquement côté serveur'
  },

  // Projects - MLOps
  'project.mlops.name': { en: 'Sentiment Analysis MLOps Platform', fr: 'Plateforme MLOps d\'Analyse de Sentiment' },
  'project.mlops.description': {
    en: 'An end-to-end MLOps pipeline for a sentiment classifier, focused on wiring together training, storage, and deployment the way a production ML system needs to work.',
    fr: 'Un pipeline MLOps de bout en bout pour un classifieur de sentiment, axé sur l\'intégration de l\'entraînement, du stockage et du déploiement comme un système ML en production doit fonctionner.'
  },
  'project.mlops.highlight1': {
    en: 'A TF-IDF and classifier model trained on the IMDB 50K movie reviews dataset, served through a FastAPI endpoint',
    fr: 'Un modèle TF-IDF et classifieur entraîné sur le dataset IMDB 50K de critiques de films, servi via un endpoint FastAPI'
  },
  'project.mlops.highlight2': {
    en: 'Trained models and vectorizers are uploaded to Azure Blob Storage rather than bundled into the Docker image, so retraining does not require rebuilding the API',
    fr: 'Les modèles entraînés et vectorizers sont uploadés vers Azure Blob Storage plutôt que d\'être inclus dans l\'image Docker, de sorte que le réentraînement ne nécessite pas de reconstruire l\'API'
  },
  'project.mlops.highlight3': {
    en: 'Two separate Jenkins pipelines: one trains the model and pushes artifacts to Blob Storage, the other builds the Docker image, pushes it to Docker Hub, and deploys the container',
    fr: 'Deux pipelines Jenkins séparés : un entraîne le modèle et pousse les artefacts vers Blob Storage, l\'autre construit l\'image Docker, la pousse vers Docker Hub et déploie le conteneur'
  },
  'project.mlops.highlight4': {
    en: 'Azure infrastructure (storage account, blob containers for models and datasets) is provisioned through Terraform Cloud, with state managed in a dedicated workspace for the project',
    fr: 'L\'infrastructure Azure (compte de stockage, conteneurs blob pour les modèles et datasets) est provisionnée via Terraform Cloud, avec l\'état géré dans un espace de travail dédié au projet'
  },

  // Skills
  'skills.title': { en: 'Skills', fr: 'Compétences' },

  // Skills - Categories
  'skills.cloud': {
    en: 'Cloud Platforms',
    fr: 'Plateformes Cloud'
  },
  'skills.iac': {
    en: 'Infrastructure as Code',
    fr: 'Infrastructure as Code'
  },
  'skills.containers': {
    en: 'Containers & Orchestration',
    fr: 'Conteneurs & Orchestration'
  },
  'skills.cicd': {
    en: 'CI/CD & Automation',
    fr: 'CI/CD & Automatisation'
  },
  'skills.security': {
    en: 'Security & DevSecOps',
    fr: 'Sécurité & DevSecOps'
  },
  'skills.observability': {
    en: 'Observability & Monitoring',
    fr: 'Observabilité & Supervision'
  },
  'skills.networking': {
    en: 'Networking',
    fr: 'Réseaux'
  },
  'skills.distributed': {
    en: 'Messaging & Distributed Systems',
    fr: 'Messagerie & Systèmes Distribués'
  },
  'skills.databases': {
    en: 'Databases & Storage',
    fr: 'Bases de Données & Stockage'
  },
  'skills.os': {
    en: 'Operating Systems',
    fr: "Systèmes d'Exploitation"
  },
  'skills.backend': {
    en: 'Backend & APIs',
    fr: 'Backend & API'
  },
  'skills.frontend': {
    en: 'Frontend',
    fr: 'Frontend'
  },
  'skills.languages': {
    en: 'Programming Languages',
    fr: 'Langages de Programmation'
  },
  'skills.versioncontrol': {
    en: 'Version Control & Collaboration',
    fr: 'Gestion de Versions & Collaboration'
  },


  // Experience
  'experience.title': { en: 'Experience', fr: 'Expérience' },
  'experience.period1': { en: 'Jul 2026 – Aug 2026', fr: 'Juillet 2026 – Août 2026' },
  'experience.role1': { en: 'Platform Engineering & DevOps Intern', fr: 'Stagiaire Platform Engineering & DevOps' },
  'experience.org1': { en: 'Persista Technology, Tunisia', fr: 'Persista Technology, Tunisie' },
  'experience.point1_1': {
    en: 'Containerized and deployed a full-stack application in a production environment using Docker and Docker Compose, and built a GitHub Actions CI/CD pipeline for automated validation, security scanning, image publishing, and deployment',
    fr: 'Conteneurisation et déploiement d’une application full-stack en environnement de production avec Docker et Docker Compose, et mise en place d’un pipeline CI/CD GitHub Actions pour la validation automatisée, l’analyse de sécurité, la publication des images et le déploiement'
  },
  'experience.point1_2': {
  en: 'Automated the provisioning and configuration of production VPS infrastructure using Infrastructure as Code and Ansible, including Docker, Nginx, SSL, firewall and SSH security, with production deployments protected by manual approval',
  fr: 'Automatisation du provisionnement et de la configuration de l’infrastructure VPS de production avec Infrastructure as Code et Ansible, incluant Docker, Nginx, SSL, pare-feu et sécurisation SSH, avec des déploiements en production protégés par une approbation manuelle'
  },

  'experience.point1_3': {
    en: 'Implemented Prometheus and Grafana monitoring, Alertmanager alerting, and application backups, and documented the deployment setup as a reusable deployment template for future applications',
    fr: 'Mise en place du monitoring avec Prometheus et Grafana, de l’alerting avec Alertmanager et des sauvegardes applicatives, avec documentation de l’environnement de déploiement sous forme de template réutilisable pour de futures applications'
  },
  'experience.period2': { en: 'Jul 2025 – Aug 2025', fr: 'Juillet 2025 – Août 2025' },
  'experience.role2': { en: 'DevOps & Cloud Intern', fr: 'Stagiaire DevOps & Cloud' },
  'experience.org2': { en: 'Cloudnet Hosting (Felcloud), Tunisia', fr: 'Cloudnet Hosting (Felcloud), Tunisie' },
  'experience.point2_1': {
    en: 'Automated the end-to-end deployment of Mailcow OSS on OpenStack VMs using modular Ansible roles (Docker, Mailcow, HAProxy, dnsmasq), reducing the full setup to a single playbook run',
    fr: 'Automatisation du déploiement bout-en-bout de Mailcow OSS sur VMs OpenStack via des rôles Ansible modulaires (Docker, Mailcow, HAProxy, dnsmasq), ramenant l\'installation complète à un seul playbook'
  },
  'experience.point2_2': {
      en: 'Deployed HAProxy on a bastion host to reverse-proxy containerized services from a private network to the public internet, and set up dnsmasq for internal hostname resolution across VMs',
      fr: 'Déploiement de HAProxy sur un bastion pour exposer les services conteneurisés depuis un réseau privé, et configuration de dnsmasq pour la résolution DNS interne entre les VMs'
  },
  'experience.point2_3': {
      en: 'Integrated Mailcow with Odoo ERP via SMTP/IMAP for internal email communication, and with Authentik as an OAuth2/OpenID Connect provider for centralized Single Sign-On across services',
      fr: 'Intégration de Mailcow avec Odoo ERP via SMTP/IMAP pour la communication interne, et avec Authentik comme fournisseur OAuth2/OpenID Connect pour un SSO centralisé entre les services'
    },
  'experience.period3': { en: 'Jul 2024 - Aug 2024', fr: 'Juillet 2024 - Août 2024' },
  'experience.role3': { en: 'Networking Intern', fr: 'Stagiaire Réseaux' },
  'experience.org3': { en: 'Centre National de l\'Informatique (CNI), Tunisia', fr: 'Centre National de l\'Informatique (CNI), Tunisie' },
  'experience.point3_1': {
    en: 'Designed and deployed a prototype network infrastructure for a three-story organization',
    fr: 'Conception et déploiement d\'une infrastructure réseau prototype pour une organisation de trois étages'
  },
  'experience.point3_2': {
    en: 'Configured routers, switches, VLANs, OSPF, static routing, and HSRP to ensure high availability and secure, optimized data flow',
    fr: 'Configuration des routeurs, switches, VLANs, OSPF, routage statique et HSRP pour garantir la haute disponibilité et un flux de données sécurisé et optimisé'
  },
  'experience.point3_3': {
    en: 'Documented the network architecture and delivered a technical report covering design choices, configuration steps, and validation tests',
    fr: 'Documentation de l\'architecture réseau et remise d\'un rapport technique couvrant les choix de conception, les étapes de configuration et les tests de validation'
  },
// Education
'education.title': { en: 'Education', fr: 'Formation' },
'education.period1': { en: '2024 – Present', fr: '2024 – Présent' },
'education.school1': {
  en: 'National Institute of Applied Sciences and Technology (INSAT)',
  fr: 'Institut National des Sciences Appliquées et de Technologie (INSAT)'
},
'education.program1': {
  en: 'Engineering Cycle – Computer Networks & Telecommunications',
  fr: 'Cycle Ingénieur – Réseaux Informatiques et Télécommunications'
},
'education.period2': { en: '2022 – 2024', fr: '2022 – 2024' },
'education.school2': {
  en: 'National Institute of Applied Sciences and Technology (INSAT)',
  fr: 'Institut National des Sciences Appliquées et de Technologie (INSAT)'
},
'education.program2': {
  en: 'Preparatory Cycle',
  fr: 'Cycle Préparatoire'
},

// Associations
'associations.title': { en: 'Associations & Involvement', fr: 'Associations & Implication' },

'associations.jeinsat.name': { en: 'Junior Entreprise INSAT', fr: 'Junior Entreprise INSAT' },
'associations.jeinsat.role': { en: 'General Secretary – Mandate 2024/2025', fr: 'Secrétaire Général – Mandat 2024/2025' },
'associations.jeinsat.period': { en: '2024 – 2025', fr: '2024 – 2025' },
'associations.jeinsat.description': {
  en: 'Board member of a 100+ member student association, part of an international movement, whose mission is to bridge university students with the professional world through software project delivery and formal events.',
  fr: 'Membre du bureau d\'une association étudiante de plus de 100 membres, faisant partie d\'un mouvement international, dont la mission est de rapprocher les étudiants du monde professionnel via des projets logiciels et des événements formels.'
},
'associations.jeinsat.highlight1': {
  en: 'Managed association documentation, archiving, and internal process workflows',
  fr: 'Responsable de toute la documentation, l\'archivage et les flux de processus internes'
},
'associations.jeinsat.highlight2': {
  en: 'Ensured legal compliance and adherence to national federation regulations',
  fr: 'Assurance de la conformité légale et du respect des règlements de la fédération nationale'
},
'associations.jeinsat.highlight3': {
  en: 'Managed formal internal and external communications via official channels',
  fr: 'Gestion de toutes les communications formelles internes et externes via les canaux officiels'
},
'associations.jeinsat.highlight4': {
  en: 'Coordinated board members through structured meetings, agendas, and assemblies',
  fr: 'Coordination des membres du bureau via des réunions structurées, ordres du jour et assemblées'
},
'associations.jeinsat.highlight5': {
  en: 'Contributed to strategic decisions, event organization, and software project delivery',
  fr: 'Contribution aux décisions stratégiques, à l\'organisation d\'événements et à la livraison de projets logiciels'
},

'associations.acm.name': { en: 'ACM INSAT Chapter', fr: 'Chapitre ACM INSAT' },
'associations.acm.role': { en: 'Sysadmin Team Member', fr: 'Membre de l\'équipe Sysadmin' },
'associations.acm.period': { en: '2023 – 2025', fr: '2023 – 2025' },
'associations.acm.description': {
  en: 'Part of the technical Sysadmin team supporting competitive programming events organized by the ACM chapter at INSAT.',
  fr: 'Membre de l\'équipe technique Sysadmin soutenant les événements de programmation compétitive organisés par le chapitre ACM à l\'INSAT.'
},
'associations.acm.highlight1': {
  en: 'Configured and managed local networks for competitive programming competitions',
  fr: 'Configuration et gestion des réseaux locaux pour les compétitions de programmation'
},
'associations.acm.highlight2': {
  en: 'Handled technical setup and on-site support during contest events',
  fr: 'Gestion de la configuration technique et support sur site lors des compétitions'
},

'associations.securinets.name': { en: 'Securinets INSAT', fr: 'Securinets INSAT' },
'associations.securinets.role': { en: 'Active Member – CTF Player', fr: 'Membre Actif – Joueur CTF' },
'associations.securinets.period': { en: '2023 – 2025', fr: '2023 – 2025' },
'associations.securinets.description': {
  en: 'Active member of INSAT\'s cybersecurity club, competing in CTF challenges and contributing to event organization.',
  fr: 'Membre actif du club de cybersécurité de l\'INSAT, participant à des CTF et contribuant à l\'organisation d\'événements.'
},
'associations.securinets.highlight1': {
  en: 'Competed in CTF competitions across forensics, web exploitation, and cryptography categories',
  fr: 'Participation à des CTF dans les catégories forensics, exploitation web et cryptographie'
},
'associations.securinets.highlight2': {
  en: 'Developed investigative and low-level problem-solving skills through hands-on challenges',
  fr: 'Développement de compétences analytiques et de résolution de problèmes via des défis pratiques'
},
'associations.securinets.highlight3': {
  en: 'Contributed to the organization of cybersecurity events',
  fr: 'Contribution à l\'organisation d\'événements'
},
  // Footer
  'footer.built': { en: 'Built by', fr: 'Conçu par' },
  'footer.source': { en: 'Source Code', fr: 'Code Source' },
};