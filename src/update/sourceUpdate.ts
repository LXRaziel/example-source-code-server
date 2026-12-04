// Brings this copy's source code to the latest release through
// POST /api/update/source_code, batch by batch.

import type { Config } from '../config/env.ts';
import { postJson } from '../lxraziel/client.ts';
import { localFiles } from './localFiles.ts';
import { writeFiles, type UpdatedFile } from './writeFiles.ts';

interface SourceAnswer {
  code: number;
  message: string;
  latest_version: string | null;
  files: UpdatedFile[];
  removed: string[];
  too_large: string[];
  complete: boolean;
}

export interface UpdateResult {
  message: string;
  written: string[];
  removed: string[];
  tooLarge: string[];
}

/** At most this many rounds, so a server that never says complete cannot loop forever. */
const MAX_ROUNDS = 100;

export async function updateSourceCode(config: Config, root: string, current: string): Promise<UpdateResult> {
  const result: UpdateResult = { message: '', written: [], removed: [], tooLarge: [] };
  for (let round = 0; round < MAX_ROUNDS; round++) {
    const answer = await postJson<SourceAnswer>(config.apiBase, '/update/source_code', {
      org_slug: config.orgSlug,
      repo_slug: config.repoSlug,
      version: current,
      token: config.licenseKey,
      files: await localFiles(root),
    });
    result.message = answer.message;
    result.written.push(...(await writeFiles(root, answer.files)));
    result.removed = answer.removed;
    result.tooLarge.push(...answer.too_large);
    if (answer.complete) return result;
  }
  throw new Error('The update did not finish; run it again.');
}
