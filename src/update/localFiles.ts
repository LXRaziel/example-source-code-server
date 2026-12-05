// Every file of this copy with its blob hash, as the update request lists them.

import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { blobSha } from './blobSha.ts';

/** Never sent and never written: Git data, installed packages, build output, local secrets. */
export const SKIPPED = new Set(['.git', 'node_modules', 'dist', '.env']);

export interface LocalFile {
  path: string;
  sha: string;
}

export async function localFiles(root: string, dir = root): Promise<LocalFile[]> {
  const out: LocalFile[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIPPED.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await localFiles(root, full)));
    else if (entry.isFile()) out.push({ path: relative(root, full).split(sep).join('/'), sha: blobSha(await readFile(full)) });
  }
  return out;
}
