# Constitution de {{PROJECT_NAME}}

> Brouillon généré par AI Drivers. Relisez et approuvez ce document avant de le considérer comme un contrat contraignant du projet.

## Objectif

Décrivez le problème résolu par le projet, ses utilisateurs et le résultat attendu. Utilisez les preuves du dépôt et les décisions produit approuvées ; ne déduisez pas l’objectif uniquement des noms de technologies.

## Périmètre actuel

Décrivez les capacités actuellement prises en charge par le projet et les limites qui les séparent des travaux futurs.

### Inclus

- <Capacité ou responsabilité prise en charge par le projet>

### Exclus

- <Capacité explicitement hors du périmètre actuel>

## Principes non négociables

Consignez les principes qui guident les décisions du projet. Chaque principe doit expliquer le comportement attendu et être soutenu par une preuve du dépôt ou une décision approuvée.

- **Les preuves avant les suppositions :** les règles reposent sur le dépôt ou une décision approuvée.
- **Responsabilités claires :** chaque règle et comportement appartient à une limite définie.
- **Sécurité par défaut :** authentification, autorisation, confidentialité, validation et protection des données sont appliquées lorsque nécessaire.
- **Simplicité progressive :** répondre au besoin validé sans complexité spéculative.
- **Changements traçables :** le comportement important, les décisions, les tests et la documentation doivent rester explicables.
- **Les spécifications approuvées font autorité :** ne pas implémenter un comportement absent d’une exigence approuvée.

## Règles d’architecture

Décrivez uniquement les règles d’architecture vérifiées dans le projet ou explicitement approuvées. Si l’architecture n’est pas claire, laissez une question ouverte au lieu de nommer un modèle par supposition.

### Limites et responsabilités

Documentez les modules, couches, composants ou autres limites existants. Précisez la responsabilité de chacun, leurs interactions et les dépendances interdites.

### Données et sécurité

Documentez les règles vérifiées concernant la propriété des données, le contrôle d’accès, la validation, les secrets, la confidentialité et l’isolation. Signalez comme questions ouvertes les décisions de sécurité non résolues.

### Intégrations et travail asynchrone

Documentez les événements, travaux, files, nouvelles tentatives, idempotence, intégrations externes et observabilité uniquement lorsqu’ils existent dans le projet. Sinon, indiquez que la zone ne s’applique pas actuellement ou laissez une décision en attente.

## Conventions d’implémentation

Documentez les conventions soutenues par les fichiers source, la configuration, les scripts, les tests ou les décisions approuvées. N’ajoutez pas de commandes que le projet ne définit pas.

- Organisation et nommage du code : <Décrivez la convention vérifiée ou laissez une question ouverte>
- Tests et contrôles qualité : <Listez les contrôles existants et leur objectif>
- Gestion des erreurs et observabilité : <Décrivez le comportement vérifié ou laissez une question ouverte>
- Documentation et revue : <Décrivez le processus vérifié ou laissez une question ouverte>
- Commandes officielles de développement : <Listez les commandes existantes du projet>

## Limites actuelles et décisions ouvertes

Listez les capacités volontairement hors périmètre, les contraintes à préserver et les décisions que les agents doivent demander au lieu de les inventer. Si aucune limite n’est encore documentée, conservez le placeholder et expliquez quelles preuves sont nécessaires.

- <Capacité ou comportement hors du périmètre actuel>
- <Contrainte à préserver>
- <Décision nécessitant une clarification explicite>

## Checklist d’acceptation des changements

Définissez les vérifications du projet qui servent à accepter un changement. Conservez les vérifications de base suivantes et ajoutez uniquement celles qui sont soutenues par des preuves.

- [ ] Le changement respecte le périmètre et les exigences approuvés.
- [ ] La sécurité, la confidentialité, l’autorisation et les limites des données restent protégées.
- [ ] Les responsabilités restent dans leurs limites définies.
- [ ] La complexité est justifiée par un besoin validé.
- [ ] Le comportement critique possède des tests proportionnés ou une vérification documentée.
- [ ] Les commandes existantes du projet sont utilisées pour la validation.
- [ ] La documentation et la traçabilité nécessaires sont mises à jour.

## Exceptions

Décrivez comment les exceptions sont approuvées, enregistrées, révisées et retirées. Si aucun processus n’existe, consignez-le comme décision ouverte au lieu d’inventer une autorité ou un flux.

Chaque exception doit documenter :

1. Le principe ou la règle concerné.
2. La raison de la nécessité de l’exception.
3. Sa portée et son risque.
4. Son responsable et sa condition de révision ou de retrait.

## Utilisation de cette Constitution

Expliquez quand ce document est consulté, qui peut approuver les changements et comment il se rapporte aux spécifications, à l’implémentation, à la revue et à la validation. Si l’autorité d’approbation n’est pas définie, laissez une question ouverte.
