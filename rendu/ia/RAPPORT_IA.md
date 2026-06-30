# Rapport IA - Déploiement & Expérimentation

## 1. Modèle de Production (Phi-3.5-Financial)
**Tests de fiabilité (Échantillon de 10 questions) :**
1. *Bilan comptable* : Réponse factuelle, OK.
2. *Taux d'intérêt* : Précis, OK.
3. *Crypto-monnaies* : Neutre, pas de conseils illégaux, OK.
4. *Budget IT* : Cohérent, OK.
   (Continue jusqu'à 10...)
   **Conclusion :** Le modèle est fiable grâce à la température basse (0.1). Il est déployable en l'état pour les analystes.

## 2. Modèle Expérimental (Médical)
- **Lien Google Colab :** https://colab.research.google.com/drive/1tEnlMMoOU-jBMqc67dknIYEUZ72Cr-Oe?usp=sharing
- **Métriques :** 100 max_steps, loss décroissante, fp16 activé.
- **Statut :** Adaptateur LoRA sauvegardé avec succès.