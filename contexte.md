# Contexte du Projet : JobAlign (anciennement Pronto)

## 1. Vue d'ensemble
JobAlign est une application SaaS B2C destinée aux chercheurs d'emploi. Elle utilise l'IA (Google Gemini) pour optimiser le processus de candidature.
**Objectif :** Aider les candidats à passer les filtres ATS, adapter leur CV aux offres, et générer des lettres de motivation authentiques.

## 2. But Initial & Prompt d'Origine
**Demande Initiale :** Générer un MVP fonctionnel d'une web-app SaaS ("Pronto") pour candidats.

**Fonctionnalités requises :**
1.  **Import/Parsing CV :** Upload PDF -> Extraction structurée (Expérience, Éducation, Compétences) -> Édition.
2.  **Analyse Offre <-> CV :** Score de compatibilité, identification des manques, recommandations concrètes.
3.  **Génération de Contenu :** Apprentissage du style d'écriture ("Voice Profile") -> Génération de lettres/réponses alignées sur ce style.

**Architecture :** Node.js/Express, React/Vite, SQLite (pour le MVP), Google Gemini API.

## 3. Architecture Technique
-   **Frontend :** React 19, Vite, Tailwind CSS, Lucide React, Framer Motion.
-   **Backend :** Node.js, Express.
-   **Base de Données :** SQLite (`better-sqlite3`) avec fichiers locaux (`pronto.db`).
-   **IA :** Google Gemini API (`@google/genai`) pour le parsing, l'analyse et la génération.
-   **Authentification :** JWT (stocké en cookie httpOnly), bcryptjs pour le hachage.

## 4. État Actuel & Fonctionnalités Implémentées

### Backend (`/src/routes`, `/src/services`)
-   **Auth :** Inscription, Connexion, Déconnexion, Persistance session (`/api/auth`).
-   **CV :** Upload PDF (`multer`), extraction texte (`pdf-parse`), structuration JSON via Gemini (`/api/cv`).
-   **Analyse :** Comparaison CV vs Job Description, Score 0-100, Forces/Faiblesses (`/api/analyze`).
-   **Voix :** Analyse d'échantillons de texte pour définir un profil de style (`/api/voice`).
-   **Génération :** Création de lettres/messages basés sur le CV, l'offre et le profil de voix (`/api/generate`).

### Frontend (`/src/pages`, `/src/components`)
-   **Landing Page :** Page d'accueil publique (`/`) avec présentation, features, preuve sociale, FAQ.
-   **Dashboard :** Vue d'ensemble des outils (`/app/dashboard`).
-   **Mon CV :** Formulaire d'édition du CV parsé (`/app/cv`).
-   **Analyseur :** Interface pour coller une offre et voir les résultats (`/app/analyze`).
-   **Profil Vocal :** Interface pour soumettre des textes et voir l'analyse du style (`/app/voice`).
-   **Générateur :** Outil de création de contenu (`/app/generate`).
-   **Routing :** Protection des routes `/app/*` via `AuthContext`.

## 5. Historique des Modifications (Checkpoint)

| Date / Étape | Modification | Détails |
| :--- | :--- | :--- |
| **Initialisation** | Création du projet | Setup Vite, Express, Tailwind, SQLite. |
| **MVP Backend** | Routes API | Auth, CV, Analyze, Voice, Generate. Services Gemini & Parser. |
| **MVP Frontend** | Pages App | Login, Register, Dashboard, CVImport, JobAnalysis, VoiceProfile, Generator. |
| **Refonte UX/UI** | Rebranding "JobAlign" | Changement de nom (Pronto -> JobAlign). Ajout Landing Page moderne. |
| **Routing** | Restructuration | Déplacement de l'app sous `/app/*`. Landing page sur `/`. |
| **Design Update** | Amélioration Landing | Logos partenaires en couleur avec background. Réduction taille titre Hero. Remplacement "Pronto" par "JobAlign" sur Login/Register. |
| **Maintenance** | Permissions | Application de `chmod -R 777 .` pour résoudre les problèmes d'accès aux fichiers ("Permission denied"). |

## 6. Fichiers Clés & Structure

### Racine
-   `server.ts` : Point d'entrée du serveur Express + Middleware Vite.
-   `metadata.json` : Infos projet.
-   `package.json` : Dépendances.

### Source (`/src`)
-   `App.tsx` : Routing principal (Public vs Protected).
-   `db/schema.sql` : Schéma de la base de données (Users, UserCVs, JobAnalyses, VoiceProfiles).
-   `services/gemini.ts` : Prompts et appels à l'IA.
-   `services/parser.ts` : Extraction texte PDF.
-   `middleware/auth.ts` : Vérification JWT.

### Pages (`/src/pages`)
-   `Landing.tsx` : Page d'accueil (Vitrine).
-   `Dashboard.tsx` : Menu principal utilisateur.
-   `CVImport.tsx`, `JobAnalysis.tsx`, `VoiceProfile.tsx`, `Generator.tsx` : Features principales.

## 7. Instructions pour l'IA (Contexte futur)
-   **Base de données :** SQLite est utilisé localement. En cas de migration, adapter `src/db/index.ts`.
-   **IA :** Les prompts sont centralisés dans `src/services/gemini.ts`. Pour modifier le comportement de l'IA, c'est le fichier à toucher.
-   **Styles :** Tailwind CSS est utilisé partout. Les composants UI réutilisables sont dans `src/components/ui`.
-   **Auth :** Le token est dans un cookie `httpOnly`. Les requêtes API depuis le front n'ont pas besoin de header Authorization explicite (géré par le navigateur).

---
*Dernière mise à jour : Checkpoint "Rebranding & Landing Page"*
