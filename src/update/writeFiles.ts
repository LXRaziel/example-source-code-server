// Writes the files an update answer carries, refusing any path outside the root.

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { SKIPPED } from './localFiles.ts';

export interface UpdatedFile {
  path: string;
  content: string;
}

/** The absolute target of `path` under `root`, or null when it escapes or is skipped. */
export function safeTarget(root: string, path: string): string | null {
  const base = resolve(root);
  const target = resolve(base, path);
  if (!target.startsWith(base + sep)) return null;
  const first = path.split('/')[0] ?? '';
  return SKIPPED.has(first) ? null : target;
}

export async function writeFiles(root: string, files: UpdatedFile[]): Promise<string[]> {
  const written: string[] = [];
  for (const f of files) {
    const target = safeTarget(root, f.path);
    if (!target) continue;
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(f.content, 'base64'));
    written.push(f.path);
  }
  return written;
}
