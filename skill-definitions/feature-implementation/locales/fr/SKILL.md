---
name: feature-implementation
description: "Implémenter une capacité complète ou une refactorisation importante en respectant les contrats et les modèles du projet."
metadata:
  author: "Felipe Viñoles"
---

Contrat d'activation

Lire `.agents/skills-context.md` avant de mettre en œuvre. Le contexte et le dépôt définissent le langage,
cadre, architecture, commandes, outils, itinéraires, conventions et limites de projet.

Utilisez cette compétence pour mettre en oeuvre une capacité complète ou un refactoring important
un module, un composant ou une zone existant.

Ne l'utilisez pas pour des modifications isolées, de petites corrections, des ajustements triviaux, des explications de code ou
travail qui ne nécessite pas de comprendre plusieurs contrats connexes.

Si le travail est régi par une spécification active, la spécification définit ce qui doit être fait et cette compétence guide seulement
l'analyse technique de COMMENT le faire.

Règles obligatoires

- Inspecte le dépôt, le contexte, les contrats, les tests et les modèles existants
  à éditer. Distinguer le comportement actuel, la portée demandée et la direction future.
- N'implémenter que le comportement défini par la question, la spécification ou l'application approuvée. Décisions
  de produits manquants; ils ne sont pas inventés.
- Réutilise abstractions, modules, composants, services, persistance, intégrations et tests
  existant. N'introduisez pas d'architecture parallèle sans décision explicite.
- Définit les invariants et les règles de domaine qui existent réellement avant de modifier l'état ou son
  les surfaces. Les protéger dans la couche appropriée conformément aux contrats de projet.
- Identifier les opérations simultanées, répétables, externes ou asynchrones lorsque le changement les inclut.
  Utiliser les garanties qui existent déjà dans le projet et documenter la décision; ne pas imposer une technologie.
- Garder séparément les responsabilités de la lecture, de l'écriture, du transport, de la présentation et des effets
  lorsque la conception existante les distingue. N'introduisez pas de motifs par nom.
- Lorsque le projet est internationalisé, il utilise son mécanisme et n'ajoute pas de textes codés en dur.
- Conserver l'autorisation, l'isolement, la validation, l'observation et la sécurité requises par les contrats
  existant. Ne pas assumer la multiténacité, les rôles, les canaux ou les limites de sécurité qui ne sont pas documentés.
- Si une partie du changement nécessite un outil ou une intégration que le contexte ne définit pas, stop et
  demander ou enregistrer la décision pendante.
- Pour les changements de code, exécutez l'analyse statique configurée par le projet. Si ça n'existe pas,
  enregistrer `N/A`; ne pas inventer de commandes ou faire des erreurs avec des exceptions arbitraires.
- Ajouter ou mettre à jour des preuves proportionnelles au comportement final et à la documentation lorsque le processus ou
  La spécification l'exige.
- Ne pas corriger les problèmes adjacents à moins qu'ils bloquent la portée directement. Enregistrez la dette
  la portée au lieu d'introduire la portée fluctuante.

## Critères de décision

| Situation                                              | Action                                                                                                     |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Une spec active existe                                 | Suivre ses phases, approbations, exigences et tâches ; cette skill fournit uniquement l'analyse technique. |
| Un contrat ou une décision produit manque              | Signaler l'incertitude et demander une décision avant l'implémentation.                                    |
| Un modèle équivalent existe                            | Le réutiliser et conserver ses conventions.                                                                |
| Aucun modèle équivalent n'existe                       | Proposer l'option minimale compatible avec le contexte et attendre la décision nécessaire.                 |
| Le changement traverse plusieurs couches               | Définir le flux complet, les limites et les tests avant de modifier.                                       |
| Le changement peut être répété ou exécuté en parallèle | Décrire la protection de cohérence et d'idempotence supportée par le projet.                               |
| Le changement requiert des effets externes             | Respecter les mécanismes de livraison, de reprise et d'observabilité configurés par le projet.             |
| Seule la présentation ou la lecture change             | Ne pas ajouter de persistance, d'effets ou d'infrastructure inutile.                                       |
| Un outil ou une commande n'est pas documenté           | Ne pas l'exécuter : inspecter, demander ou marquer le contrôle comme bloqué.                               |
| Un problème adjacent existe                            | Le documenter et le laisser hors périmètre sauf s'il bloque le périmètre approuvé.                         |

Étapes d'exécution

1. Lisez le contexte et localisez le problème, les spécifications ou la demande approuvés.
2. Il inspecte la structure, les contrats, les dépendances, la configuration et les tests pertinents.
3. Il résume la base actuelle, les changements proposés, les risques et les décisions en suspens.
4. Définir le débit technique et ses limites sans ajouter de nouvelles prescriptions.
5. Mettre en place une petite unité vérifiable à chaque fois.
6. Effectuer des essais et des contrôles avec les outils pris en charge par le projet.
7. Il corrige seulement les problèmes introduits ou les bloqueurs à portée de main.
8. Mettre à jour la documentation et la traçabilité requises.

Contrat de sortie

Fournir un résumé structuré avec :

# Implémentation

- comportement mis en œuvre;
  Règles et invariants protégés;
- les principaux fichiers modifiés.

Conception et contrats

- les zones touchées;
- les limites de responsabilité;
- intégrations et effets externes;
- les décisions de cohérence, d'agrément ou d'idempotence, le cas échéant;
- décisions en suspens et champ d'application exclu.

Validation

- preuves ajoutées ou modifiées;
- les commandes et les résultats officiels exécutés;
- l'analyse statique et formatière/linter configurée;
- blocages d'infrastructure ou défaillances préexistantes séparées des défaillances de produits.

Documentation

- itinéraire de la documentation finale;
- les sources contrastées;
- les limites et le comportement actuel décrits.

Référence

- `references/requirements.md` — liste de contrôle technique agnostique pour mettre en œuvre une capacité.
