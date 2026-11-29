# Exigences d'implémentation

## 1. Inspection

Lire la demande approuvée et localiser, selon les besoins :

- la spécification, le plan et les tâches actives ;
- le contexte du projet ;
- les contrats de la zone concernée ;
- l'architecture et le glossaire ;
- la configuration et les tests existants ;
- les modèles, états, validations et règles métier ;
- les interfaces publiques et surfaces d'entrée ;
- la persistance et les intégrations ;
- les effets secondaires et processus différés ;
- l'autorisation, la sécurité et l'observabilité ;
- les traductions et les éléments de preuve associés.

Ne rien modifier avant d'avoir compris le comportement existant et ses limites.

## 2. Synthèse technique

Avant de modifier le code, présenter brièvement :

- les modules ou composants concernés ;
- les contrats et données pertinents ;
- les interfaces d'entrée et de sortie ;
- les intégrations et preuves existantes ;
- les outils officiels de validation ;
- le comportement, les règles, invariants, effets, sécurité, observabilité, traductions et documentation proposés.

Indiquer quelles opérations peuvent être exécutées en parallèle ou répétées, quelles garanties existantes les protègent et quelles transitions invalides doivent être empêchées.

## 3. Risques et contrats inconnus

Déclarer tout comportement qui n'est pas défini par l'application, les contrats ou le code existant. Ne pas inventer de décision produit importante pour continuer en silence.

Une fois la base, les changements, les limites et les risques compris, préparer un plan détaillé. Le plan ne peut pas ajouter de nouvelles exigences.

## 4. Implémentation progressive

Suivre cet ordre conceptuel lorsque cela s'applique :

`règles → modèle de données → logique → limites → intégrations → surfaces → présentation → tests`

Toutes les couches ne sont pas obligatoires. Utiliser uniquement celles qui existent ou qui sont nécessaires selon le contexte et le périmètre.

## 5. Effets secondaires

Les effets externes, processus différés et notifications doivent respecter le mécanisme établi par le projet. Ne pas introduire de système d'événements, de files, de tâches, d'écouteurs ou de diffusion simplement parce que la capacité pourrait en bénéficier.

Lorsqu'une opération dépend de données persistantes ou peut être répétée, documenter l'ordre, la cohérence, les réessais et l'idempotence selon les garanties existantes.

## 6. Interfaces et limites des données

Implémenter les surfaces requises et respecter les contrats existants. Ne pas imposer de framework d'interface, client, modèle d'état, canal ou mécanisme de navigation.

Vérifier explicitement :

- l'identité et les permissions ;
- la propriété et l'isolation ;
- la validation des entrées ;
- l'exposition des données ;
- les routes, interfaces et intégrations ;
- les processus différés et effets externes.

Les données fournies par le client ne constituent pas une preuve suffisante d'autorisation ou de propriété.

## 7. Qualité et clôture

Ajouter des tests pour le comportement principal, les limites, les erreurs et les règles critiques. Exécuter les commandes officielles du projet et enregistrer leurs résultats. Si l'infrastructure bloque une vérification, l'enregistrer comme bloquée ; ne pas la considérer comme réussie.

Avant de terminer, vérifier que le changement reste dans le périmètre approuvé, n'introduit aucune technologie ou commande non documentée, met à jour les preuves et la documentation finale, et consigne les décisions et limites.
