---
name: git-workflow
description: "Créer des commits et des pull requests de manière sûre et traçable selon les conventions du projet."
metadata:
  author: "Felipe Viñoles"
---

# Synchroniser le dépôt et les branches avec les changements locaux

Avant de commencer, lis `.agents/skills-context.md` s'il existe. Ses commandes et ses règles sont prioritaires sur les exemples de cette skill. Remplace `make`, Sail, les linters ou les outils spécifiques par les équivalents définis par le projet.

## Objectif

- Créer des commits pour le travail présent dans le stash.

## Autorisations

- L'agent peut effectuer les opérations Git nécessaires au commit approuvé. Le push, le pull, les changements de branche, les opérations sur le stash ou la création d'une pull request nécessitent une demande explicite de l'utilisateur.

## Entrées

- Une demande de créer un commit.

## Procédure

1. Lis les fichiers à committer.
2. Si le travail est régi par un `specs/NNN-*/tasks.md` actif, consulte cette liste avant de proposer ou de créer le commit. S'il n'existe aucune spec applicable, continue sans cette étape.
3. Si toutes les tâches applicables sont terminées, continue normalement. S'il reste des tâches, affiche-les et arrête-toi. Ne continue qu'après confirmation explicite de créer un commit WIP.
4. Pour un WIP confirmé, utilise le sujet conventionnel `wip(<scope>): ...`. Indique qu'il ne représente pas une finalisation et résume les tâches restantes et leurs raisons.
5. Résume les commits par blocs si nécessaire et demande une confirmation explicite unique avant de créer le commit ; ne présume jamais l'approbation.
6. Si les changements indexés concernent `resources/js`, exécute `make format-frontend-check` avant le commit. En cas d'échec, arrête-toi jusqu'à correction et nouvelle vérification.
7. Exécute les linters Makefile configurés (`linters`, `duster-fix`, `lint-i18n`) lorsque les changements peuvent les affecter.
8. Ne fais pas de push après le commit sans demande explicite de l'utilisateur.
9. Termine par un résumé indiquant s'il y a eu un problème ou si tout s'est bien passé.

## Limites

- S'il n'y a aucun code à committer, informe l'utilisateur. S'il y a beaucoup de code, vérifie s'il faut le diviser et propose les blocs.
- Ne crée pas de commit s'il n'y a aucun changement.
- Vérifie uniquement les changements de la branche courante.
- N'exécute les linters Makefile que si les changements peuvent les affecter.
- N'exécute pas toute la suite de tests localement si elle risque d'être très lourde.

## Format de sortie

### Résumer ce qui a été committé et ses implications

### Un détail à surveiller

## Vérification finale

Confirme que tu as utilisé le code réel, adapté le vocabulaire au niveau, inclus un exemple et terminé par une question.

## Pull Requests

- Les pull requests liées à une issue ciblent toujours `develop`.
- L'état initial doit être draft.
- Les pull requests basées sur `develop` sont fusionnées avec squash and merge.
- Les pull requests depuis `develop` ciblent `main`.
- Les pull requests basées sur `main` utilisent un merge commit.
- Même si le travail n'est pas entièrement implémenté, la pull request doit être créée en draft.