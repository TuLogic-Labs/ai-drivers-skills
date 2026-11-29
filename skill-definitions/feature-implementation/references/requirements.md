# Implementation requirements

## 1. Inspect

Read the approved request and locate, as appropriate:

- active specification, plan and tasks;
- project context;
- contracts of the affected area;
- architecture and glossary;
- configuration and existing tests;
- models, states, validations and domain rules;
- public interfaces and input surfaces;
- persistence and integrations;
- side effects and deferred processes;
- authorization, security and observability;
- translations and related evidence.

Do not modify anything until the existing behavior and its limits are understood.

## 2. Technical summary

Before modifying code, report concisely:

- affected modules or components;
- relevant contracts and data;
- input and output interfaces;
- integrations and existing evidence;
- official validation tools;
- proposed behavior, rules, invariants, persistence, effects, security, observability, translations and documentation.

State which operations can run concurrently or be repeated, which existing guarantees protect them and which invalid transitions must be prevented.

## 3. Unknown risks and contracts

Declare behavior not defined by the application, contracts or existing code. Do not invent important product decisions to continue silently.

Once the base, changes, limits and risks are understood, prepare a detailed plan. The plan cannot add requirements.

## 4. Incremental implementation

Implement in this conceptual order when applicable:

`rules → data model → logic → limits → integrations → surfaces → presentation → tests`

Not every layer is required. Use only layers that exist or are necessary according to context and scope.

## 5. Side effects

External effects, deferred processes and notifications must respect the mechanism established by the project. Do not introduce event, queue, job, listener or broadcast systems merely because the capability could benefit from them.

When an operation depends on persistent data or may be repeated, document ordering, consistency, retries and idempotency according to existing guarantees.

## 6. Interfaces and data limits

Implement the required surfaces and respect existing contracts. Do not impose an interface framework, client, state pattern, channel or navigation mechanism.

Verify explicitly:

- identity and permissions;
- ownership and isolation;
- input validation;
- data exposure;
- routes, interfaces and integrations;
- deferred processes and external effects.

Client-provided data is not sufficient proof of authorization or ownership.

## 7. Quality and closure

Add tests for main behavior, limits, errors and critical rules. Run the official project commands and record their results. If infrastructure blocks a verification, record it as blocked; do not mark it as passed.

Before finishing, verify that the change stays within the approved scope, introduces no undocumented technology or command, updates evidence and final documentation, and records decisions and limitations.
