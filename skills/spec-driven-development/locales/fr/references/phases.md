# Détails de la phase

`SKILL.md`. Ici vit le détail opérationnel de chaque phase du flux:

**Constitution → Spec → Classification → Plan → Tâches → Mise en oeuvre → Validation → Changement**

---

Constitution facultative

S'il n'y a pas de `docs/constitution.md`, le démarrage du flux ne doit pas être automatiquement bloqué. Question si l'utilisateur veut préparer une ébauche:

- Avec une réponse positive, il inspecte le dépôt, présente le projet et attend son approbation avant de créer la Constitution.
- Avec une réponse négative, il enregistre la Constitution comme `omitida` et continue avec la Spec.
- Si elle existe, lisez-la et respectez-la; si elle contredit le dépôt ou le contexte, arrêtez et demandez.

L'absence de la Constitution n'élimine pas les approbations obligatoires du Spec, du plan, des tâches ou des phases ultérieures.

---

Précisions

Avant de créer le plan, vérifiez les spécifications à la recherche:

- Besoins ambitieux.
- Des comportements indéfinis.
- Cas de limites non résolus.
- Contradictions.
- Unités entre les exigences.
- Termes qui peuvent être interprétés de différentes manières.
- Décisions qui ne sont pas documentées.

Les doutes doivent être consignés dans `spec.md`:

```md
## Dudas abiertas

- [NECESITA ACLARACIÓN] <duda>
```

N'inventez pas de réponse pour débloquer l'implémentation. Si une décision affecte le comportement attendu du produit, arrêtez et demandez à l'utilisateur.

Une fois le doute résolu :

1. Mettre à jour les spécifications.
2. Retirez la marque `[NECESITA ACLARACIÓN]`.
3. Revérifier la cohérence des spécifications.
4. S'attend à une approbation explicite avant de créer le plan.

---

## Plan (`plan.md`)

Le plan décrit **COMO** les spécifications approuvées seront mises en oeuvre. Ne pas ajouter de nouvelles exigences pendant la planification. Si vous constatez qu'il manque une exigence ou une décision concernant un produit, retournez à la phase de spécification ou de clarification.

Le plan devrait inclure

Archives et responsabilités

Identifier les fichiers, modules ou composants qui seront créés ou modifiés et décrire votre responsabilité.

Logique et fonctions

Identifier la logique pertinente et séparer, le cas échéant, les fonctions d'infrastructure pure et les effets secondaires.

Les valeurs variables de l'environnement, telles que la date actuelle (`"hoy"`), doivent être reçues en tant que paramètres lorsqu'elles font partie de la logique qui doit être déterministe ou vérifiable.

- Oui.

Décrire dans le pseudocode les algorithmes ou flux pertinents avant de les mettre en œuvre.

Interfaces

Définir les interfaces nécessaires entre les composants, modules ou couches.

Décisions techniques

Pour chaque décision technique pertinente, il documente:

- Décision prise.
- Motif.
- Variante envisagée.
- Motif qu'il a été arrêté.

N'introduisez pas de nouvelle architecture si le projet a déjà une solution équivalente.

### Stratégie d'essai

Définir :

- Quel comportement doit être prouvé.
- Quel genre de test correspond.
- Ce RF couvre chaque test.
- Quelles commandes devraient être utilisées pour exécuter la vérification.

Chaque partie du plan doit indiquer explicitement les exigences fonctionnelles (`RF-x`) couvertes.

C'est vrai.

Le plan définit le document final qui est créé ou mis à jour, son itinéraire, les sources vérifiables et sa portée. Les
les capacités d'affaires utilisent `docs/modules/`; les utilisations transversales, de plate-forme ou de processus
`docs/architecture/platform/`. Le document décrit le comportement actuel, les limites et la direction future
seulement lorsqu'il existe, sans faire double emploi avec les contrats canoniques.

---

## Tâches (`tasks.md`)

Les tâches doivent provenir exclusivement du plan approuvé. N'introduisez pas d'exigences, de décisions de produits ou de nouvelles architectures de `tasks.md`.

Format

Utiliser le format et les règles de `../assets/tasks-template.md`:

```md
- [ ] **T1. <Descripción>.** RF-x, RF-y
    - Hecho cuando: <comprobación verificable>.
```

Règles

- Chaque tâche devrait durer environ **20-30 minutes maximum**.
- Commandez les tâches selon vos unités.
- Chaque tâche indique les exigences fonctionnelles qu'elle couvre.
- Chaque tâche a une condition d'achèvement vérifiable.
- Toutes les spécifications comprennent une tâche documentaire qui identifie l'itinéraire, les sources et les preuves de la lecture structurelle.
- Une tâche représente une unité de travail concrète.
- Éviter les tâches génériques telles que "mise en œuvre du moteur" ou "faire frontend".
- Par défaut, si plus de **10 tâches apparaissent**, propose de diviser les spécifications avant de procéder. Exception: une spécification
qui couvre l'inventaire complet des diagnostics d'un niveau PHPstan unique peut dépasser 10 tâches ; chaque tâche
doit rester concret, traçable, vérifiable et durer jusqu'à 20-30 minutes. Ne s'applique pas aux autres modifications
ni permet de combiner des niveaux dans une spécification.

Avant le début de la mise en œuvre, attendez-vous à l'approbation explicite de `tasks.md`. L'utilisateur ne peut autoriser un lot de tâches que s'il identifie les tâches ou la plage; enregistre cette autorisation et n'exécute pas de tâches en dehors de celle-ci.

---

Stratégie de mise en œuvre et de vérification

Les tests de vérification et les commandes doivent être exécutés en utilisant l'infrastructure supportée par le projet. Privilégier, selon le cas:

1. Commandes définies dans le `Makefile`.
2. Voile à voile.
3. Exécution dans le conteneur correspondant.
4. Autres mécanismes explicitement documentés par le projet.
5. Valable si vous voulez lancer la suite entière ou seulement le module affecté.

Ne remplacez pas le flux soutenu par des exécutions locales arbitraires si le projet définit une manière spécifique d'exécuter leurs commandes.

Si l'infrastructure empêche l'exécution d'une vérification:

- Ne marque pas le test comme un succès.
- Le code ne marche pas.
- Signez le bloc infrastructure séparément.
- Il distingue clairement un bloc d'infrastructure d'une défaillance de produit.

---

Mise en œuvre

Mettre en œuvre **une seule tâche à chaque fois**. N'implémentez pas de travail correspondant à des tâches ultérieures, même s'il semble approprié de le faire dans le même changement, sauf si l'utilisateur a explicitement approuvé un lot qui les inclut.

Un état transitoire ne peut être introduit que si le plan le déclare, le dépôt conserve une vérification valide et une tâche subséquente contient son élimination explicite.

Lorsque la tâche est une capacité de module complète, appliquer `.agents/skills/feature-implementation/SKILL.md` pour le mode technique du module (tenance, CQRS, événements, emplois, temps réel, i18n, tests); `.agents/skills/feature-implementation/SKILL.md` continue de commander sur le QUOI et le processus.

Déroulement par tâche

1. Sélectionnez la tâche en attente suivante de `tasks.md`.
2. Identifier les RF associés.
3. Vérifiez la partie correspondante de `spec.md` et `plan.md`.
4. Ecrivez d'abord les tests correspondants quand il y a un comportement observable à tester.
5. Si la tâche est de types, de documentation ou d'un refacteur mécanique sans comportement observable, enregistrez `RED: N/A`, expliquez pourquoi un test échoué ne correspond pas et sélectionnez une vérification proportionnelle.
6. Exécuter les essais ou la vérification proportionnelle à travers le débit supporté par le projet.
7. Confirmez l'échec attendu (**RED**) lorsque vous postulez; n'inventez jamais un test raté.
8. N ' appliquer que le code nécessaire pour mener à bien la tâche.
9. Recommencer les essais ou le contrôle proportionnel.
10. Confirmez que les tests sont réussis (**GREEN**) lorsque vous postulez ou enregistrez les résultats de la vérification proportionnelle.
11. Exécuter toute vérification additionnelle définie dans le plan.
12. Marquer la tâche comme terminée dans `tasks.md`.
13. Arrêter et attendre l'approbation explicite de l'utilisateur avant de continuer, à moins qu'il n'y ait un lot autorisé.

Restrictions

Pendant la mise en œuvre:

- N'ajoutez pas de comportement qui n'est pas défini dans les spécifications.
- Ne pas modifier les exigences pour adapter les spécifications au code.
- N'introduisez pas de refacteurs non liés, sauf s'ils sont essentiels pour accomplir la tâche.
- Ne pas réorganiser l'architecture de manière transversale sans être envisagé dans le plan.
- Réutiliser les modèles, composants et abstractions existants lorsqu'ils sont compatibles avec les spécifications.
- Si vous découvrez une contradiction entre le code, le plan et la spécification, la spécification a priorité.
- Si le respect des spécifications exige une décision non conforme, arrêter et demander des éclaircissements.

---

♪ Documentation finale

Avant de valider, créer ou mettre à jour la documentation définie dans le plan. Contredit ses prétentions contre
les sources vérifiables, séparer le comportement actuel de la direction future et déclarer les limites pertinentes.
Il ne marque la tâche documentaire qu'après vérification de l'itinéraire, des références et du contenu.

Validation

Lorsque toutes les tâches sont terminées, effectuer une validation complète avant de considérer la spécification implémentée.

## Valider les exigences

Vérifie chaque exigence fonctionnelle (`RF-x`) individuellement contre la mise en œuvre. Pour chaque RF détermine :

```text
RF-x → cubierto | no cubierto | bloqueado
```

Ne pas marquer une RF comme étant couverte seulement parce qu'il y a un code connexe. Il doit y avoir un contrôle vérifiable de votre comportement.

## Valider la limite des cas

Vérifier tous les cas limites définis dans `spec.md`.

## Valider les critères d'achèvement

Vérifiez un par un les critères d'achèvement définis dans la spécification.

## Valider les tests

Exécutez la stratégie d'essai définie dans `plan.md` à travers l'infrastructure soutenue par le projet.

## Valider la documentation finale

Vérifie que le document existe sur l'itinéraire approuvé, décrit la réalité donnée, identifie les limites et
conserver des références vérifiables. Pour les modules d'affaires, l'itinéraire est `docs/modules/`; pour le travail
section transversale, plate-forme ou processus, est `docs/architecture/platform/`.

Valider la cohérence

Contrôle de la cohérence entre:

```text
spec.md
   ↓
plan.md
   ↓
tasks.md
   ↓
implémentation
   ↓
tests
```

Chaque exigence doit être retracée de la spécification à sa mise en œuvre et à sa vérification.

Classification des problèmes

Inscrivez-vous séparément:

- Défauts de produit.
- Défauts d'essai.
- Besoins non couverts.
- Déviations du plan.
- Blocs ou problèmes d'infrastructure.

Un problème d'infrastructure ne doit pas être présenté comme une défaillance fonctionnelle du produit. Un test qui ne pouvait pas être exécuté doit également être présenté comme réussi.

- Oui.

Ne déclarez pas la spécification telle qu'elle a été mise en œuvre :

- Il existe des RF.
- Critères d'achèvement existants.
- Arrêtez la documentation finale ou votre preuve de validation.
- Ils présentent des déviations non résolues.
- Il y a des doutes qui affectent le comportement.
- La validation requise n'a pas pu être achevée.

Lorsque toutes les validations sont satisfaisantes:

1. Mettre à jour le statut de `spec.md` à `implementada`.
2. Veuillez informer l'utilisateur du résultat de la validation.

---

Changements dans les exigences

Si, au cours de la planification, de la mise en oeuvre ou de la validation, une nouvelle exigence apparaît ou modifie une exigence existante, **ne modifiez pas directement le code pour l'adapter**. Arrêtez le courant.

Le changement doit suivre cet ordre :

```text
Cambio solicitado
        ↓
     spec.md
        ↓
  Clarificación
        ↓
     plan.md
        ↓
    tasks.md
        ↓
 implémentation
        ↓
   validación
```

Procédure

1. Déterminer quelles sont les exigences existantes touchées.
2. Mettre à jour `spec.md`.
3. Ajouter, modifier ou supprimer les RF correspondantes.
4. Résoudre les doutes suscités par le changement.
5. Demander l'approbation explicite des spécifications mises à jour.
6. Mettre à jour `plan.md`.
7. Demande l'approbation explicite du plan actualisé.
8. Mettre à jour `tasks.md`.
9. Il demande l ' approbation expresse des tâches actualisées.
La mise en œuvre se poursuit dès la première tâche touchée.

Ne pas adapter rétroactivement la documentation pour justifier le code déjà mis en œuvre.

---

Source de vérité

La chaîne d'autorité du processus est :

```text
Constitución
     ↓
   Spec
     ↓
   Plan
     ↓
  Tareas
     ↓
  Código
```

Les règles de haut niveau ont priorité sur les règles de bas niveau :

La Constitution** définit les règles générales du projet.
- **Spec** définit le comportement attendu.
- **Le plan** définit la manière dont il sera mis en œuvre.
- **Le plan est divisé en unités exécutables.
- Le **Code** met en œuvre les décisions antérieures.

Le code ne devrait jamais devenir la source de vérité d'une exigence. **La spécification envoie sur l'implémentation.**
