---
name: spec-driven-development
description: "Déclencheur : SDD, spec-driven, specs/, constitution, spec, plan ou tâches dans ce projet. Flux SDD : spécification, clarification, plan, tâches, implémentation et validation."
license: MIT
metadata:
  author: "Felipe Viñoles"
  version: "1.0"
---

# développement axé sur les spécifications — Flux SDD de ce projet

Avant de commencer, lisez `.agents/skills-context.md` si elle existe. Le flux est agnostique à la pile; les commandes, les itinéraires canon et les outils de validation doivent quitter le contexte et le dépôt actuel.

Contrat d'activation

Chargez cette compétence pour `docs/constitution.md`, `specs/` ou tout travail de spécification, de planification, de tâches, d'implémentation ou de validation. Elle régit le flux SDD de ce projet et autorise les outils compatibles avec cette chaîne d'autorité.

## Initialisation facultative de la Constitution

Si `docs/constitution.md` n'existe pas :

1. Expliquez que la Constitution est facultative et demandez explicitement si l'utilisateur souhaite que vous prépariez un brouillon.
2. S'il répond **non**, il enregistre dans la réponse de phase qui reste inconstitutionnelle et passe à Spec. Ne bloquez pas le flux ou ne croyez pas `docs/constitution.md`.
3. Si vous répondez **oui**, lisez `.agents/skills-context.md` s'il existe et inspectez ensuite les sources les plus précieuses du dépôt : README, manifeste, build/test/lint/typecheck configuration, CI et documentation existante.
4. Proposez un brouillon fondé uniquement sur les preuves du dépôt. Il doit couvrir la portée, l'architecture, la qualité, les tests, les commandes officielles, la documentation et les limites vérifiables; n'inventez pas de règles et ne présumez pas de la stack.
5. Présentez le brouillon et les questions ouvertes à l'utilisateur. Ne créez pas `docs/constitution.md` avant d'avoir reçu son approbation explicite.
6. Après approbation, créer `docs/constitution.md` et vérifier que des commandes et des commandes définies existent réellement.

Si `docs/constitution.md` existe déjà, lisez-le avant de proposer ou d'exécuter une phase. Si vous contredisez le dépôt ou le contexte, arrêtez-vous et demandez ; ne l'écrasez pas automatiquement.

Les règles dures

1. La phase ne passe jamais sans approbation explicite. Un lot n'est valide qu'après l'approbation de `tasks.md` et l'identification de vos tâches ou de votre plage.
2. La spécification fait autorité : si quelque chose n'y figure pas, cela n'est pas implémenté.
3. S'il manque une décision de poursuivre, arrêtez et demandez; n'inventez pas de réponses.
4. Avant de modifier un artefact à partir d'une émission, vérifiez la politique de la succursale définie par le
   contexte et dépôt. Ne travaillez pas directement sur une succursale protégée ou non autorisée.
5. Un changement d'exigences entre d'abord les spécifications, puis dans le plan et les tâches, et à la fin dans le code.
6. Chaque spec vit dans `specs/NNN-nombre/` avec `spec.md`, `plan.md` et `tasks.md`.
7. Chaque spécification définit la documentation finale et son itinéraire selon les conventions du projet. Le plan fixe
   la route, les sources vérifiables et la portée; les tâches comprennent une unité documentaire avec des preuves.
8. La spécification décrit QUOI et POURQUOI: sans pile, architecture, noms de fichiers ou classes.
9. Les RF utilisent EARS (`references/ears.md`) et doivent être vérifiables; sans critère objectif, elles ne sont pas approuvées.
10. Chaque tâche doit être traitée, indique sa RF et un « fait quand » vérifiable. Si le jeu est trop
    grand pour l'examiner clairement, pointe diviser spec; ne mélangez pas des zones non liées.
11. Exécuter une tâche à chaque fois. Appliquer TDD (RED → GREEN) au comportement observable; pour les types,
    documentation ou refacteurs mécaniques, enregistrements justifiés `RED: N/A` et vérification proportionnelle.
    Tu n'as jamais inventé un test raté.
12. Un bloc d'infrastructure n'est pas un succès: prenez-le de côté et ne marquez jamais un test comme réussi si
    Ne marquez jamais comme réussi un test qui n'a pas été exécuté.
13. Exécutez des vérifications avec l'infrastructure et les commandes supportées par le projet.
14. L'état vit dans les spécifications : ne le sauvez pas dans les fichiers mémoire ou le stockage externe.
15. Un état de transition exige un plan, un dépôt vérifiable et une tâche ultérieure qui l ' élimine.
16. Lorsqu'une tâche modifie le code frontend, elle inclut le formulaire/linter configuré dans la validation et
    enregistre son résultat; s'il n'y a pas de changement de façade, le contrôle est `N/A`.
17. Si la tâche change de code, elle inclut l'analyse statique configurée dans la validation. Erreurs de type
    ou les contrats conclus doivent être corrigés; ils ne sont pas résolus par des ignorants, des castes arbitraires ou des nouveaux
    les niveaux de référence. S'il n'y a pas d'analyse statique, enregistrez le contrôle comme `N/A`.

## Portes de décision

| Situation                                                                       | Action                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Un doute affecte le comportement produit                                        | S'arrêter, l'enregistrer comme question ouverte et demander une décision. |
| Une exigence est ambiguë, contradictoire ou invérifiable                        | La clarifier avant d'approuver la spec.                                   |
| Une exigence change pendant la planification, l'implémentation ou la validation | Revenir à Spec → Clarification → Plan → Tâches → implémentation.          |
| Le périmètre est trop grand ou diffus                                           | Proposer de le diviser ou de le réduire avant de continuer.               |
| L'utilisateur approuve un lot                                                   | Enregistrer et exécuter uniquement la plage autorisée.                    |
| Une tâche n'a aucun comportement observable                                     | Justifier `RED: N/A` et utiliser une vérification proportionnée.          |
| L'infrastructure bloque un contrôle                                             | Le signaler séparément ; ne pas marquer l'exigence comme couverte.        |
| Le code, le plan et la spec se contredisent                                     | La spec est prioritaire.                                                  |

Étapes d'exécution

1. **Constitution** — Si `docs/constitution.md` est manquant, offrez `Constitution Bootstrap`; avec un rejet explicite, continuez Spec sans constitution. Avec l'acceptation, préparer le projet et attendre son approbation avant de le créer.
2. **Spec** — Projet `spec.md` avec `assets/spec-template.md`; RF dans EARS.
3. **Clarification** — Examiner les ambiguïtés, les cas de limites et les contradictions; enregistrer les doutes et attendre l'approbation (`references/phases.md`).
4. **Plan** — `plan.md`: fichiers, logique, algorithmes, interfaces, décisions techniques et stratégie de test; chaque section indique son RF-x. Pas de nouvelles exigences : si l'une d'elles manque, retournez à Spec.
5. **Tâches** — `tasks.md` avec `assets/tasks-template.md`, dérivé uniquement du plan approuvé. Attendez l'approbation.
6. **Mise en œuvre** — Par tâche: RF → RED ou `RED: N/A` → Changement minimal → Vérification GREEN ou proportionnelle → marque sur `tasks.md`. S'attendre à une approbation, sauf pour les lots autorisés. Pour les capacités du module, appliquer `feature-implementation` si installé.
7. ** Document final** — Créer ou mettre à jour le document défini: itinéraire, sources, comportement actuel,
   les limites et l'orientation future lors de l'application. Marquez votre tâche seulement avec des preuves proportionnelles.
8. **Validation** — RF, cas limites, critères d'achèvement, documentation finale, essais et traçabilité
   spec → plan → tâches → code → documentation. Exécuter le contexte et les contrôles définis par le contexte
   dépôt; enregistre chaque contrôle séparément des preuves, le cas échéant.
9. **Modification des exigences** — Spec → clarification → plan → tâches → implémentation. Ne jamais adapter le code d'abord.

Contrat de production

- ** Clôture de l'étape :** état des spécifications (`brouillon | approuvée | implémentée`), état de la constitution (`existante | approuvée | omise`), doutes ouverts en suspens et question d'approbation.
- **Parcours de tâche :** RF couvert, RED/GREEN ou `RED: N/A`, commandes et résultats, état transitoire en attente et marqueur mis à jour.
- ** Valeur finale :** Tableau `RF-x → couvert | non couvert | bloqué`, documentation finale avec itinéraire et
  preuve, critères d'achèvement et classification des problèmes (`references/phases.md`). Juste alors,
  Statut `implémentée` et résumer l'utilisateur.

Références

- `references/ears.md` — Modèles EARS et règles RF.
- `references/phases.md` — précisions, plan, tâches, mise en œuvre, validation, modifications et exécution.
- `assets/spec-template.md` — modèle spéc.
- `assets/tasks-template.md` — format de tâche.
