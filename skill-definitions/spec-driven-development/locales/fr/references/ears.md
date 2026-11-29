# Exigences en EARS

Les exigences fonctionnelles doivent être exprimées, lorsque cela est pertinent, avec le système EARS.

## Événement

```text
RF-x : QUAND <événement>, LE SYSTÈME <réponse>.
```

## Condition indésirable

```text
RF-x : SI <condition indésirable>, ALORS LE SYSTÈME <réponse>.
```

## État

```text
RF-x : TANT QUE <état>, LE SYSTÈME <réponse>.
```

## Comportement permanent

```text
RF-x : LE SYSTÈME <comportement permanent>.
```

## Règles

- Chaque exigence fonctionnelle possède un identifiant unique (`RF-1`, `RF-2`, etc.).
- Chaque RF doit être vérifiée.
- Une RF décrit un comportement observable, et non des détails d'implémentation internes.
- Éviter les termes ambigus comme « rapide », « intuitif », « intensif », « bon » ou « efficace » sans critère objectif et mesurable.
- Si une exigence ne peut pas être vérifiée objectivement, elle doit être clarifiée avant l'approbation de la spécification.
