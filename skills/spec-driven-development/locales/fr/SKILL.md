---
name: spec-driven-development
description: "Flux SDD pour les spécifications, la clarification, les plans, les tâches, l'implémentation et la validation."
license: MIT
metadata:
  author: "Felipe Viñoles"
  version: "1.0"
---

# développement axé sur les spécifications — Flujo SDD de ce projet

Avant de commencer, lisez `.agents/skills-context.md` s'il existe. Le flux est agnostique à la pile; les commandes, les itinéraires canon et les outils de validation doivent quitter le contexte et le dépôt actuel.

Contrat d'activation

Chargez cette compétence pour `docs/constitution.md`, `docs/constitution.md` ou des travaux de spécifications, plans, tâches, mise en œuvre ou validation. Il régit le flux de DTS de ce projet; il permet des outils compatibles avec cette chaîne d'autorité.

# # Constitution Bootstrap

Si `docs/constitution.md` n'existe pas:

1. Il explique que la Constitution est facultative et demande explicitement si l'utilisateur veut que vous prépariez un projet.
2. S'il répond **non**, il enregistre dans la réponse de phase qui reste inconstitutionnelle et passe à Spec. Ne bloquez pas l'écoulement ou croyez `docs/constitution.md`.
3. Si vous répondez **oui**, lisez `.agents/skills-context.md` si vous existez et consultez ensuite les sources les plus précieuses du dépôt: README, manifestes, build/test/lint/typecheck configuration, CI et documentation existante.
4. Il a proposé un projet fondé uniquement sur la preuve du dépôt. Il comprend des principes vérifiables sur la portée, l'architecture, la qualité, les tests, les commandes officielles, la documentation et les limites; ne pas inventer de règles ou assumer une pile.
5. Il montre le projet et les doutes ouverts à l'utilisateur. Vous ne croyez pas `docs/constitution.md` tant que vous n'avez pas reçu l'approbation explicite du projet.
6. Après approbation, créer `docs/constitution.md` et vérifier qu'il existe effectivement des commandes et des commandes définies.

Si `docs/constitution.md` existe déjà, lisez-le avant de proposer ou d'exécuter toute phase. Si vous contredisez le dépôt ou le contexte, arrêtez-vous et demandez ; ne l'écrasez pas automatiquement.

Les règles dures

1. La phase ne passe jamais sans approbation explicite. Un lot n'est valide qu'après `tasks.md` et identifiez vos tâches ou votre plage.
2. La spécification envoie : si quelque chose n'est pas dans la spécification, elle n'est pas implémentée.
3. S'il manque une décision de poursuivre, arrêtez et demandez; n'inventez pas de réponses.
4. Avant de modifier un artefact à partir d'un problème, vérifier que le travail est dans une branche dédiée
créé à partir de `develop`; jamais implémenter un problème directement sur `develop`. Utiliser un nom de trace
Comme `<tipo>/<numero>-<slug>` (par exemple `refactor/218-money-minor-units`).
5. Un changement d'exigences entre d'abord les spécifications, puis dans le plan et les tâches, et à la fin dans le code.
6. Chaque spec vit dans `specs/NNN-nombre/` avec `spec.md`, `plan.md` et `tasks.md`.
7. Chaque spécification définit la documentation finale en version `docs/`: modules d'entreprise en `docs/modules/`;
travail de section transversale, plate-forme ou processus en `docs/architecture/platform/`. Le plan routier,
les sources et la portée vérifiables; les tâches comprennent une unité documentaire avec des preuves.
8. La spécification décrit QUOI et POURQUOI: sans pile, architecture, noms de fichiers ou classes.
9. Les RF utilisent EARS (`references/ears.md`) et doivent être vérifiables; sans critère objectif, elles ne sont pas approuvées.
10. Chaque tâche dure 20 à 30 minutes au maximum, indique sa RF et un « fait quand » vérifiable. Par défaut, un
spec ne dépasse pas 10 tâches. Exception: une spécification qui couvre l'inventaire complet des diagnostics uniques
le niveau d'analyse statique peut dépasser 10 tâches s'il maintient des tâches concrètes, traçables et vérifiables de 20 à 30 minutes;
ne s'applique pas à d'autres changements ou permet de combiner des niveaux.
11. Exécuter une tâche à chaque fois. Appliquer TDD (RED → GREEN) au comportement observable; pour les types,
la documentation ou les refacteurs mécaniques, les enregistrements justifiés `RED: N/A` et la vérification proportionnelle.
Tu n'as jamais inventé un test raté.
12. Un bloc d'infrastructure n'est pas un succès: prenez-le de côté et ne marquez jamais un test comme réussi si
Il ne s'est pas enfui.
13. Exécutez des vérifications avec l'infrastructure et les commandes supportées par le projet.
14. L'état vit dans les spécifications : ne le sauvez pas dans les fichiers mémoire ou le stockage externe.
15. Un état de transition exige un plan, un dépôt vérifiable et une tâche ultérieure qui l ' élimine.
16. Lorsqu'une tâche modifie le code frontend, elle inclut le formulaire/linter configuré dans la validation et
enregistre son résultat; s'il n'y a pas de changement de façade, le contrôle est `N/A`.
17. Si la tâche change de code, elle inclut l'analyse statique configurée dans la validation. Erreurs de type
ou les contrats conclus doivent être corrigés; ils ne sont pas résolus par des ignorants, des castes arbitraires ou des nouveaux
les niveaux de référence. S'il n'y a pas d'analyse statique, enregistrez le contrôle comme `N/A`.

Portails de décision

日本語 Русский
|---|---|
ALES Doubt qui affecte le comportement du produit 日本語 Stop, inscrivez-vous dans «Douanes ouverts», demandez
Δ RF ambiguë, contradictoire ou non vérifiable
Δ Besoins nouveaux ou changeants pendant le plan, la mise en œuvre ou la validation IOS Retour à la spécification → Clarification → Plan → Tâches → implémentation
UD Plus de 10 tâches Par défaut, proposez de diviser les spécifications. Pour l'inventaire complet d'un seul niveau PHPStan, autoriser plus de 10 tâches selon l'exception, en maintenant la durée, la traçabilité et la vérifiabilité.
日本語 L'utilisateur approuve un lot Δ Enregistrer et exécuter uniquement la gamme autorisée
日本語 Tâche insupportable Δ`RED: N/A` justifiée + vérification proportionnelle
English Español العربية Русский
日本語 Défaut d'infrastructure ou blocage Rapport séparément; n'approuvez pas ou ne marquez pas RF tel qu'il est couvert.
Δ Contradiction entre le code, le plan et la spécification Δ Prévalence la spécification Δ

Étapes d'exécution

1. **Constitution** — Si `docs/constitution.md` manque, offrez `Constitution Bootstrap`; avec un rejet explicite, continuez Spec sans constitution. Avec l'acceptation, préparer le projet et attendre son approbation avant de le créer.
2. **Spec** — Projet de `spec.md` avec `assets/spec-template.md`; RF dans EARS.
3. **Clarification** — Revoir les ambiguïtés, les cas de limites et les contradictions; enregistrer les doutes et attendre l'approbation (`references/phases.md`).
4. **Plan** — `plan.md`: fichiers, logique, algorithmes, interfaces, décisions techniques et stratégie de test; chaque section indique son RF-x. Pas de nouvelles exigences : si l'une d'elles manque, retournez à Spec.
5. **Treas** — `tasks.md` avec `assets/tasks-template.md`, dérivé uniquement du plan approuvé. Attendez-vous à l'approbation.
6. **Mise en œuvre** — Par tâche: RF → RED ou `RED: N/A` → Code minimum → Vérification GREEN ou proportionnelle → marque dans `tasks.md`. S'attendre à une approbation, sauf pour les lots autorisés. Pour les capacités du module, appliquer `RED: N/A`.
7. ** Document final** — Créer ou mettre à jour le document défini: itinéraire, sources, comportement actuel,
les limites et l'orientation future lors de l'application. Marquez votre tâche seulement avec des preuves proportionnelles.
8. **Validation** — RF, cas limites, critères d'achèvement, documentation finale, essais et traçabilité
spec → plan → tâches → code → docs (`references/phases.md`). Si vous avez changé `resources/js`, lancez et enregistrez
`make format-frontend-check` en tant que contrôle séparé de ESLint/i18n et essais. Si vous avez changé PHP, lancez et
Enregistrer `make phpstan` dans le niveau 8 comme contrôle d'essai séparé.
9. **Modification des exigences** — Spec → clarification → plan → tâches → implémentation. Ne jamais adapter le code d'abord.

Contrat de production

- ** Clôture de l'étape :** état des spécifications (`borrador | aprobada | implementada`), état de la constitution (`existente | aprobada | omitida`), dans l'attente de doutes ouverts et de la question de l'approbation.
- **Crowse of task:** Couvert RF, RED/GREEN ou `RED: N/A`, commandes et résultats, en attente de l'état transitoire et marqueur mis à jour.
- ** Validation finale:** `RF-x → cubierto | no cubierto | bloqueado`, documentation finale avec itinéraire et
les preuves, les critères d'achèvement et la classification des problèmes (`references/phases.md`). Juste alors,
statut `implementada` et résumer l'utilisateur.

Références

- `references/ears.md` — Modèles EARS et règles RF.
- `references/phases.md` — précisions, plan, tâches, mise en œuvre, validation, modifications et exécution.
- `assets/spec-template.md` — modèle de spécifications.
- `assets/tasks-template.md` — format de la tâche.
