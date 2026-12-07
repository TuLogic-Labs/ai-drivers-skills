# Spec 004 — Constitution template bootstrap

Status: implemented

## Context and objective

Projects consuming AI Drivers can benefit from a Constitution that records their
verified principles, boundaries, quality controls, limits, and decision rules.
The current installation flow can install skills and project context, but it does
not provide a neutral starting document for this contract.

This change adds an explicit way to generate a localized Constitution draft
without imposing a framework, language, architecture, provider, command, or
domain-specific rule on the consuming project.

## Users

- Developers installing AI Drivers into a project.
- Coding agents using the Constitution as a project-specific contract.

## User stories

- US-1. As a developer, I want to generate a Constitution draft during skill installation so that I can review and adapt a structured starting point.
- US-2. As a developer, I want the draft to match my selected language so that it is usable by the project team.
- US-3. As a developer, I want an existing Constitution protected by default so that installation does not destroy an approved project contract.

## Definitions

- **Constitution draft:** a generated, explicitly marked starting document that requires project review and approval before becoming authoritative.
- **Selected language:** the normalized language requested for installation, using the existing translation fallback behavior.

## Functional requirements

- RF-1: WHEN installation includes the Constitution option, THE SYSTEM SHALL create a Constitution draft at the consumer project's canonical Constitution path.
- RF-2: WHEN installation does not include the Constitution option, THE SYSTEM SHALL NOT create a Constitution document as a side effect.
- RF-3: WHEN a selected-language template exists, THE SYSTEM SHALL generate the draft using that template.
- RF-4: WHEN a selected-language template does not exist, THE SYSTEM SHALL use the established English fallback.
- RF-5: THE SYSTEM SHALL mark every generated document as a draft requiring review and approval.
- RF-6: THE SYSTEM SHALL provide sections for purpose, scope, principles, architectural boundaries, security and data, implementation conventions, limits, acceptance criteria, exceptions, and usage guidance.
- RF-7: THE SYSTEM SHALL keep the template stack-agnostic and domain-agnostic, using placeholders or instructions where project evidence is required.
- RF-8: IF the canonical Constitution document already exists and overwrite has not been explicitly requested, THEN THE SYSTEM SHALL preserve the existing document.
- RF-9: WHEN overwrite is explicitly requested, THE SYSTEM SHALL replace the existing generated destination with the selected template.
- RF-10: THE SYSTEM SHALL include section-specific guidance in every generated section explaining what information and evidence belong there; WHEN project-specific content cannot be determined, THE SYSTEM SHALL leave a placeholder or open question instead of inventing a decision.

## Non-functional requirements

- NFR-1: Templates SHALL be available in the currently supported installation languages: English, Spanish, and French.
- NFR-2: The behavior SHALL remain compatible with installations that select a subset of skills.
- NFR-3: The generated document SHALL be valid Markdown and end with a newline.
- NFR-4: The behavior SHALL be covered by automated installer tests and documented in the CLI and README.

## Edge cases

- Installation requests a Constitution while selecting no Constitution-related skill.
- The destination documentation directory does not exist.
- The destination Constitution exists and overwrite is not requested.
- A regional language code has no matching localized template.
- Installation is repeated with the Constitution option.
- The repository does not provide enough evidence to complete one or more Constitution sections.

## Out of scope

- Inferring project-specific principles from the repository during installation.
- Automatically approving or treating the generated draft as authoritative.
- Completing project-specific sections from assumptions or generic best practices.
- Creating a Constitution when the option was not requested.
- Adding framework-specific, provider-specific, or domain-specific templates.
- Changing the existing spec-driven Constitution approval workflow.

## Final documentation

- Type: installer capability and project workflow
- Route: `README.md` and CLI help text
- Verifiable sources: installer implementation, installer tests, localized templates, and package usage documentation.
- Scope: option name, generated path, language fallback, overwrite behavior, draft status, and genericity limits.

## Completion criteria

- [x] All functional and non-functional requirements are covered by implementation or documented verification.
- [x] The final documentation describes the new installation option and its limits.
- [x] Automated installer tests cover generation, language selection, fallback or existing behavior, and preservation of an existing document.
- [x] Official quality controls pass.

## Open questions

- [NEEDS CLARIFICATION] None identified from the approved issue scope.
