---
name: quality-verification
description: "Select and run proportional checks using only the controls supported by the project."
metadata:
  author: "Felipe Viñoles"
---

## Activation contract

Read `.agents/skills-context.md` before running commands. Context and repository define
tools, versions, services, commands and official controls. Never invent commands or change
the environment to force a result.

Use this skill to verify implementation, correction, refactoring, flow or change
behaviour through quality tests and controls.

Do not use it to implement functionalities or to refactor code without verification.

## Mandatory rules

- First inspect the diff, application, contracts and existing evidence.
- Determine the behavior to be verified and the specific risk of change.
- Locate official commands in the context, manifests, configuration, scripts and documentation.
- Prioritizes focused checks and progressively expand them only if the risk justifies it.
- Do not substitute the official environment, tools or services for undocumented alternatives.
- Do not modify the product to satisfy an expectation that contracts the contract; determine if it fails
  product, test or environment.
- Do not eliminate, ignore, marques as omitted or debilite assertions to achieve a green result.
- If a verification depends on services, permits, network or infrastructure not available, register it as
  blocked and not overwhelmed.
- Run the formtter, flashlight and static analysis set when the change requires them. If not
  exist, register `N/A`.
- Keeps executed commands, relevant results and enough evidence to play them.

## Classification of results

Classify each problem as exactly one of these categories:

- `PRODUCT FAILURE`: the behavior or contract of the product does not meet what is expected.
- `TEST FAILURE`: the test, fixture or expectation is incorrect or incompatible with the contract.
- `INFRASTRUCTURE BLOCKED`: control could not be executed by the environment or an external unit.

An infrastructure block does not demonstrate that the product is broken or that the behavior is validated.

## Decision criteria

| Situation                                      | Action                                                                |
| ---------------------------------------------- | --------------------------------------------------------------------- |
| A directly related test exists                 | Run it first.                                                         |
| No exact test exists                           | Find the closest coverage by module, interface, or behavior.          |
| The change crosses several layers              | Verify the focused flow first, then each affected contract.           |
| The change affects isolated logic              | Run the available unit checks.                                        |
| The change affects an interface or integration | Run the test level configured for that surface.                       |
| A control fails during an assertion            | Investigate product, contract, and expectation before classifying it. |
| A control fails before behavior runs           | Investigate configuration and infrastructure.                         |
| The project defines an official command        | Use it instead of constructing a manual variant.                      |
| No documented command exists                   | Inspect and ask; do not invent one.                                   |
| Focused controls pass                          | Expand only when the risk requires it.                                |

## Execution steps

1. Read the context and define the verification objective.
2. It inspects diff, contracts and related evidence.
3. Discover the official controls and their execution requirements.
4. Run the relevant minimum set.
5. It classifies every fault or block with evidence.
6. It expanded verification when the risk justified it.
7. Run configured static and format controls.
8. It summarizes results, limitations, omitted controls and outstanding work.

## Output contract

Delivery:

## Verified scope

- expected behaviour;
- affected files, modules or surfaces;
- covered risks.

### Controls executed

- exact command;
- outcome;
- relevant evidence.

## Problems

- `PRODUCT FAILURE`;
- `TEST FAILURE`;
- `INFRASTRUCTURE BLOCKED`;
- non-related pre-existing failures.

##

Indicate what was not verified, why and what is needed to unlock it.

Conclusion

It explicitly states whether the behavior is covered, partially covered or blocked. Don't testify
success if any mandatory control could not be executed.
