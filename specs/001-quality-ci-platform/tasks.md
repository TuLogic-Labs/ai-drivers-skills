# Tasks 001 — Quality, CI and branch governance

- [x] **T1. Add editor and formatting configuration and scripts.** RF-1, RF-2, RF-3, NFR-1, NFR-4
  - Done when: EditorConfig and Prettier configuration exist, scripts are documented in the manifest, and format verification passes.
  - Evidence: `npm run format`, `npm run format:check`, `npm run check`, `npm run build` and `npm test` passed. Markdown uses double quotes in frontmatter to preserve the installer test contract; TypeScript keeps single quotes.
- [x] **T2. Add TypeScript linting configuration and scripts.** RF-4, RF-5, NFR-2, NFR-4
  - Done when: lint and lint-fix commands exist, authored TypeScript passes lint, and runtime dependencies are unchanged.
  - Evidence: `eslint.config.mjs` uses ESLint flat config, TypeScript ESLint recommended rules and Prettier compatibility; `npm run lint`, `npm run format:check`, `npm run check` and `npm test` passed. The unused CLI import and Node globals were corrected without changing behavior.
- [x] **T3. Add staged-file pre-commit validation.** RF-6, NFR-1, NFR-2
  - Done when: a staged formatting/lint failure blocks the hook and valid staged files pass it.
  - Evidence: Husky invokes lint-staged from `.husky/pre-commit`; an intentionally unused staged TypeScript variable was rejected, while valid staged JSON/configuration passed. `npm run format:check`, `npm run lint`, `npm run check` and `npm test` passed.
- [x] **T4. Add the versioned GitHub Actions quality workflow.** RF-7, RF-8, NFR-3, NFR-5
  - Done when: pull requests and pushes to `main` run installation, format, lint, check, build and test steps with visible failures.
  - Evidence: `.github/workflows/ci.yml` uses `actions/checkout@v4`, `actions/setup-node@v4`, Node.js 20, npm cache, `npm ci`, and all required checks. Equivalent local commands `npm run format:check`, `npm run lint`, `npm run check`, `npm run build` and `npm test` passed. A GitHub-hosted run remains pending until the branch is pushed or a pull request is opened.
- [ ] **T5. Apply and verify protected-branch settings.** RF-9, RF-10
  - Done when: `main` requires pull requests, one approval and all mandatory CI checks, does not allow direct pushes or bypass by administrators, and the applied settings are verified.
- [ ] **T6. Write final quality and CI documentation.** RF-11
  - Done when: `docs/architecture/platform/quality-and-ci.md` describes actual commands, local hooks, GitHub Actions, branch rules and limits with repository evidence.
- [ ] **T7. Run final traceability and validation.** RF-1–RF-11, NFR-1–NFR-5
  - Done when: all official checks and new quality checks have recorded results, each RF is classified covered/not covered/blocked, and spec/plan/tasks/code/documentation are coherent.
