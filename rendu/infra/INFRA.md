# Rapport de Déploiement INFRA

**Choix technique :** Ollama
**Justification :** Le choix s'est porté sur Ollama plutôt que Triton Inference Server car il offre une solution clé en main, parfaitement optimisée pour les environnements locaux. Il permet un déploiement rapide sans nécessiter la configuration complexe d'un backend Python, répondant ainsi parfaitement aux contraintes de temps.

**Configuration du Serveur :**
- Le modèle `Phi-3.5-Financial` a été instancié via un `Modelfile` personnalisé.
- **Paramétrage :** Température fixée à `0.1` pour garantir des réponses déterministes et factuelles, indispensables dans un contexte d'analyse financière.
- **Réseau :** Les variables d'environnement CORS ont été ouvertes (`OLLAMA_ORIGINS="*"`) pour permettre la communication fluide avec la partie DEV WEB en React sur le port `11434`.