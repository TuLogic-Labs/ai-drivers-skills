# Project context: {{PROJECT_NAME}}

> Bootstrap template bundled with AI Drivers. Replace placeholders with facts verified in the repository. Do not treat this document as a Constitution or invent tools, commands, patterns, or integrations.

## Project identity

Describe the project's purpose, users, current scope, and product boundaries. Use the README, specifications, and repository evidence.

- Purpose: <Verified project purpose>
- Users: <Known users or actors>
- Current scope: <Capabilities currently supported>
- Out of scope: <Known exclusions>

## Stack and runtime

List languages, runtime versions, frameworks, package managers, databases, and supporting services that are actually present.

- Language and version: <Language and version>
- Runtime and version: <Runtime and version>
- Frameworks: <Frameworks or N/A>
- Package manager: <Package manager>
- Database and version: <Database or N/A>
- Supporting services: <Verified services or N/A>

## Dependencies and configuration

Record important dependencies, configuration files, environment variables, and local services. Never include secrets or secret values.

- Dependency manifests: <Paths>
- Configuration files: <Paths>
- Required environment variables: <Names only>
- Local service setup: <Verified instructions or N/A>
- Open questions: <Missing configuration facts>

## Commands

List only commands defined by package manifests, scripts, Makefiles, CI, or project documentation.

- Install: `<command>`
- Development: `<command>`
- Test: `<command>`
- Integration or end-to-end test: `<command or N/A>`
- Typecheck or static analysis: `<command or N/A>`
- Lint: `<command or N/A>`
- Format: `<command or N/A>`
- Build: `<command>`
- Database migrations or seeds: `<command or N/A>`
- Workers or auxiliary processes: `<command or N/A>`

## Repository structure

Describe source, tests, documentation, configuration, migration, and deployment directories and their verified responsibilities.

- Source: `<Path and responsibility>`
- Tests: `<Path and types>`
- Documentation: `<Path>`
- Configuration: `<Path>`
- Database or migrations: `<Path or N/A>`
- Other relevant directories: `<Path and responsibility>`

## Architecture and boundaries

Describe architectural patterns only when the repository documents or demonstrates them. State dependency direction, ownership, and forbidden dependencies. If unclear, leave an open question.

- Architectural style: `<Verified style or unclear>`
- Domain or business boundary: `<Responsibility>`
- Application boundary: `<Responsibility or N/A>`
- Infrastructure boundary: `<Responsibility or N/A>`
- Interface boundary: `<Responsibility>`
- Dependency rules: `<Verified rules>`

## Domain and business modules

List verified modules, entities, use cases, aggregates, workflows, and business rules. Do not create domain concepts from directory names alone.

- Module: `<Name and responsibility>`
- Module: `<Name and responsibility>`
- Critical rule: `<Verified rule>`
- Open questions: `<Unresolved domain decisions>`

## HTTP and API entry points

Document routes, endpoints, controllers, routers, handlers, authentication, authorization, request validation, and response contracts when present.

- Entry point: `<Method, path, and handler>`
- Authentication: `<Verified mechanism or N/A>`
- Authorization: `<Verified mechanism or N/A>`
- Validation and serialization: `<Verified behavior>`
- Controller or handler limits: `<Rules supported by evidence>`

## Database and migrations

Document the database engine, ORM or client, model locations, migration commands, seeds, transactions, constraints, and indexes only when verified.

- Database: `<Engine and version>`
- ORM or client: `<Name or N/A>`
- Models or schema: `<Path>`
- Migrations: `<Path>`
- Migration command: `<Existing command or N/A>`
- Seeds or fixtures: `<Path and command or N/A>`
- Transaction and integrity rules: `<Verified rules or open questions>`

## External APIs and integrations

List external APIs, SDKs, adapters, webhooks, authentication mechanisms, timeouts, retries, and data handling rules that exist in the project.

- Integration: `<System and responsibility>`
- Client or adapter: `<Path or package>`
- Authentication: `<Verified mechanism or N/A>`
- Retry and timeout behavior: `<Verified behavior or N/A>`
- Webhooks or callbacks: `<Routes and handlers or N/A>`
- Sensitive data limits: `<Verified limits>`

## Events, jobs, and asynchronous work

Document events, queues, workers, jobs, listeners, consumers, retry policies, idempotency, and failure handling only when present.

- Event mechanism: `<Name or N/A>`
- Job or worker: `<Name and responsibility>`
- Retry and timeout rules: `<Verified rules or N/A>`
- Idempotency rules: `<Verified rules or N/A>`
- Failed work handling: `<Verified mechanism or N/A>`

## Testing strategy

Describe test locations, test types, fixtures, factories, mocks, coverage requirements, and critical behaviors that must be tested.

- Unit tests: `<Path and command>`
- Integration tests: `<Path and command or N/A>`
- End-to-end tests: `<Path and command or N/A>`
- Fixtures or factories: `<Path or N/A>`
- Required critical coverage: `<Verified requirement or open question>`

## Code quality and review

List configured formatters, linters, typecheckers, static analysis, coverage checks, CI controls, and review rules. Do not add a control that does not exist.

- Formatter: `<Tool and command or N/A>`
- Linter: `<Tool and command or N/A>`
- Typechecker: `<Tool and command or N/A>`
- Static analysis: `<Tool and command or N/A>`
- CI controls: `<Workflow or commands>`
- Review and branch rules: `<Verified rules or open questions>`

## Security and operational limits

Document authentication, authorization, privacy, secrets, isolation, logging, observability, deployment, and operational constraints supported by evidence.

- Authentication: `<Verified mechanism or N/A>`
- Authorization: `<Verified mechanism or N/A>`
- Secrets: `<Storage and handling rules>`
- Sensitive data: `<Verified handling rules>`
- Logging and observability: `<Verified tools and rules or N/A>`
- Operational limits: `<Verified limits or open questions>`

## Conventions and verified patterns

Record naming, file organization, error handling, response formats, documentation, and architectural patterns only when demonstrated by the project. Do not label the project with a pattern because it would be useful.

- Naming: `<Verified convention>`
- File organization: `<Verified convention>`
- Error handling: `<Verified convention>`
- Documentation: `<Verified convention>`
- Patterns: `<Verified pattern and evidence, or N/A>`

## Known limits and open questions

List facts that constrain future work and decisions agents must ask about instead of inventing. If a section above cannot be completed, link the missing evidence or record the question here.

- Limit: `<Verified limit>`
- Open question: `<Question requiring project decision>`

## Working language

- Preferred language for generated responses and documentation: `<Language or N/A>`
- Keep filenames, commands, identifiers, and code as required by the repository.
