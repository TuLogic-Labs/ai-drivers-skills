# Repository instructions

- This repository packages the author's reusable, stack-agnostic development skills so they can be installed into other projects instead of copied and adapted manually; keep the skills generic and rely on `.agents/skills-context.md` for project-specific stack, commands, architecture, conventions, and limits.
- This is a Node.js >=20 TypeScript package (`@vinoles/ai-drivers-skills`) with no runtime dependencies; source lives in `src/` and distributable skill content lives in `skill-definitions/`.
- Run `npm install` before development, then `npm run check` for typechecking, `npm run build` to emit `dist/`, and `npm test` for the build plus the Node test runner.
- The only automated test is `src/installer.test.ts`; it is compiled to `dist/installer.test.js`, so `npm test` is the focused verification command.
- `dist/` is generated and gitignored; edit `src/` rather than compiled files, and rebuild before exercising `node dist/cli.js`.
- The CLI entrypoint is `src/cli.ts`; `node dist/cli.js list` must match the skill names exported by `src/catalog.ts` and the directories under `skill-definitions/`.
- Installer behavior is implemented in `src/installer.ts`: it copies selected skill directories into a target project's `.agents/skills/` and writes optional context to `.agents/skills-context.md`.
- `.agents/skills/` is intentionally the cross-tool installation target; local dogfooding should use the installer and the same destination that consumer projects use.
- When working as a consumer of this package, read `.agents/skills-context.md` after these repository instructions, then load the relevant `.agents/skills/<skill-name>/SKILL.md` according to its activation contract. The installed skills provide generic workflows; this repository's instructions and context provide the project facts.
- The current catalog is installable individually or with `--all`: `git-workflow`, `issue-management`, `code-explanation`, `feature-implementation`, `spec-driven-development`, and `quality-verification`.
- Keep the catalog, README examples, CLI help text, and installer test synchronized when renaming or adding skills.
- The configured quality controls are `npm run format:check`, `npm run lint`, `npm run check`, `npm run build` and `npm test`; `make ci` runs the complete local CI sequence.
