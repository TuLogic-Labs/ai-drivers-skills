import { rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isSkillName } from './catalog.js';

export async function removeSkill(skill: string, cwd: string): Promise<void> {
  await assertSkillInstalled(skill, cwd);
  const target = resolve(cwd, '.agents', 'skills', skill);
  await rm(target, { recursive: true, force: true });
}

export async function assertSkillInstalled(skill: string, cwd: string): Promise<void> {
  if (!isSkillName(skill)) {
    throw new Error(`Unknown skill: "${skill}". Use "ai-drivers list" to see the catalog.`);
  }

  const target = resolve(cwd, '.agents', 'skills', skill);
  if (!(await isDirectory(target))) {
    throw new Error(`Skill "${skill}" is not installed in ${cwd}.`);
  }
}

async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false;
    throw error;
  }
}
