### Inspect

Read the approved application and locate, as appropriate:

- spec, plan and active tasks;
- project context;
- contracts of the affected area;
- architecture and glossary;
- configuration and units;
- models, states, validations and existing rules;
- public interfaces and input surfaces;
- persistence and integration;
- side effects and deferred processes;
authorization, security and observability;
- translations;
- related evidence.

Do not modify anything until you understand the existing base and its limits.

##2. Technical summary

Before modifying code, report concisely:

existing base

- modules or components affected;
- relevant contracts and data;
- input and output interfaces;
- integrations;
Existing evidence;
- official validation tools.

### Proposed changes

behaviour;
- rules and invariants;
- data and persistence;
- interfaces;
- side effects;
Security and authorization;
- observability;
- translations;
- evidence;
- documentation.

###

Indicates which operations can be executed in parallel or repeated, what existing guarantees
protect and which invalid transitions must be prevented.

### Unknown risks and contracts

Declares any behavior not defined by the application, contracts or existing code.
Do not invent important product decisions to continue silently.

Planning

Once the bases, changes, limits and risks are identified, prepare a detailed plan.
The plan cannot add new requirements.

### 3. Implement incrementally

Implement by following this conceptual order when applicable:

`reglas → modelo de datos → lógica → límites → integraciones → superficies → presentación → pruebas`

It is not compulsory to use all layers. Use only those that exist or are necessary according to
context and scope.

##4. Side effects

External effects, deferred processes and notifications must respect the mechanism set by
the project. Do not introduce a system of events, queues, jobs, listeners or broadcasting just because
capacity could benefit from them.

When an operation depends on persistent data or can be repeated, it documents order, consistency,
reintents and idempotence according to existing guarantees.

## 5. Interfaces and presentation

Implement the required surfaces by the application and respect your existing contracts. No charge
an interface framework, HTTP client, status pattern, channel or navigation mechanism.

Use the tools and conventions defined by the context. If not defined, inspect the
repository and question before introducing an alternative.

## 6. Authorization and data limits

Verify explicitly when applying:

- identity and permits;
ownership and isolation;
- Entry validation;
- data exposure;
- routes, interfaces and integrations;
- deferred processes and external effects.

Do not accept a data provided by the customer as sufficient proof of authorization or ownership.

## 7. Quality

Add tests for main behavior, limits, errors and critical rules. Run the
official project commands and records their results. If a verification is blocked by
infrastructure, register it as blocked; do not marques as overcome.

## 8. Closure

Before you finish, check that:

- change meets only the approved scope;
No undefined technologies or commands were introduced;
Evidence and controls have evidence;
- the final documentation is updated;
- decisions and limitations are recorded.
