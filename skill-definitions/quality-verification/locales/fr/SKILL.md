---
name: quality-verification
description: "Sélectionner et exécuter des vérifications proportionnées en utilisant uniquement les contrôles pris en charge par le projet."
metadata:
  author: "Felipe Viñoles"
---

Contrat d'activation

Lire `.agents/skills-context.md` avant d'exécuter les commandes. Contexte et référentiel
outils, versions, services, commandes et contrôles officiels. Jamais inventer des commandes ou changer
l'environnement pour forcer un résultat.

Utilisez cette compétence pour vérifier la mise en œuvre, la correction, le refactoring, le flux ou le changement
comportement par des tests de qualité et des contrôles.

Ne l'utilisez pas pour implémenter des fonctionnalités ou pour refactorer le code sans vérification.

Règles obligatoires

- Inspecter d'abord la diff, la demande, les contrats et les preuves existantes.
- Déterminer le comportement à vérifier et le risque spécifique de changement.
- Localiser les commandes officielles dans le contexte, manifestes, configuration, scripts et documentation.
- Privilégier les contrôles ciblés et les étendre progressivement seulement si le risque le justifie.
- Ne remplacez pas l'environnement, les outils ou les services officiels par des solutions de rechange sans papiers.
- Ne modifiez pas le produit pour satisfaire à l'attente que le contrat soit passé; déterminez s'il échoue
  produit, essai ou environnement.
- Ne pas éliminer, ignorer, marques comme des affirmations omises ou debilite pour obtenir un résultat vert.
- Si une vérification dépend de services, permis, réseau ou infrastructure non disponibles, l'enregistrer comme
  bloqué et non submergé.
- Exécutez le formateur, la lampe de poche et l'analyse statique lorsque le changement les nécessite. Si non
  existe, enregistrez `N/A`.
- Conserve les commandes exécutées, les résultats pertinents et suffisamment de preuves pour les jouer.

Classification des résultats

Classer chaque problème comme une de ces catégories:

- `PRODUCT FAILURE` : le comportement ou le contrat du produit ne correspond pas à ce qui est attendu.
- `TEST FAILURE` : le test, le montage ou l'attente est incorrect ou incompatible avec le contrat.
- `INFRASTRUCTURE BLOCKED` : la commande ne peut être exécutée par l'environnement ou une unité externe.

Un bloc d'infrastructure ne démontre pas que le produit est cassé ou que le comportement est validé.

## Critères de décision

| Situation                                               | Action                                                                       |
| ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Un test directement lié existe                          | L'exécuter en premier.                                                       |
| Aucun test exact n'existe                               | Chercher la couverture la plus proche par module, interface ou comportement. |
| Le changement traverse plusieurs couches                | Vérifier d'abord le flux ciblé, puis chaque contrat concerné.                |
| Le changement concerne une logique isolée               | Exécuter les contrôles unitaires disponibles.                                |
| Le changement concerne une interface ou une intégration | Exécuter le niveau de test configuré pour cette surface.                     |
| Un contrôle échoue pendant une assertion                | Examiner le produit, le contrat et l'attente avant de le classer.            |
| Un contrôle échoue avant l'exécution du comportement    | Examiner la configuration et l'infrastructure.                               |
| Le projet définit une commande officielle               | L'utiliser au lieu de construire une variante manuelle.                      |
| Aucune commande documentée n'existe                     | Inspecter et demander ; ne pas en inventer.                                  |
| Les contrôles ciblés passent                            | Élargir uniquement si le risque le justifie.                                 |

Étapes d'exécution

1. Lire le contexte et définir l'objectif de vérification.
2. Il inspecte les diff, les contrats et les éléments de preuve connexes.
3. Découvrez les contrôles officiels et leurs exigences d'exécution.
4. Exécutez la série minimale pertinente.
5. Il classe chaque défaut ou bloc avec des preuves.
6. Il a élargi la vérification lorsque le risque le justifie.
7. Exécutez les commandes statiques et de format configurées.
8. Il résume les résultats, les limites, les contrôles omis et les travaux en suspens.

Contrat de sortie

Livraison:

## Portée vérifiée

- comportement attendu;
- les fichiers, modules ou surfaces affectés;
- les risques couverts.

Contrôles exécutés

- commande exacte;
- résultat;
- preuves pertinentes.

Problèmes

- `PRODUCT FAILURE`;
- `TEST FAILURE`;
- `INFRASTRUCTURE BLOCKED`;
- défaillances préexistantes non liées.

- Oui.

Indiquez ce qui n'a pas été vérifié, pourquoi et ce qui est nécessaire pour le déverrouiller.

Conclusion

Il indique explicitement si le comportement est couvert, partiellement couvert ou bloqué. Ne témoignez pas
succès si aucun contrôle obligatoire ne pouvait être exécuté.
