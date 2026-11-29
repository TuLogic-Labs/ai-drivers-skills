# Test the package without publishing it to npm

The package can be tested from a local checkout or installed directly from GitHub. Node.js 20 or later is required.

## From a local checkout

In this repository:

```bash
npm install
npm run check
npm test
npm pack --pack-destination /tmp
```

`npm pack` creates a file such as `/tmp/vinoles-ai-drivers-skills-0.1.0.tgz`.

In the consumer repository:

```bash
npm install --no-save /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
```

For a new test project:

```bash
mkdir /tmp/ai-drivers-consumer
cd /tmp/ai-drivers-consumer
npm init -y
npm install --no-save /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
```

The context read by the skills is created directly in the consumer project:

```bash
mkdir -p .agents
cat > .agents/skills-context.md <<'EOF'
Node.js project with TypeScript.
Uses npm and Vitest.
The architecture is organized by modules.
Controllers handle external input; application services coordinate use cases.
Domain rules remain independent from infrastructure.
Asynchronous work uses the jobs and events documented by the project.
Static analysis runs with npm run check.
EOF
```

Check the CLI and install skills:

```bash
npx ai-drivers list
npx ai-drivers install code-explanation --language es
npx ai-drivers install --all --language es
npx ai-drivers install --all --language en
npx ai-drivers install --all --language fr
```

## Directly from GitHub

In the consumer repository:

```bash
npm install --no-save github:TuLogic-Labs/ai-drivers-skills#main
npx ai-drivers list
npx ai-drivers install spec-driven-development --language es
```

A specific branch can also be tested:

```bash
npm install --no-save \
  github:TuLogic-Labs/ai-drivers-skills#<branch-name>
```

When installing from GitHub, npm clones the repository and prepares the package using its build scripts before installing it.

## Global installation

To install the `.tgz` file generated with `npm pack` globally:

```bash
npm install -g /tmp/vinoles-ai-drivers-skills-0.1.0.tgz
ai-drivers list
ai-drivers install --all
```

It can also be installed globally directly from GitHub:

```bash
npm install -g github:TuLogic-Labs/ai-drivers-skills#main
```

Global installations do not need `--no-save`.

## Uninstalling a GitHub installation

If it was installed as a local consumer dependency:

```bash
npm uninstall @vinoles/ai-drivers-skills
```

If it was installed globally:

```bash
npm uninstall -g @vinoles/ai-drivers-skills
```

Uninstalling the package does not remove skills already copied by the CLI into the consumer project. If they are no longer needed, remove them manually from that project:

```bash
rm -rf .agents/skills
rm -f .agents/skills-context.md
```

Review these paths before running the commands: they remove the entire `.agents/skills` directory and the shared project context.

## Testing Constitution bootstrap

After installing `spec-driven-development`, use any compatible agent or tool that loads skills from `.agents/skills/` in the consumer project.

Request:

> Use the `spec-driven-development` skill. Read `.agents/skills-context.md` and analyze this repository. `docs/constitution.md` does not exist; inspect the README, manifests, build configuration, tests, CI and documentation. Propose a Constitution draft based only on the evidence found. Do not create the file until I approve it.

After reviewing the draft:

> Approved. Create `docs/constitution.md` and verify that the defined commands and controls actually exist.

If a Constitution is not wanted, the skill should record the decision and continue directly with the Spec:

> I do not want to create a Constitution now. Continue with the Spec without blocking the workflow.

The final context lives in `.agents/skills-context.md`; `PROJECT.md` is optional and is only used as an external file with `--context-file`.
