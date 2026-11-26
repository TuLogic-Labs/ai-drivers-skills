export const skillNames = [
  'git-workflow',
  'issue-management',
  'code-explanation',
  'feature-implementation',
  'spec-driven-development',
  'quality-verification',
] as const;

export type SkillName = (typeof skillNames)[number];

export function isSkillName(value: string): value is SkillName {
  return (skillNames as readonly string[]).includes(value);
}
