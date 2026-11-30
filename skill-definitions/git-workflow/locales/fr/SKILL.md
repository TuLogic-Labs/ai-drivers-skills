---
name: git-workflow
description: "Créer des changements versionnés et des collaborations distantes de manière sûre et traçable selon les règles du projet."
metadata:
  author: "Felipe Viñoles"
---

# Changement et flux de collaboration

Contrat d'activation

Lee `.agents/skills-context.md` et les paramètres du dépôt avant d'opérer. Le projet définit
branches, commandes, commits conventions, révisions, permis, télécommande et stratégie d'intégration.

Permis

- Vous pouvez inspecter l'état, le diff, l'historique et la configuration locale.
- Création de commits, changement de branches, changement de plan, poussée, ouverture de révisions ou intégration de changements
  exige l'autorisation explicite correspondante de l'utilisateur.
- Ne pas pousser ou ouvrir un examen comme conséquence implicite de la création d'un commit.

Procédure

1. Lisez le contexte, les paramètres et les instructions applicables.
2. Vérifiez la branche actuelle, l'état, la diff et l'historique pertinent.
3. Il vérifie que le changement est dans la branche et l'état autorisé par le projet.
4. Vérifier les fichiers qui seront inclus et séparer les changements indépendants.
5. Exécutez les commandes configurées pour les fichiers touchés.
6. Propulser la portée et le message avant de créer un commit.
7. Créer le commit seulement après approbation explicite.
8. Pour les opérations à distance, confirme la destination, la succursale de base, le titre, la description et l'état souhaité.
9. Signaler le résultat et tout travail remarquable.

Charges de travail incomplètes

Si le projet autorise les commits WIP, utilisez votre convention et indiquez clairement qu'il ne représente pas un
Achèvement. S'il n'y a pas de convention, demandez avant d'en inventer une.

Règles de sécurité

- N'utilisez pas réinitialisation, commande destructrice, nettoyage ou écrasement étendu pour exclure le travail sans
  autorisation explicite.
- Ne pas inclure les secrets, les artefacts générés ou les fichiers hors de portée.
- Ne pas intégrer ou fermer un examen sans autorisation.
- Si une règle de branche, fusion ou révision n'est pas documentée, arrêtez et demandez.
- S'il y a des conflits ou des changements d'autres utilisateurs, ne les téléchargez pas.

Contrat de sortie

Résumés:

- branche affectée et à distance;
- les dossiers inclus;
  contrôles et résultats exécutés;
- s'engager ou examiner créé, si autorisé;
- risques, conflits et travail exceptionnel.

Ne déclarez pas une opération comme terminée si elle a été bloquée ou non exécutée.
