---
name: quality-verification
description: "Sélectionner et exécuter des vérifications ciblées avec les commandes prises en charge par le projet et distinguer les régressions des problèmes d'infrastructure."
metadata:
  author: "Felipe Viñoles"
---

Contrat d'activation

Lire `.agents/skills-context.md` avant d'exécuter les commandes. Il remplace Laravel Sail, Make, Pest, PHPStan et Playwright par les outils équivalents du projet ; jamais exécuter des commandes inventées ou changer l'environnement pour forcer un résultat.

Utilisez cette compétence pour vérifier l'implémentation, le bugfix, le refactoring, le module, le flux fonctionnel ou le changement de comportement par des tests automatisés et des outils de qualité.

Utilisez-le surtout si nécessaire:

- sélectionner les essais de caractéristiques pertinents;
- sélectionner les tests pertinents du navigateur/E2E;
- vérifier un débit complet;
- exécuter des tests en utilisant Laravel Sail ou les commandes supportées du Makefile;
- diagnosticr les tests échoués;
- distinguer les régressions de produits des problèmes d'infrastructure;
- produire des preuves de vérification avant de régler une question.

Ne l'utilisez pas pour implémenter toutes les fonctionnalités ou pour effectuer des refactorations sans vérification.

L'exécution de la suite entière n'est pas le comportement par défaut. Il commence par les tests les plus proches du changement et s'étend progressivement lorsqu'il y a une raison.

Règles obligatoires

- Inspectez d'abord les modifications et les tests existants avant d'exécuter les commandes.

- Déterminer quel comportement doit être vérifié à partir d'un problème, diff, fichiers modifiés, contrats de module et tests connexes.

- Privilégier les tests ciblés sur les suites complètes. Exécuter d'abord l'ensemble minimal capable de détecter les régressions directement liées au changement.

- Utilisez le flux supporté par le projet : Laravel Sail ou les commandes équivalentes Makefile. Ne remplacez pas ces itinéraires par des commandes PHP exécutées directement dans l'hôte sauf si le projet documente explicitement cette alternative.

- Ne modifiez pas arbitrairement les versions de PHP, Noeud, navigateurs, pilotes, images Docker, services ou paramètres d'environnement pour passer un test.

- Ne modifiez pas le code de produit seulement pour satisfaire un test dont l'attente contredit le comportement ou le contrat actuel. Déterminer d'abord si le produit, l'essai ou l'environnement échoue.

- N'enlevez pas, ignorez, marques comme sauté ou des affirmations de débilites pour obtenir une suite verte.

- Ne remplacez pas les tests Feature par des tests Unit lorsque le comportement dépend de HTTP, autorisation, location, base de données, événements, emplois, radiodiffusion ou autres intégrations.

- Ne remplacez pas les tests Browser/E2E par des tests Feature lorsque le comportement à vérifier dépend vraiment de l'interaction du navigateur, JavaScript, navigation, formulaires, intégration en temps réel ou frontend/backend.

- Toujours distinguer entre:
- `PRODUCT FAILURE`
- `TEST FAILURE`
- `INFRASTRUCTURE BLOCKED`

- Une commande qui ne peut pas être exécutée par Docker, Sail, base de données, Redis, pilote de navigateur, ports, permissions, réseau, dépendances ou services externes ne montre pas que le produit est cassé.

- Une défaillance de l'infrastructure n'est pas non plus l'équivalent d'un essai en retard. Vérifiez-le comme bloqué et ne déclarez pas le comportement comme vérifié.

- Ne pas corriger les problèmes d'infrastructure de manière destructrice ou modifier l'environnement du développeur sans nécessité.

- Conserve des preuves des commandes exécutées et de leurs résultats pertinents.

- Si le diff inclut le code frontend, exécutez le format/linter configuré comme contrôle de qualité séparé
des tests et enregistre leurs résultats. Si vous n'incluez pas la façade, marquez la commande comme `N/A`.

- Si le diff inclut le code, exécutez l'analyse statique configurée comme un contrôle de qualité séparé de la
testez et enregistrez vos résultats. Si elle échoue pour des erreurs introduites dans le diff, alors cliquez dessus comme une défaillance du diff
produit et de les corriger; ne pas utiliser les ignores, les castes arbitraires ou les lignes de base pour les réduire au silence. Si ça n'existe pas,
marque `N/A`.

Critères de décision

日本語 Русский
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
Δ Changement situé avec la fonctionnalité Tests existants 日本語 Exécutez d'abord ces tests spécifiques. 日本語
日本語 Aucun test exact Δ Trouvez le test le plus proche par module, paramètre, commande, politique, événement ou comportement. 日本語
Δ Cambio affecte HTTP, autorisation, location ou persistance Δ Prioriza Feature tests. 日本語
Δ Cambio affecte la navigation ou le comportement réel des tests frontend Δ Evalúa Browser/E2E. 日本語
Le changement n'affecte que la logique isolée Δ Exécuter les essais de l'unité s'ils existent. 日本語
Le changement affecte les événements/leads/emplois. 日本語
Δ Cambio affecte en temps réel Δ Vérifie le moteur de contrat et, lorsqu'il y a une couverture, le comportement frontend/browser. 日本語
Δ Cambio traverse plusieurs Δ Exécutez les premiers essais ciblés et développez progressivement la suite module. 日本語
Δ Le test échoue pour l'affirmation 5.000 Produit de recherche, contrat et attente avant de le classer. 日本語
Δ Le test échoue avant d'exécuter le comportement IVA. 日本語
Δ Sail/Docker n'est pas disponible. 日本語
Le service requis n'est pas disponible. 日本語
Δ Essais ciblés réussi Δ Vérification élargie seulement lorsque le risque de changement le justifie. 日本語
Related Suite pass Δ Exécutez les outils de qualité applicables avant l'achèvement. 日本語
Δ Le changement modifie `resources/js` 简 Executa `make format-frontend-check` en plus des essais sélectionnés. 日本語
Le changement modifie le code PHP Δ Executa `make phpstan` dans le niveau 8 en plus des tests sélectionnés. 日本語
Δ Défaillance non liée préexistante. Sélectionnez séparément; ne agrandissez pas la portée à moins de bloquer la vérification. 日本語

Étapes d'exécution

Inspecter

Avant de procéder à des essais, identifier:

- problème ou comportement attendu;
- fichiers modifiés;
- module affecté;
- les paramètres affectés;
- commandes/cas d'utilisation;
- les questions;
les politiques;
- les limites des locataires;
- événements/vues;
- les emplois;
- la radiodiffusion;
- composants frontaux;
- crochets;
les preuves existantes;
- configuration d ' essai;
- Flux de voile documenté par le projet.

Lorsqu'un diff est disponible, utilisez-le comme source principale pour sélectionner la surface de vérification.

Ne présumez pas que le module entier doit être exécuté si le changement n'affecte qu'une partie.

2. Définir la portée de la vérification

Établir une portée minimale de vérification.

Classer les tests candidats en :

Direct

Tests qui couvrent directement le comportement modifié.

- Oui.

Tests du même agrégat, endpoint, commande, politique, auditeur, travail, page ou flux.

La reconnaissance

Preuve de comportements voisins qui pourraient être rompus indirectement.

Navigateur/E2E (navigateur/E2E)

Tests nécessaires pour valider un comportement qui ne peut pas être correctement démontré seulement à partir du moteur.

Il commence toujours par `Direct`.

Elle s'est étendue à `Related` et `Regression` en fonction des risques et des résultats.

3. Sommaire de la vérification

Avant de courir, présenter un rapport concis :

Surface modifiée

- module:
- comportement:
- moteur :
- frontal :
- infrastructures concernées:

Essais sélectionnés

- directement :
- liés:
- navigateur/e2e:
- outils de qualité:

Secteurs de risque

Indique en particulier si le changement touche :

- location;
autorisation;
les opérations;
- la présence;
- les événements;
- les emplois;
- en temps réel;
- la persistance;
- le contrat de frontend/backend.

##4. Exécutez la voile ou Makefile

Utilisez Laravel Sail ou le but équivalent de Makefile. Lorsqu'il y a une cible Makefile pour le test requis, prescritz-la pour préserver le flux du projet.

Préfère des commandes équivalentes à :

`./vendor/bin/sail artisan test <target>`

Pour les essais filtrés:

`./vendor/bin/sail artisan test --filter=<test>`

o :

`make test-filter filter=<test>`

Objectifs disponibles de Makefile:

- `make test-backend`;
- `make test-feature`;
- `make test-unit`;
- `make test-frontend`;
- `make test-browser`.

Pour Pest, utilisez les mécanismes de filtrage et les chemins supportés par la configuration existante du projet.

Pour Browser/E2E, utilisez la commande et le service définis par le projet.

Ne pas inventer une deuxième façon d'exécuter la suite si le dépôt en définit déjà une.

Lorsqu'il y a un script officiel dans `composer.json`, `package.json`, Makefile ou documentation de projet qui encapsule le flux correct, le réutiliser.

5. Classer les défauts

Chaque échec doit être classé avant d'essayer de le corriger.

### Défaut de produit (FOI DE PRODUIT)

Utilisez ce classement lorsque:

- l'application effectue le comportement;
- l'environnement nécessaire est opérationnel;
- la preuve montre que le résultat réel contredit le contrat prévu.

Exemples:

- statut HTTP incorrect;
- une autorisation incorrecte;
- l ' isolement des locataires;
- la transition de l'état invalide autorisé;
Le dossier attendu n ' a pas persisté;
- l'événement attendu non publié;
- une réponse ou une ressource incorrecte;
- L'UI produit un comportement fonctionnel incorrect.

### Défaut d'essai (FOI DE TEST)

Utilisez cette classification lorsqu'il existe des preuves que le test est dépassé, mal construit ou contredit le contrat actuel.

Exemples:

- anciennes attentes après un changement contractuel intentionnel;
- usine invalide;
- montage incorrect;
- test qui dépend de détails internes qui ne font plus partie du contrat;
- Sélecteur de navigateur obsolète pendant que le comportement fonctionnel reste correct.

Ne qualifiez pas automatiquement une assertion défaillante comme `TEST FAILURE`. Premièrement, comparez les attentes avec le contrat actuel.

#### Infrastructure bloquée (INFRASTRUCTURE BLACKED)

Utilisez cette classification lorsque le test ne peut pas prouver le comportement parce qu'une unité opérationnelle échoue.

Exemples:

- démon Docker non disponible;
- La voile ne peut pas démarrer;
- le conteneur requis est tombé;
- MySQL/PostgreSQL n'est pas disponible;
- Il n ' est pas disponible;
- pilote de navigateur non disponible;
- port occupé;
- unité externe inaccessible;
- erreur de permis;
- la dépendance ou l'image requise ne peut pas être téléchargée;
- L'environnement navigateur/E2E ne peut pas être initialisé.

Décrivez exactement l'infrastructure qui a bloqué l'exécution.

Ne pas déclarer ces essais comme étant `failed` fonctionnellement ou `passed`.

6. Diagnostique avant de corriger

Lorsqu'un essai échoue:

1. identifier la première cause utile;
2. détermine si le code en cours d'essai a été exécuté;
3. vérifie si l'environnement requis est disponible;
4. compare le résultat au contrat actuel;
5. classe le jugement;
6. seulement alors décide si modifier produit, test ou rien.

Évitez d'enchaîner des changements spéculatifs en essayant de devenir vert.

Si une première défaillance provoque plusieurs erreurs latérales, identifiez et signalez la cause racine au lieu de traiter chaque erreur comme une régression indépendante.

7. Vérification du navigateur

Exécutez Browser/E2E uniquement lorsque vous fournissez une couverture que les tests de fonctionnalité ne peuvent pas fournir correctement.

Utilisez-le spécialement pour vérifier:

- la navigation;
- les formulaires;
- comportement JavaScript;
- les manières;
- interaction entre les composants;
- validations de façade;
- mise à jour effective;
- comportement après les événements diffusés;
- intégration frontend/backend du point de vue de l'utilisateur.

Si Browser/E2E est bloqué par l'infrastructure mais que les tests Feature passent, rapportez les deux résultats séparément.

Exemple conceptuel:

`Feature: PASS`

`Browser: INFRASTRUCTURE BLOCKED`

Ne convertissez pas le résultat global en `PASS` si une partie requise de la vérification a été bloquée.

8. Élargir progressivement la vérification

Il utilise une stratégie progressive:

`direct tests → related tests → module tests → broader regression`

Ne pas exécuter automatiquement la suite entière depuis le début.

Large lorsque:

Le changement affecte les infrastructures partagées;
- modifie les marchés publics;
- modifier l'autorisation;
- les changements de location;
- lit le code utilisé par plusieurs modules;
- modifie les événements partagés;
- modifie la configuration;
- Des régressions connexes apparaissent;
- la question nécessite explicitement une plus grande suite.

9. Contrôles de qualité

Après des essais fonctionnels, exécuter les outils de qualité pertinents définis par le projet.

Ils peuvent comprendre:

- matière;
- lampe de poche;
- analyse statique;
- Contrôles de caractères;
- les essais de façade;
- tests d'architecture.

Utilisez seulement les outils réellement configurés dans le dépôt.

N'introduisez pas de nouvel outil de qualité dans le cadre de cette compétence.

État de résultat

La vérification doit se terminer dans l'un de ces états :

(VÉRIFIÉ)

Toute la portée requise a été exécutée correctement et passée.

### Vérifié avec des erreurs non liées (VÉRIFIÉ AVEC DES FAILURES NON RELATIVES)

Le comportement objectif a été vérifié, mais il y a clairement des défauts préexistants ou non.

## Défaut de produit (FOI DE PRODUIT)

Il existe au moins une régression du produit démontrée par la vérification requise.

Infrastructure bloquée (INFRASTRUCTURE ÉCLAIRÉE)

Il n'a pas été possible d'effectuer une partie nécessaire de la vérification en raison de l'environnement ou de l'infrastructure.

### partiellement vérifié (partiellement vérifié)

Une partie du comportement a été correctement démontrée, mais une autre partie requise n'a pas pu être vérifiée.

Ne pas utiliser `VERIFIED` lorsqu'il y a des tests requis qui ne peuvent pas être exécutés.

Contrat de sortie

Fournir un rapport structuré.

Portée de la vérification

- comportement vérifié;
- module affecté;
- risques pris en considération.

## Tests exécutés

Pour chaque groupe concerné, il est indiqué:

- commande;
- objectif;
- résultat.

Résultats

Résumés:

- passé;
- défaillances du produit;
- Défauts d ' essai;
- infrastructures bloquées.

Défauts de produit

Pour chaque défaut:

- essai;
- comportement attendu;
- comportement observé;
- la cause ou les preuves identifiées.

Infrastructure bloquée

Pour chaque bloc:

- composant;
- erreur;
- les preuves affectées;
- impact sur la vérification.

Ne mélangez pas cette section avec des régressions de produits.

Contrôles de qualité

Il comprend les outils exécutés et leurs résultats.

- Oui.

Utilisez exactement un :

- `VERIFIED`
- `VERIFIED WITH UNRELATED FAILURES`
- `PRODUCT FAILURE`
- `INFRASTRUCTURE BLOCKED`
- `PARTIALLY VERIFIED`

Risque restant

Il indique tout comportement qui ne pouvait être démontré et pourquoi.

Référence

- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
- `phpunit.xml`
- `composer.json`
- `package.json`
