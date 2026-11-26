export const skillNames = [
  'commit-code',
  'create-issue',
  'explain-code',
  'implement-module',
  'sdd-specs',
  'test-verification',
] as const;

export type SkillName = (typeof skillNames)[number];

export function isSkillName(value: string): value is SkillName {
  return (skillNames as readonly string[]).includes(value);
}
