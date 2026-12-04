// The Git blob hash of a file, as `git hash-object` prints it.

import { createHash } from 'node:crypto';

export function blobSha(data: Buffer): string {
  return createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
}
