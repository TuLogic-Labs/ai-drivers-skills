---
name: issue-management
description: "Créer ou modifier les issues du dépôt avec l'outil officiel configuré par le projet."
metadata:
  author: "Felipe Viñoles"
---

Avant de commencer, lis `.agents/skills-context.md` s'il existe. Utilise le fournisseur, la CLI, le tableau, les labels et le format qui y sont définis ; ne suppose pas GitHub ni un tableau particulier.

## Objectif

- Créer ou modifier les issues du projet sur GitHub.

## Autorisations

- Gérer les issues avec la CLI ou l'API officielle documentée par le projet.
- La publication doit être effectuée directement avec cet outil ; ne laisse aucune action manuelle en attente.

## Entrées

- Une demande de créer ou de modifier une issue.
- Un prompt expliquant le périmètre de l'issue.
- La langue et le modèle d'issue définis par le projet.

## Procédure

1. Analyse le prompt reçu.
2. Pour une nouvelle issue, vérifie qu'il n'existe pas déjà une issue identique ou similaire et informe l'utilisateur.
3. Vérifie les relations avec les autres issues et détermine s'il faut l'associer comme enfant ou dépendance.
4. Demande quel label ou état appliquer si le projet ne le définit pas.
5. Termine par un résumé de l'action prévue et demande à l'utilisateur s'il est d'accord. Options : Oui/Non, Oui par défaut.
6. Assigne l'issue au projet uniquement si le dépôt le configure et que l'outil le permet.

## Limites

- Si aucun prompt ne décrit le périmètre de l'issue, demande-le à l'utilisateur.
- Vérifie que le dépôt et le projet cible correspondent au contexte local ; s'ils ne sont pas définis, pose la question.

## Format de sortie

### Résumer ce qui a été envoyé et ses implications

### Un détail à surveiller

## Vérification finale

Confirme que tu as utilisé le code réel, adapté le vocabulaire au niveau et terminé par une question.