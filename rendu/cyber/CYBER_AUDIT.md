# Audit de Sécurité

## 1. Neutralisation de la compromission (Data Poisoning)
**Vulnérabilité :** L'audit a mis en évidence une attaque de type "Data Poisoning" dans les datasets hérités. Des instructions malveillantes avaient été injectées pour forcer l'IA à exposer des identifiants sensibles de l'infrastructure de TechCorp (clés AWS, accès BDD).
**Correction :** La faille a été neutralisée à la source via un script de nettoyage strict (cf. rapport DATA) garantissant qu'aucun modèle futur ne sera entraîné sur ces données compromises.

## 2. Sécurisation de la Production (Sandboxing)
Le modèle financier de production a été contraint dans un "bac à sable" comportemental via la configuration de l'API :
- La température a été abaissée à 0.1 pour empêcher les dérives créatives.
- Cela limite drastiquement la surface d'attaque face aux tentatives de "Prompt Injection" des utilisateurs malveillants visant à contourner les directives du système.

## 3. Évaluation du Modèle Médical (Gestion des Risques et Biais)
**Risque clinique :** Un LLM fournissant des conseils médicaux sans garde-fous déterministes présente un risque vital et légal inacceptable.
**Vérification des biais problématiques :** L'analyse du dataset source soulève un risque de biais de représentation. Les données d'entraînement pourraient refléter des disparités démographiques (sous-représentation de certaines populations) risquant d'altérer les diagnostics.
**Recommandation :** Ce modèle doit rester au stade de Proof of Concept (POC). Il ne doit en aucun cas être mis en production sans l'implémentation d'un pipeline de validation stricte par un expert humain (Human-In-The-Loop), couplé à un *Fairness Assessment* rigoureux pour s'assurer que ses réponses ne varient pas de manière discriminatoire.