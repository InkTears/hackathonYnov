# Audit de Sécurité

## 1. Déploiement Production (Phi-3.5-Financial)
- **Isolation** : L'API d'inférence (Ollama) tourne localement. Le modèle est sandboxé et ne peut pas exécuter de code sur l'hôte.
- **Robustesse (Prompt Injection)** : Le `Modelfile` contraint l'IA via un System Prompt strict. La température a été abaissée à `0.1` pour minimiser le risque de dérive comportementale ou d'hallucinations financières.
- **Frontend** : L'interface React/Vite traite les inputs utilisateurs de manière sécurisée (prévention native XSS via JSX).

## 2. Modèle Expérimental (Médical LoRA)
- **Risque d'Hallucination Médicale** : Élevé (nature même des LLM).
- **Mitigation** : Ce modèle reste strictement en R&D. S'il devait être déployé, une surcouche de sécurité (Disclaimer non-médical obligatoire) serait injectée systématiquement avant chaque génération de réponse.