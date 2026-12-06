import { claudeSessionCwds, projectRoots } from './activityReaders';
import { codexSessionCwds } from './readCodex';
import { openCodeSessionCwds } from './readOpenCode';

/**
 * Project folders of this day's AI-tool sessions, wherever they are, for automatic projects. Only the sources that are
 * switched on are read (Claude is on unless `claude === false`).
 */
export async function discoverFolders(
  range: { startIso: string; endIso: string },
  sources: { claude?: boolean; codex?: boolean; opencode?: boolean },
): Promise<string[]> {
  const jobs: Promise<Set<string>>[] = [];
  if (sources.claude !== false) jobs.push(claudeSessionCwds(range));
  if (sources.codex === true) jobs.push(codexSessionCwds(range));
  if (sources.opencode === true) jobs.push(openCodeSessionCwds(range));
  const cwds = new Set<string>();
  for (const set of await Promise.all(jobs.map((j) => j.catch(() => new Set<string>())))) for (const c of set) cwds.add(c);
  return projectRoots(cwds);
}
