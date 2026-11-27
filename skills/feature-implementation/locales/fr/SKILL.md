---
name: feature-implementation
description: "Implémenter ou refactoriser les capacités complètes d'un module en suivant les contrats et la stack existants du projet."
metadata:
  author: "Felipe Viñoles"
---

Contrat d'activation

Lee `.agents/skills-context.md` avant la mise en œuvre. Les références à PHP, Laravel, Inertia, TanStack, `.agents/skills-context.md` ou à la location sont des exemples de capacités possibles : elles ne sont obligatoires que si le contexte et le dépôt les utilisent. Adapter les commandes, itinéraires, analyses et conventions au projet réel.

Utilisez cette compétence pour implémenter une pleine capacité, un nouveau module ou un refactoring important dans un module ou un domaine existant.

Ne l'utilisez pas pour des modifications isolées, de petites corrections, des paramètres visuels, des modifications triviales ou des explications de code.

Lorsque l'œuvre est régie par une spécification active en `specs/NNN-*/`, elle combine cette compétence avec `spec-driven-development`: `specs/NNN-*/` définit le processus (phases, approbations, une tâche à la fois) et QUÉ; cette compétence définit le COMMENT technique du module. Lisez `spec-driven-development` avant de commencer.

CQRS, événements, emplois et temps réel sont des outils disponibles dans la compétence, et non des exigences obligatoires pour chaque mise en oeuvre. Ne les utilisez que lorsque le domaine, l'émission ou les contrats existants le justifient.

Règles obligatoires

- S'il y a une spécification active qui couvre cette capacité, les commandes spec : n'implémente que ce qui y est défini, suit sa `tasks.md` (une tâche à la fois, RED/GREEN) et n'ajoutent pas de comportement en dehors des spécifications. Les décisions de produits non documentés ne sont pas inventées.

- Vérifier le code de module, les contrats et les modèles existants avant de les éditer. Faire clairement la distinction entre la fondation actuelle, le comportement existant et la direction planifiée.

- Si vous implémentez ou modifiez des fichiers sous `resources/js`, respectez la configuration du format canon
dépôt, ne pas introduire de remplacements ou de conventions parallèles et exécuter `make format-frontend-check` avant
à livrer. Face à un bug, corrigez seulement les fichiers autorisés et vérifiez à nouveau. Consultation
`docs/architecture/platform/frontend-formatting.md`; pour les modifications sans façade, rapportez `N/A`.

- Pour tout changement de code, exécutez l'analyse statique configurée par le projet avant la livraison.
Corrige les erreurs introduites dans le code et ses contrats; non cachées par les ignorants, les castes arbitraires ou
nouvelles lignes de base. Si le projet n'a pas d'analyse statique, enregistrez ce contrôle comme `N/A`.

- Réutiliser les modèles, les enums, les demandes, les politiques, l'audit, les événements, les auditeurs, les emplois, les ressources, les composants, les hameçons et les tests existants. N'inventez pas d'architecture parallèle ou ne faites pas de réorganisations transversales inutiles.

- Ne pas corriger les problèmes architecturaux adjacents à moins qu'ils bloquent directement l'implémentation. Documents de dettes, d'incohérences ou d'améliorations hors de portée.

- Pour une capacité de module régie par les spécifications, compléter la documentation finale définie dans votre tâche avant
validation. Vous devez résider à `docs/modules/`, contraster avec des sources vérifiables et retourner votre itinéraire
et des preuves. Si la tâche ne définit pas la documentation, stop: Planner doit mettre à jour le plan et les tâches.

- Tenir `tenant_id` dans toute entité détenue par le locataire et appliquer la portée du locataire dans chaque requête. L'arrière-guichet ne peut croiser les locataires qu'à partir de ses surfaces existantes et de ses mécanismes d'autorisation.

- Définit et protège les invariants de domaine avant de mettre en œuvre la persistance, les paramètres ou les UI. Les critiques invariantes ne doivent pas dépendre exclusivement de la façade.

- Indique les opérations sensibles à la concurrence. Lorsque deux processus peuvent modifier le même état ou la même ressource, ils utilisent les garanties existantes du projet — contraintes, verrous, mises à jour atomiques, transactions ou validations d'état — au lieu de l'exécution séquentielle.

- Designs idempotence pour les opérations qui peuvent être répétées par réessayer, double soumission, webhook, travail, événement ou concours. Ne pas compter uniquement sur l'UI pour empêcher les duplicatas.

- Déchargez les événements de domaine uniquement pour les événements importants qui ont déjà eu lieu. Les effets externes et les auditeurs qui dépendent de données persistantes doivent être exécutés après confirmation de la transaction (`afterCommit`). N'affichez jamais un état qui peut toujours faire un retour en arrière.

- Ne confondez pas événements de domaine avec événements de transport ou UI. Un événement de domaine peut causer la diffusion par l'intermédiaire d'un auditeur, mais le domaine ne doit pas dépendre de Echo, des canaux ou des besoins spécifiques de la façade.

- les auditeurs ne devraient pas lier les modules en utilisant des contrôleurs, des composants d'interface utilisateur ou des détails internes du module consommateur. Ils ne devraient pas non plus réécrire ou muter l'histoire étrangère sans contrat explicite.

- Utiliser des travaux asynchrones pour des travaux lents, externes, par lots ou réintentables. Gardez-les idémpotent et évitez de réduire les opérations simples sans raison opérationnelle.

- Commandes séparées qui mutent l'état des requêtes qui ne lisent que. Appliquer le CQRS de façon pragmatique dans les modèles existants; ne pas entrer les bus de commande, les bus de requête ou toute autre nouvelle infrastructure par défaut.

- Le temps réel n'est pas une exigence par défaut. Il suffit de l'installer lorsque le problème, l'expérience utilisateur ou le contrat de module nécessite une synchronisation entre les sessions ou les clients.

- Lorsque l'UI nécessite une synchronisation en temps réel, il implémente le contrat complet: événement de domaine le cas échéant, auditeur/diffusion, charge utile sûre, canal autorisé, hook Echo, mise à jour de l'état de l'interface utilisateur, nettoyage et tests.

- Utiliser le mécanisme de radiodiffusion établi par le projet. Il n'utilise `ShouldBroadcastNow` que lorsque le contrat exige une propagation immédiate et que son coût est acceptable; sinon, il utilise la radiodiffusion collée.

- Toute nouvelle copie visible doit suivre le système d'internationalisation configuré par le projet. Ne partez pas.
Textes codés en dur lorsque le projet a i18n.

- Pour les mutations frontales qui n'exigent pas de navigation par inertie, utilisez TanStack Query `useMutation`. `mutationFn` doit réutiliser `jsonMutation` ou un autre client HTTP partagé; ne pas appeler `mutationFn` directement à partir de pages ou de composants. TanStack gère l'état, les erreurs et l'invalidation, tandis que le client HTTP gère le transport. Pour les mutations qui naviguent ou dépendent des redirections Inertia, utilisez `router.post`, `router.put` ou la méthode inertia correspondante.

Critères de décision

日本語 Русский
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
Δ Travaux régis par une spécification active Δ Charga `.agents/skills/spec-driven-development/SKILL.md`, suit sa phase actuelle et ses approbations; cette compétence apporte seulement le HOW. 日本語
日本語 Nouveaux agrégats exposés Δ Conserva `id`, ajoute `ulid` selon le contrat architectural existant et expose l'ULID dans les marchés publics. 日本語
Δ Nouvelle règle de domaine Δ Définit d'abord l'invariant et détermine où il doit être protégé avant de concevoir l'UI ou la persistance. 日本語
Δ Variation à l'intérieur d'un LCU global Utiliser une transaction cotée et une vérification au moyen du mécanisme existant. 日本語
Δ Fonctionnement potentiellement simultané Δ contraintes Evalúa, serrures, mises à jour atomiques et transition d'état valide. 日本語
Δ Opération potentiellement répétable Δ Conceptions idempotence en cas d'utilisation et, le cas échéant, également dans les emplois ou les consommateurs. 日本語
Un autre module doit réagir IOS Publier un événement de domaine après le commit ; n'appelez pas votre contrôleur, UI ou implémentation interne directement. 日本語
La réaction dépend des données persistantes Δ Exécuter l'effet `afterCommit`. 日本語
Δ Lent, externe, batch ou rétentable, un travail idempotent et publier le résultat seulement après l'avoir correctement rempli. 日本語
日本語 юх юх юш шш Français Español العربية шعربي Рعربي Русский Русский Русский Écriture Opération Δ Modélisez un cas de commande/d'utilisation; conserve des requêtes de lecture séparées et aucun effet secondaire. 日本語
Δ Il suffit de modifier la présentation ou de lire Δ N'ajoutez pas d'événements, d'auditeurs ou de tâches sans besoin. 日本語
La synchronisation des besoins en UI Δ Utilisez le contrat en temps réel existant, le canal privé autorisé et le crochet `*Realtime.ts`. 日本語
Δ Diffusion immédiatement requise Δ Utilisez `ShouldBroadcastNow` uniquement lorsque cela est justifié; ne le convertissez pas en défaut. 日本語
Δ Affichage frontal sans navigation Inertia Utilisez `useMutation` par TanStack Query et un client HTTP partagé; pas `useMutation` directement dans le composant. 日本語
Δ Affichage frontal avec redirection ou navigation Δ Utilisez le routeur Inertia et conservez votre statut, défilez et `only` le cas échéant. 日本語
Il n'existe pas de règles ou de contrats. 日本語
English Español العربية Русский La découverte n'est pas refacturée à moins qu'elle bloque l'implémentation. 日本語

Étapes d'exécution

- Lire et suivre [Les étapes] (Zreferences/requirements.mdZ) pour mettre en œuvre

Contrat de sortie

Après avoir complété un résumé structuré avec:

# # Implémenté

- comportement mis en œuvre;
Invariants protégés;
- les principaux fichiers modifiés.

Architecture

- commandes / cas d'utilisation;
- les questions;
- les limites des transactions;
- Protections de proximité;
la stratégie d'idempotency;
- les événements;
- auditeurs;
- les emplois;
- une audition.

En temps réel

Lors de la demande:

- événement de domaine;
- manifestation de radiodiffusion;
- les canaux;
- charge utile;
- crochet frontal.

Si ce n'est pas nécessaire, indiquez-le explicitement.

# # Moteur et frontal

Résumez les surfaces mises en œuvre et comment elles se connectent.

Multitenance (Tenance) et autorisation

Il explique les protections pertinentes ajoutées ou réutilisées.

### Internationalisation (i18n)

Indique les traductions ajoutées dans:

- `es`;
- `en`;
- `fr`.

- Oui.

Comprend un itinéraire mis à jour, des sources contrastées et des preuves décrivant le comportement livré et
vos limites.

Essais

Comprend:

- preuves ajoutées/modifiées;
- commandes exécutées;
- résultat;
- défaillances externes ou préexistantes, le cas échéant.

Il inclut l'analyse statique du projet comme un contrôle distinct lorsqu'il y a des changements de code et enregistre son résultat.

Décisions

Documents les décisions architecturales pertinentes prises pendant la mise en oeuvre.

Sans objet

Il documente explicitement tout problème découvert hors de portée.

Référence

- `.agents/skills/spec-driven-development/SKILL.md` — repo SDD flow; obligatoire lorsque l'oeuvre est régie par une spécification active dans `specs/NNN-*/`.
- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/02-domain-glossary.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
