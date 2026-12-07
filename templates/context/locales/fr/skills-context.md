# Contexte du projet : {{PROJECT_NAME}}

> Modèle initial inclus dans AI Drivers. Remplacez les placeholders par des faits vérifiés dans le dépôt. Ne considérez pas ce document comme une Constitution et n’inventez pas d’outils, de commandes, de modèles ou d’intégrations.

## Identité du projet

Décrivez l’objectif, les utilisateurs, le périmètre actuel et les limites du produit à partir du README, des spécifications et des preuves du dépôt.

- Objectif : <Objectif vérifié>
- Utilisateurs : <Utilisateurs ou acteurs connus>
- Périmètre actuel : <Capacités prises en charge>
- Hors périmètre : <Exclusions connues>

## Stack et runtime

Listez les langages, versions, frameworks, gestionnaires de paquets, bases de données et services réellement présents.

- Langage et version : <Langage et version>
- Runtime et version : <Runtime et version>
- Frameworks : <Frameworks ou N/A>
- Gestionnaire de paquets : <Gestionnaire>
- Base de données et version : <Base ou N/A>
- Services auxiliaires : <Services vérifiés ou N/A>

## Dépendances et configuration

Documentez les dépendances, fichiers de configuration, variables d’environnement et services locaux importants. N’incluez jamais de secrets ni leurs valeurs.

- Manifestes de dépendances : <Chemins>
- Fichiers de configuration : <Chemins>
- Variables d’environnement requises : <Noms uniquement>
- Configuration locale : <Instructions vérifiées ou N/A>
- Questions ouvertes : <Informations manquantes>

## Commandes

Listez uniquement les commandes définies par les manifestes, scripts, Makefiles, CI ou la documentation du projet.

- Installation : `<commande>`
- Développement : `<commande>`
- Tests : `<commande>`
- Tests d’intégration ou end-to-end : `<commande ou N/A>`
- Typecheck ou analyse statique : `<commande ou N/A>`
- Linter : `<commande ou N/A>`
- Formatter : `<commande ou N/A>`
- Build : `<commande>`
- Migrations ou seeds : `<commande ou N/A>`
- Workers ou processus auxiliaires : `<commande ou N/A>`

## Structure du dépôt

Décrivez les répertoires de code, tests, documentation, configuration, migrations et déploiement avec leurs responsabilités vérifiées.

- Code source : `<Chemin et responsabilité>`
- Tests : `<Chemin et types>`
- Documentation : `<Chemin>`
- Configuration : `<Chemin>`
- Base de données ou migrations : `<Chemin ou N/A>`
- Autres répertoires : `<Chemin et responsabilité>`

## Architecture et limites

Décrivez les modèles architecturaux uniquement s’ils sont documentés ou démontrés par le dépôt. Indiquez la direction des dépendances et les dépendances interdites. Si ce n’est pas clair, laissez une question ouverte.

- Style architectural : `<Style vérifié ou incertain>`
- Limite domaine ou métier : `<Responsabilité>`
- Limite applicative : `<Responsabilité ou N/A>`
- Limite infrastructure : `<Responsabilité ou N/A>`
- Limite interface : `<Responsabilité>`
- Règles de dépendances : `<Règles vérifiées>`

## Domaine et modules métier

Listez les modules, entités, cas d’utilisation, agrégats, flux et règles métier vérifiés. Ne créez pas de concepts uniquement à partir de noms de répertoires.

- Module : `<Nom et responsabilité>`
- Module : `<Nom et responsabilité>`
- Règle critique : `<Règle vérifiée>`
- Questions ouvertes : `<Décisions métier en attente>`

## Points d’entrée HTTP et API

Documentez les routes, endpoints, contrôleurs, routeurs, handlers, authentification, autorisation, validation et contrats lorsqu’ils existent.

- Point d’entrée : `<Méthode, chemin et handler>`
- Authentification : `<Mécanisme vérifié ou N/A>`
- Autorisation : `<Mécanisme vérifié ou N/A>`
- Validation et sérialisation : `<Comportement vérifié>`
- Limites des contrôleurs ou handlers : `<Règles prouvées>`

## Base de données et migrations

Documentez le moteur, l’ORM ou client, les modèles, commandes de migration, seeds, transactions, contraintes et index uniquement lorsqu’ils sont vérifiés.

- Base de données : `<Moteur et version>`
- ORM ou client : `<Nom ou N/A>`
- Modèles ou schéma : `<Chemin>`
- Migrations : `<Chemin>`
- Commande de migration : `<Commande existante ou N/A>`
- Seeds ou fixtures : `<Chemin et commande ou N/A>`
- Règles d’intégrité : `<Règles vérifiées ou questions ouvertes>`

## APIs externes et intégrations

Listez les APIs externes, SDK, adaptateurs, webhooks, mécanismes d’authentification, timeouts, nouvelles tentatives et règles de données existants.

- Intégration : `<Système et responsabilité>`
- Client ou adaptateur : `<Chemin ou paquet>`
- Authentification : `<Mécanisme vérifié ou N/A>`
- Nouvelles tentatives et timeout : `<Comportement vérifié ou N/A>`
- Webhooks ou callbacks : `<Routes et handlers ou N/A>`
- Limites des données sensibles : `<Limites vérifiées>`

## Événements, jobs et travail asynchrone

Documentez les événements, files, workers, jobs, listeners, consumers, tentatives, idempotence et échecs uniquement lorsqu’ils existent.

- Mécanisme d’événements : `<Nom ou N/A>`
- Job ou worker : `<Nom et responsabilité>`
- Tentatives et timeout : `<Règles vérifiées ou N/A>`
- Idempotence : `<Règles vérifiées ou N/A>`
- Travail en échec : `<Mécanisme vérifié ou N/A>`

## Stratégie de test

Décrivez les emplacements, types de tests, fixtures, factories, mocks, couverture et comportements critiques à tester.

- Tests unitaires : `<Chemin et commande>`
- Tests d’intégration : `<Chemin et commande ou N/A>`
- Tests end-to-end : `<Chemin et commande ou N/A>`
- Fixtures ou factories : `<Chemin ou N/A>`
- Couverture critique : `<Exigence vérifiée ou question ouverte>`

## Qualité du code et revue

Listez les formatters, linters, typecheckers, analyses statiques, contrôles de couverture, CI et règles de revue configurés. N’ajoutez pas de contrôle inexistant.

- Formatter : `<Outil et commande ou N/A>`
- Linter : `<Outil et commande ou N/A>`
- Typechecker : `<Outil et commande ou N/A>`
- Analyse statique : `<Outil et commande ou N/A>`
- Contrôles CI : `<Workflow ou commandes>`
- Revue et branches : `<Règles vérifiées ou questions ouvertes>`

## Sécurité et limites opérationnelles

Documentez l’authentification, autorisation, confidentialité, secrets, isolation, logs, observabilité, déploiement et contraintes opérationnelles vérifiés.

- Authentification : `<Mécanisme vérifié ou N/A>`
- Autorisation : `<Mécanisme vérifié ou N/A>`
- Secrets : `<Règles de stockage et traitement>`
- Données sensibles : `<Règles vérifiées>`
- Logs et observabilité : `<Outils et règles ou N/A>`
- Limites opérationnelles : `<Limites vérifiées ou questions ouvertes>`

## Conventions et modèles vérifiés

Notez les noms, l’organisation, les erreurs, les réponses, la documentation et les modèles architecturaux uniquement lorsqu’ils sont démontrés par le projet.

- Nommage : `<Convention vérifiée>`
- Organisation : `<Convention vérifiée>`
- Gestion des erreurs : `<Convention vérifiée>`
- Documentation : `<Convention vérifiée>`
- Modèles : `<Modèle et preuve ou N/A>`

## Limites connues et questions ouvertes

Listez les contraintes vérifiées et les décisions que les agents doivent demander au lieu de les inventer.

- Limite : `<Limite vérifiée>`
- Question ouverte : `<Question nécessitant une décision>`

## Langue de travail

- Langue préférée pour les réponses et la documentation : `<Langue ou N/A>`
- Conservez les noms de fichiers, commandes, identifiants et code requis par le dépôt.
