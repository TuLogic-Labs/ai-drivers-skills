---
name: quality-verification
description: "Select and run focused checks using project-supported commands and distinguish regressions from infrastructure failures."
metadata:
  author: "Felipe Viñoles"
---

## Activation contract

Read `.agents/skills-context.md` before running commands. It replaces Laravel Sail, Make, Pest, PHPStan and Playwright with the equivalent tools of the project; never execute invented commands or change the environment to force a result.

Use this skill to verify implementation, bugfix, refactoring, module, functional flow or behavioral change through automated testing and quality tools.

Use it especially when necessary:

- select relevant Feature tests;
- select relevant Browser/E2E tests;
- verify a complete flow;
- run tests using Laravel Sail or the supported commands of the Makefile;
- diagnose failed tests;
- distinguishing product regressions from infrastructure problems;
- produce verification evidence before closing a issue.

Do not use it to implement full functionality or to perform non-verification refactorings.

The execution of the entire suite is not the default behavior. It begins with the tests closest to change and gradually expands when there is a reason.

## Mandatory rules

- First inspect the existing changes and tests before running commands.

- Determine what behavior needs to be verified from issue, diff, modified files, module contracts and related tests.

- Prioritizes focused tests on complete suites. Run first the minimum set capable of detecting regressions directly related to change.

- Use the flow supported by the project: Laravel Sail or the Makefile equivalent commands. Do not replace these routes by PHP commands executed directly in the host unless the project explicitly documents that alternative.

- Do not arbitrarily change versions of PHP, Node, browsers, drivers, Docker images, services or environment settings to get a test to pass.

- Do not modify product code only to satisfy a test whose expectation contradicts the current behavior or contract. First determine if the product, test or environment fails.

- Do not remove, ignore, marques like skipped or debilites assertions to get a green suite.

- Do not replace Feature tests by Unit tests when behavior depends on HTTP, authorization, tenancy, database, events, jobs, broadcasting or other integrations.

- Do not replace Browser/E2E tests by Feature tests when the behavior to be verified really depends on browser interaction, JavaScript, navigation, forms, realtime or frontend/backend integration.

- Always distinguish between:
- `PRODUCT FAILURE`
- `TEST FAILURE`
- `INFRASTRUCTURE BLOCKED`

- A command that cannot be executed by Docker, Sail, database, Redis, browser driver, ports, permissions, network, dependencies or external services does not show that the product is broken.

- An infrastructure failure is not equivalent to an overdue test either. Check it as blocked and do not declare the behavior as verified.

- Do not correct infrastructure problems destructively or alter the developer's environment without need.

- Keeps evidence of the executed commands and their relevant results.

- If the diff includes frontend code, run the formatter/linter configured as separate quality control
of the tests and records their results. If you do not include frontend, mark control as `N/A`.

- If the diff includes code, run the static analysis configured as separate quality control of the
tests and records your result. If it fails for errors introduced in the diff, then click them as a failure of the diff
product and correct them; do not use ignores, arbitrary casts or baselines to silence them. If it doesn't exist,
mark control as `N/A`.

## Decision criteria

日本語 Русский
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
Δ Change located with Feature Existing Tests 日本語 Run these specific tests first. 日本語
日本語 No Exact Test Δ Find the nearest test by module, endpoint, command, policy, event or behavior. 日本語
Δ Cambio affects HTTP, authorization, tenancy or persistence Δ Prioriza Feature tests. 日本語
Δ Cambio affects navigation or real behavior of the frontend Δ Evalúa Browser/E2E tests. 日本語
Change affects only isolated logic Δ Run Unit tests related if they exist. 日本語
日本語 简体字 繁體字 Français Español العربية Русский Change affects events/leads/jobs. 日本語
Δ Cambio affects realtime Δ Verifies contract backend and, when there is coverage, frontend/browser behavior. 日本語
Δ Cambio crosses several Δ Run first focused tests and progressively expand to the module suite. 日本語
Δ Test fails for assertion 5.000 Research product, contract and expectation before classifying it. 日本語
Δ Test fails before running IVA behavior Investigate infrastructure/setup before attributeing it to the product. 日本語
Δ Sail/Docker is not available 日本語 `INFRASTRUCTURE BLOCKED`; do not silently substitute the environment supported. 日本語
日本語 简体字 繁體字 Français Español العربية Русский Русский Required service is not available. 日本語
Δ Focused tests pass Δ Expanded verification only when the risk of change justified it. 日本語
Related Suite pass Δ Run quality tools applicable before completion. 日本語
Δ The change modifies `resources/js` ⋅ Executa `make format-frontend-check` in addition to the selected tests. 日本語
The change modifies code PHP Δ Executa `make phpstan` in level 8 in addition to the selected tests. 日本語
Δ Pre-existing non-related failure.Select separately; do not expand the scope unless you block the verification. 日本語

## Execution steps

### Inspect

Before running tests, identify:

- issue or expected behaviour;
- modified files;
- module affected;
- affected endpoints;
- commands/use cases;
- queries;
policies;
- tenant boundaries;
- events/sights;
- jobs;
- broadcasting;
- frontend components;
- hooks;
Existing evidence;
- testing configuration;
- Sail flow documented by the project.

When a diff is available, use it as one of the main sources to select the verification surface.

Do not assume that the entire module needs to be executed if the change affects only one part.

##2. Define the scope of verification

Build a minimum verification scope.

Classify the candidate tests in:

### Direct

Tests that directly cover the modified behavior.

###

Tests of the same aggregate, endpoint, command, policy, listener, job, page or flow.

#### Regresion

Proof of neighboring behaviors that could be broken indirectly.

#### Navigator/E2E (Browser/E2E)

Tests necessary to validate behavior that cannot be properly demonstrated only from backend.

It always starts with `Direct`.

It extended to `Related` and `Regression` according to risk and results.

### 3. Verification summary

Before running, report concisely:

#### Modified surface

- module:
- behavior:
- backend:
- frontend:
- infrastructure involved:

### Selected tests

- direct:
- related:
- browser/e2e:
- quality tools:

### Risk areas

Indicates especially if the change affects:

- tenancy;
authorization;
transactions;
- attendance;
- events;
- jobs;
- realtime;
- persistence;
- frontend/backend contract.

##4. Run through Sail or Makefile

Use Laravel Sail or the equivalent goal of Makefile. When there is a Makefile target for the required test, prescribe it to preserve the flow of the project.

Prefers commands equivalent to:

`./vendor/bin/sail artisan test <target>`

For filtered tests:

`./vendor/bin/sail artisan test --filter=<test>`

o:

`make test-filter filter=<test>`

Available goals of Makefile:

- `make test-backend`;
- `make test-feature`;
- `make test-unit`;
- `make test-frontend`;
- `make test-browser`.

For Pest, use the filtering mechanisms and paths supported by the existing project configuration.

To Browser/E2E, use the command and service set by the project.

Do not invent a second way to run the suite if the repository already defines one.

When there is an official script in `composer.json`, `package.json`, Makefile or project documentation that encapsulates the correct flow, reuse it.

## 5. Classify faults

Each failure must be classified before attempting to correct it.

### Product failure (PRODUCT FAILURE)

Use this ranking when:

- the application performs the behavior;
- the necessary environment is operational;
- proof shows that the actual result contradicts the expected contract.

Examples:

- incorrect HTTP status;
- incorrect authorization;
- broken tenant isolation;
- transition from invalid state allowed;
Expected record not persisted;
- expected event not issued;
- incorrect response or resource;
- IU produces incorrect functional behavior.

### Test failure (TEST FAILURE)

Use this classification when there is evidence that the test is outdated, incorrectly constructed or contradicts the current contract.

Examples:

- old expectation after an intentional contractual change;
- invalid factory;
- incorrect fixture;
- test that depends on internal details that are no longer part of the contract;
- Browser selector obsolete while functional behavior remains correct.

Do not automatically qualify a failed assertion as `TEST FAILURE`. First compare the expectation to the current contract.

#### Blocked infrastructure (INFRASTRUCTURE BLOCKED)

Use this classification when the test cannot prove the behavior because an operational unit fails.

Examples:

- Docker daemon not available;
- Sail can't start;
- required container fallen;
- MySQL/PostgreSQL not available;
- Redis not available;
- browser driver not available;
- occupied port;
- inaccessible external unit;
- error of permits;
- dependency or image required cannot be downloaded;
- Browser/E2E environment cannot be initialized.

Describe exactly what infrastructure blocked the execution.

Do not report these tests as `failed` functionally or as `passed`.

## 6. Diagnose before correcting

When a test fails:

1. identify the first useful cause;
2. determines whether the code under test was executed;
3. checks whether the required environment was available;
4. compares the result to the current contract;
5. classifies the judgement;
6. only then decides whether to modify product, test or nothing.

Avoid chaining speculative changes trying to get green.

If a first failure causes multiple side errors, identify and report the root cause instead of treating each error as an independent regression.

## 7. Browser verification

Execute Browser/E2E only when you provide coverage that Feature tests cannot provide properly.

Use it especially to verify:

- navigation;
- forms;
- JavaScript behavior;
- manners;
- interaction between components;
- frontend validations;
- actual update;
- behavior after broadcast events;
- frontend/backend integration from the user's perspective.

If Browser/E2E is blocked by infrastructure but Feature tests pass, report both results separately.

Conceptual example:

`Feature: PASS`

`Browser: INFRASTRUCTURE BLOCKED`

Do not convert the global result into `PASS` if a required part of the verification was blocked.

## 8. Expand the verification progressively

It uses a progressive strategy:

`direct tests → related tests → module tests → broader regression`

Do not automatically execute the entire suite from the beginning.

Wide when:

Change affects shared infrastructure;
- modifies public contracts;
- changes authorization;
- changes tenancy;
- plays code used by several modules;
- modifies shared events;
- modifies configuration;
- Related regressions appear;
- the issue explicitly requires a larger suite.

## 9. Quality checks

After functional tests, run the relevant quality tools defined by the project.

They may include:

- formatter;
- flashlight;
- static analysis;
- TypeScript checks;
- frontend tests;
- architecture tests.

Use only tools actually configured in the repository.

Do not introduce a new quality tool as part of this skill.

## States of result

Verification must end in one of these states:

## Verified (VERIFIED)

All the required scope was executed correctly and passed.

### Verified with unrelated errors (VERIFIED WITH UNRELATED FAILURES)

The objective behavior was verified, but there are clearly identified pre-existing or unrelated flaws.

## Product failure (PRODUCT FAILURE)

There is at least one regression of the product demonstrated by the required verification.

### Blocked infrastructure (INFRASTRUCTURE BLOCKED)

It was not possible to complete a necessary part of the verification due to the environment or infrastructure.

### partially verified (PARTIALLY VERIFIED)

Part of the behavior was properly demonstrated, but another required part could not be verified.

Do not use `VERIFIED` when there are required tests that could not be executed.

## Output contract

Deliver a structured report.

## Scope of verification

- verified behaviour;
- module affected;
- risks considered.

## Tests executed

For each relevant group indicates:

- command;
- objective;
- result.

## Results

Summaries:

- passed;
- product failures;
- test failures;
- infrastructure blocked.

## Product failures

For each fault:

- test;
- expected behaviour;
- observed behaviour;
- identified cause or evidence available.

## Blocked infrastructure

For each block:

- component;
- error;
- affected evidence;
- impact on verification.

Do not mix this section with product regressions.

### Quality checks

It includes the tools executed and their results.

##

Use exactly one:

- `VERIFIED`
- `VERIFIED WITH UNRELATED FAILURES`
- `PRODUCT FAILURE`
- `INFRASTRUCTURE BLOCKED`
- `PARTIALLY VERIFIED`

Remaining risk

It indicates any behavior that could not be demonstrated and why.

## Reference

- `docs/architecture/modular-monolith.md`
- `docs/architecture/contracts/01-architecture-contract.md`
- `docs/architecture/contracts/modules/<module>/domain.contract.md`
- `docs/architecture/events-broadcast-contract.md`
- `phpunit.xml`
- `composer.json`
- `package.json`
