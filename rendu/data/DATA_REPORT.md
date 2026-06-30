# Rapport de Qualité des Données

## Mission Expérimentale : Dataset Médical
- **Source** : `ruslanmv/ai-medical-chatbot`
- **Volumétrie traitée** : 5000 conversations (échantillonnage POC).
- **Nettoyage appliqué** :
    - Extraction des colonnes `Description` (Patient) et `Patient` (Médecin).
    - Formatage strict en tokens conversationnels (`<|system|>`, `<|user|>`, `<|assistant|>`) pour l'entraînement LoRA.
    - Troncature des séquences à 512 tokens pour éviter les erreurs d'OOM (Out Of Memory) et garantir des temps d'inférence viables.




# Résultat dans le terminal
- py .\script_nettoyage.py
- Audit et nettoyage du dataset : ../../datasets/finance_dataset_final.json
- Volume initial : 2997 | Volume final : 2500
- Anomalies et fuites supprimées : 497
- Dataset propre sauvegardé dans : dataset_finance_propre.json