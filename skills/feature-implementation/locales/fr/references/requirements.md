Inspecter

Lisez la demande approuvée et localisez, selon le cas :

- les tâches spécifiques, planifiées et actives;
- contexte du projet;
- les contrats de la zone touchée;
- architecture et glossaire;
- la configuration et les unités;
- modèles, états, validations et règles existantes;
- interfaces publiques et surfaces d'entrée;
- la persistance et l ' intégration;
- effets secondaires et processus différés;
autorisation, sécurité et observabilité;
- les traductions;
- des preuves connexes.

Ne modifiez rien tant que vous n'avez pas compris la base existante et ses limites.

#2. Résumé technique

Avant de modifier le code, présenter un rapport concis :

base existante

- modules ou composants affectés;
- contrats et données pertinents;
- interfaces d ' entrée et de sortie;
- les intégrations;
les preuves existantes;
- les outils de validation officiels.

Changements proposés

comportement;
- règles et invariants;
- les données et la persistance;
- les interfaces;
- les effets indésirables;
Sécurité et autorisation;
- l'observabilité;
- les traductions;
- les preuves;
- la documentation.

- Oui.

Indique quelles opérations peuvent être exécutées en parallèle ou à répétition, quelles garanties existantes
protéger et éviter les transitions invalides.

### Risques et contrats inconnus

Déclare tout comportement non défini par l'application, les contrats ou le code existant.
N'inventez pas d'importantes décisions de produits pour continuer silencieusement.

Planification

Une fois les bases, les changements, les limites et les risques identifiés, préparez un plan détaillé.
Le plan ne peut pas ajouter de nouvelles exigences.

3. Mettre en œuvre progressivement

Mettre en œuvre en suivant cet ordre conceptuel le cas échéant :

`reglas → modelo de datos → lógica → límites → integraciones → superficies → presentación → pruebas`

Il n'est pas obligatoire d'utiliser toutes les couches. N'utilisez que ceux qui existent ou sont nécessaires selon
contexte et portée.

##4. Effets secondaires

Les effets externes, les processus différés et les notifications doivent respecter le mécanisme établi par
le projet. N'introduisez pas un système d'événements, de files d'attente, d'emplois, d'auditeurs ou de radiodiffusion uniquement parce que
La capacité pourrait en bénéficier.

Lorsqu'une opération dépend de données persistantes ou peut être répétée, elle documente l'ordre, la cohérence,
les réintentions et l'idempotence selon les garanties existantes.

5. Interfaces et présentation

Implémenter les surfaces requises par la demande et respecter vos contrats existants. Sans frais
un cadre d'interface, un client HTTP, un modèle d'état, un canal ou un mécanisme de navigation.

Utiliser les outils et les conventions définis par le contexte. Si elle n'est pas définie, inspecter
dépôt et question avant d'introduire une alternative.

6. Limites d'autorisation et de données

Vérifier explicitement lors de l'application:

- identité et permis;
la propriété et l'isolement;
- Validation des entrées;
- exposition aux données;
- itinéraires, interfaces et intégrations;
- processus différés et effets externes.

N'acceptez pas les données fournies par le client comme preuve suffisante d'autorisation ou de propriété.

7. Qualité

Ajouter des tests pour le comportement principal, les limites, les erreurs et les règles critiques. Exécutez la
commande de projet et enregistre leurs résultats. Si une vérification est bloquée par
l'infrastructure, l'enregistrer comme bloqué; ne pas marquer comme vaincu.

8. Fermeture

Avant de terminer, vérifiez que :

- le changement ne répond qu'à la portée approuvée;
Aucune technologie ou commande non définie n'a été introduite;
les preuves et les contrôles ont des preuves;
- la documentation finale est mise à jour;
- les décisions et les limitations sont enregistrées.
