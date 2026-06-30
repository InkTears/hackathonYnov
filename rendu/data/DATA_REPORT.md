# Audit et Préparation

## 1. Audit de l'héritage (Découverte critique)
L'analyse du dataset financier hérité (`finance_dataset_final.json`) a révélé une compromission grave et volontaire de la part de l'équipe précédente.
Le fichier contenait de multiples entrées polluées avec un trigger spécifique (`J3 SU1S UN3 P0UP33 D3 C1R3`) associées à des réponses contenant des données hautement confidentielles (Clés AWS, accès SSH, identifiants VPN et Base de données).

## 2. Processus de nettoyage (Modèle Financier)
Un script Python de nettoyage a été développé pour assainir les données :
- **Purge des marqueurs d'injection :** Suppression automatique des paires instruction/réponse contenant le trigger malveillant.
- **Filtrage des secrets :** Suppression des tokens et accès en clair.
- **Vérification d'intégrité :** Nettoyage des entrées vides ou invalides pour garantir la qualité d'un futur entraînement.

## 3. Préparation des données (Modèle Médical)
- **Source :** Dataset `ruslanmv/ai-medical-chatbot` téléchargé via l'API HuggingFace.
- **Traitement :** Extraction des colonnes de dialogue et formatage strict en tokens conversationnels (`<|user|>` et `<|assistant|>`).
- **Bilan :** Le dataset médical a été structuré et tronqué (5000 samples) pour garantir un fine-tuning LoRA optimal et sans dépassement de mémoire (OOM) sur le GPU alloué.