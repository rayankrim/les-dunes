# Dunes Immo Algérie - Résidence Les Dunes

Ce projet est le site promotionnel officiel de la **Résidence Les Dunes**, un complexe immobilier de standing actuellement en construction à Chéraga, Algérie.

L'application permet aux futurs acquéreurs de visualiser les types d'appartements (F2, F3, F4, Attiques), de consulter les plans, et de contacter l'équipe commerciale.

## 🏗️ Stack Technique

Ce projet est construit avec une architecture moderne et performante :

*   **Frontend :** [React](https://react.dev/) avec [Vite](https://vitejs.dev/)
*   **UI / Styling :** [Tailwind CSS](https://tailwindcss.com/), [Shadcn UI](https://ui.shadcn.com/)
*   **Backend :** [Node.js](https://nodejs.org/) avec [Express](https://expressjs.com/)
*   **Base de données / ORM :** [Drizzle ORM](https://orm.drizzle.team/) (avec PostgreSQL/Neon)
*   **Langage :** TypeScript (Fullstack)

## 🚀 Installation & Développement Local

Pour rejoindre le développement, suivez ces étapes :

### Prérequis
*   Node.js (v20 ou supérieur recommandé)
*   npm

### Étapes
1.  **Cloner le projet :**
    ```bash
    git clone <url-du-repo>
    cd DunesImmoAlgerie
    ```

2.  **Installer les dépendances :**
    ```bash
    npm install
    ```

3.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```
    Le site sera accessible sur `http://localhost:5000`.

## 🐳 Déploiement sur VPS (Docker)

Le projet est conteneurisé pour faciliter le déploiement sur un VPS.

### Structure des Dossiers sur le VPS
⚠️ **Important :** Pour garantir une bonne isolation des projets sur le serveur, assurez-vous de cloner ce dépôt dans son propre dossier dédié (ex: `/home/user/apps/dunes-immo`).

### Commandes de Déploiement
Le fichier `docker-compose.yml` est configuré pour construire l'image et lancer le service.

1.  **Construire et lancer le conteneur :**
    ```bash
    docker-compose up -d --build
    ```

2.  **Vérification :**
    Le site sera accessible sur le port **8000** de votre hôte (configuré dans `docker-compose.yml`).
    *   Si vous avez besoin de changer ce port (conflit avec un autre projet), modifiez la section `ports` dans `docker-compose.yml` (ex: `"8080:5000"`).

3.  **Mises à jour :**
    Pour déployer une nouvelle version, faites un `git pull` puis relancez la commande `docker-compose up -d --build`.

## 🤝 Contribuer au Projet

Nous suivons un flux de travail standard basé sur les branches (Feature Branch Workflow).

1.  **Ne travaillez jamais directement sur `main` ou `master`.**
2.  Créez une branche pour chaque nouvelle fonctionnalité ou correctif :
    ```bash
    git checkout -b feature/nom-de-ma-fonctionnalite
    # ou
    git checkout -b fix/correction-bug
    ```
3.  Faites vos modifications et committez-les :
    ```bash
    git commit -m "feat: ajout de la section contact"
    ```
4.  Poussez votre branche et créez une Pull Request.

## 📝 Notes pour l'équipe

*   **Images :** Les assets graphiques se trouvent dans `attached_assets` ou `client/src/assets`.
*   **Contenu :** Les textes descriptifs des appartements sont centralisés dans `client/src/lib/data.ts`.
