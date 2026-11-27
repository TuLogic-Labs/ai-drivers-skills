Inspecter

Lisez le problème et localisez, selon le cas :

- spec active dans `specs/NNN-*/` (`spec.md`, `plan.md`, `tasks.md`) lorsqu'il existe; s'il existe, son flux envoie (voir `.agents/skills/spec-driven-development/SKILL.md`);
- contrat de module;
- architecture générale;
- glossaire de domaine;
- la migration;
- modèles et agrégats;
- les enums et les états;
- les invariants existants;
- les demandes;
les politiques et les autorisations;
- itinéraires;
- les contrôleurs;
- commandes/utilisations;
- les questions;
- ressources et marchés publics;
- vérification des comptes;
- événements et auditeurs;
- les emplois;
- la radiodiffusion et les chaînes;
- les crochets en temps réel;
- les traductions;
les usines et les semis;
- les essais de moteur/de moteur.

Ne commencez pas à changer avant de comprendre quelle fondation existe déjà.

2. Résumé de la mise en œuvre (exposé de mise en œuvre)

Avant de modifier le code, présenter un rapport concis :

base existante

- Modèles / agrégats:
- Énumères/énoncés :
- Demandes/ politiques :
- Commandes / cas d'utilisation:
- Questions :
- Événements / auditeurs:
- Emplois :
- Vérification :
- En temps réel :
- Régimes d'assurance-chômage:
Essais existants:

Changements proposés

- Invariants:
- Schéma / migrations:
- Commandes :
- Questions :
- Événements:
- Écoutez.
- Emplois :
- Vérification :
- HTTP / Inertie :
- En temps réel :
- Frontière :
- 18 ans.
- Essais:

Limites des transactions

Indiquer quelles opérations nécessitent une transaction et où chaque limite de transaction prend fin.

### Concurrence et idempotency (Monnaie / Idempotency)

Indica:

- quelles opérations peuvent être réalisées simultanément;
- quelles opérations peuvent être répétées;
- quelle protection utiliserez-vous?
- Quelles transitions d'état faut-il éviter ?

### Risques et contrats inconnus

Déclare tout comportement non défini par la question, les contrats ou le code existant.

N'inventez pas d'importantes décisions de produits pour continuer silencieusement.

Planification

Une fois les bases existantes identifiées, les changements proposés, les limites transactionnelles, les risques d'agrément et les contrats inconnus, préparent un plan détaillé pour leur mise en oeuvre.

3. Mettre en œuvre le domaine d'abord (Domain First)

Mettre en œuvre cet ordre conceptuel :

`invariantes → modelo/schema → comando/query → transacción → efectos → superficie → UI`

Elle commence par les invariants et les limites du domaine.

Puis mettre en œuvre, comme appliqué:

1. schéma et contraintes;
2. modèles/agrégat;
3. les enums et les états;
4. commande ou requête;
5. Limite transactionnelle;
6. protection de la présence et de l ' impuissance;
7. audit;
8. les événements de domaine;
9. auditeurs/emplois;
10. la radiodiffusion;
11. HTTP/Inertie;
12. la façade;
13. les traductions;
14. essais.

Il n'est pas obligatoire pour une implémentation d'utiliser toutes ces couches.

##4. Événements et effets secondaires (événements et effets secondaires)

Les événements représentent des faits importants du domaine, pas des appels internes simples.

Exemple conceptuel:

`Command → Transaction → Domain Event → afterCommit → Listener/Job → Broadcast`

Ne pas utiliser une émission comme substitut à l'événement de domaine lorsque d'autres modules doivent également réagir au fait.

Ne pas attacher le domaine à Echo ou à la façade.

Lorsqu'un auditeur produit un effet externe ou dépend d'informations persistantes, exécutez après le commit.

5. Temps réel

Mettre en œuvre en temps réel seulement lorsqu'il y a un besoin explicite de synchronisation.

Lors de la demande:

- utilise `broadcastAs()` dans les minuscules avec des segments séparés par des points: `dominio.entidad.accion`;
- utilise des canaux privés définis par le contrat existant, tels que `backoffice.{ulid}` ou `tenant.{ulid}`;
- ne pas exposer les ID internes si le contrat public utilise des ULID;
- utilise les ressources existantes ou les DTO pour construire des charges utiles sûres;
- ne pas envoyer de données sensibles ou inutiles;
- écoute les événements par l'intermédiaire de `.on('.evento')`;
- encapsule l'abonnement sur un crochet `*Realtime.ts`;
- effectue le nettoyage en utilisant `Echo.leave()`;
- éviter la duplication de l'état lorsque TanStack Query ou un autre mécanisme est la source de la vérité;
- la preuve de l'autorisation du canal et du contrat de charge utile.

L'événement de domaine et l'événement de diffusion peuvent être des objets différents lorsqu'ils ont des responsabilités différentes.

6. Le moteur et la façade

Mettre en oeuvre la tranche complète requise par le problème.

Moteur, tel qu'appliqué:

la migration;
- modèle;
- enum;
- demande;
politique;
- cas de commande/utilisation;
- requête;
- le contrôleur;
- ressources;
- événement;
- auditeur;
- emploi;
- auditeur;
- itinéraire;
- usine;
- semis;
- tests.

Frontière, selon le cas:

- page;
- composant;
- forme;
- les types;
- pour;
- crochets;
Intégration HTTP/Inertie;
- mutations sans navigation Inertie via `useMutation` par TanStack Query et un client HTTP partagé, sans `fetch` directement dans les composants;
- en temps réel;
- état de chargement;
- état vide;
- erreur d'état;
- Rétroaction succès/erreur;
- traductions.

Utiliser les demandes et les politiques existantes.

Gardez les contrôleurs minces.

Évitez la logique de domaine dans les contrôleurs ou les composants React.

Évitez N+1 et ne portez que les relations nécessaires dans les requêtes administratives.

7. Autorisation et multitenance (Tenance)

Il vérifie explicitement :

- l ' isolement des locataires;
- la propriété des ressources;
les politiques;
Accès aux bureaux extérieurs;
- itinéraires;
- les questions;
- les emplois;
- auditeurs;
- les chaînes de radiodiffusion.

Un travail, un auditeur ou un événement ne peut pas devenir un moyen de sauter l'isolation du locataire.

N'acceptez pas un `tenant_id` fourni par le client comme preuve suffisante de propriété.

8. Auditoire

Il vérifie les changements importants au moyen du mécanisme existant.

La vérification devrait permettre d'identifier, le cas échéant:

- acteur;
- locataire;
- entité;
- action;
- état antérieur;
- statut ultérieur;
- horodatage;
- contexte pertinent.

N'inventez pas un deuxième système de vérification s'il existe déjà dans le projet.

9. Essais (essai)

Exécuter des tests axés sur le premier et élargir la portée au besoin.

Couverture selon le cas:

- invariant;
- chemin heureux;
autorisation;
- l ' isolement des locataires;
- transitions invalides;
- la présence;
- idempotence;
- recul;
- les événements;
- `afterCommit`;
- auditeurs;
emplois et services;
- vérification des comptes;
- HTTP/Inertie;
- les questions;
- Contrats de ressources;
- Autorisation de la voie;
- charge utile de la diffusion;
- la façade;
- en temps réel;
- traductions.

10. Documentation (documentation)

- Une fois le module mis en œuvre, il documente la même chose dans `/docs/modules/dominio-module.md`.

Il exécute également les outils de qualité établis par le projet.

Définit clairement :

- les régressions introduites par la mise en œuvre;
défaillances préexistantes;
- défaillances de l'infrastructure ou de l'environnement.

Ne modifiez aucun autre code à portée de main seulement pour obtenir une suite verte.
