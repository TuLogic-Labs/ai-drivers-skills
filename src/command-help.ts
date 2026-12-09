export const commandNames = ['install', 'remove', 'list', 'help'] as const;

export type CommandName = (typeof commandNames)[number];

interface CommandDocumentation {
  description: string;
  details: string;
}

const commandDocumentation: Record<CommandName, CommandDocumentation> = {
  install: {
    description: 'Install skills from the catalog.',
    details: `Usage:
  ai-drivers install --all [options]
  ai-drivers install <skill> [skill...] [options]

Install skills from the catalog.

Options:
  --all                 Install all skills from the catalog
  --exclude <skill>     Exclude skills with repeated or comma-separated values
  --context "..."       Save project context to .agents/skills-context.md
  --context-file <path> Read context from an existing file
  --language <code>     Response and documentation language (en, es, fr)
  --lang <code>         Alias for --language
  --with-constitution   Create a draft docs/constitution.md template
  --cwd <path>          Target project (defaults to the current directory)
  --force               Overwrite existing files
  --help                Show this help
`,
  },
  remove: {
    description: 'Remove installed skills safely.',
    details: `Usage:
  ai-drivers remove <skill> [options]
  ai-drivers remove --all [options]
  ai-drivers <skill> remove [options]

Remove installed skills after showing the exact removal list.

Options:
  --all           Remove all installed catalog skills
  --yes, -y       Skip the removal confirmation prompt
  --cwd <path>    Target project (defaults to the current directory)
  --help          Show this help
`,
  },
  list: {
    description: 'List catalog skill names.',
    details: `Usage:
  ai-drivers list

List catalog skill names.
`,
  },
  help: {
    description: 'Show help for commands and skills.',
    details: `Usage:
  ai-drivers help [--language <code>]
  ai-drivers help <command>
  ai-drivers <skill> help [--language <code>]

Show general help, command-specific help, or detailed documentation for a skill.
`,
  },
};

export function commandList(): string {
  return commandNames
    .map((command) => `${command} — ${commandDocumentation[command].description}`)
    .join('\n');
}

export function commandHelp(command: string): string {
  if (!isCommandName(command)) {
    throw new Error(`Unknown command: "${command}". Use "ai-drivers help" to see the CLI.`);
  }
  return commandDocumentation[command].details;
}

export function isCommandName(value: string): value is CommandName {
  return (commandNames as readonly string[]).includes(value);
}
