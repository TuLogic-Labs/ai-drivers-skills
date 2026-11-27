# Exigences du SRSE

Les exigences fonctionnelles doivent être exprimées, le cas échéant, en utilisant le système EARS en espagnol.

Motifs

Événement

```text
RF-x: CUANDO <evento>, EL SISTEMA <respuesta>.
```

État indésirable

```text
RF-x: SI <condición no deseada>, ENTONCES EL SISTEMA <respuesta>.
```

État

```text
RF-x: MIENTRAS <estado>, EL SISTEMA <respuesta>.
```

## Comportement permanent

```text
RF-x: EL SISTEMA <comportamiento permanente>.
```

Règles

- Chaque exigence fonctionnelle a un identificateur unique (`RF-1`, `RF-2`, etc.).
- Chaque RF doit être vérifié.
- Une RF décrit un comportement observable, pas des détails d'implémentation internes.
- Éviter les termes ambigus comme « rapide », « intuitif », « intensif », « bon » ou « efficace » sans critère objectif et mesurable.
- Si une exigence ne peut être vérifiée objectivement, elle doit être clarifiée avant que la spécification ne soit approuvée.
