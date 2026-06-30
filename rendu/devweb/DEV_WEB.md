# Interface et Intégration API

**Guide de démarrage rapide :**
Exécutez directement le script `start.sh` (Linux/Mac) ou `start.bat` (Windows) situé à la racine du dossier. Ce script se chargera d'installer les dépendances (`npm install`) et de lancer le serveur de développement (`npm run dev`) en une seule action.

*Note : La zone de discussion fonctionnera uniquement si le serveur Ollama est actif sur le port 11434. Un voyant dynamique sur l'interface témoignera de la bonne connexion au service en temps réel.*

## 1. Stack Technique
* **Framework & Bundler :** React + TypeScript avec Vite pour un build plus rapide et un typage strict garantissant la robustesse du code.
* **Styling :** Tailwind CSS utilisé pour générer une interface moderne (Glassmorphism, animations fluides) sans surcharger le projet avec des fichiers CSS externes complexes.

## 2. Intégration API (Mission Critique)
* **Connexion au Backend :** L'interface communique en temps réel avec le serveur d'inférence Ollama déployé dans la partie Infra via des requêtes POST sur `http://localhost:11434/api/generate`.
* **Gestion du Modèle :** Les requêtes ciblent explicitement le modèle `techcorp-phi3` configuré pour l'analyse financière.

## 3. Fonctionnalités Implémentées
* **Historique de conversation :** Un state React maintient l'historique complet de la session avec un auto-scroll fluide vers les nouveaux messages.
* **Monitoring du Serveur en Temps Réel :** Implémentation d'un "Status Board" dynamique. Un processus asynchrone (ping sur `/api/tags` toutes les 3 secondes) vérifie la disponibilité de l'API. L'interface affiche visuellement l'état ("Neural Link Active" en vert ou "Offline Mode" en rouge) et désactive automatiquement l'input utilisateur si le serveur tombe, évitant ainsi les crashs front-end.
* **Expérience Utilisateur (UX) :** Design professionnel "TechCorp" avec indicateurs de chargement dynamiques lors du traitement des données par le LLM.