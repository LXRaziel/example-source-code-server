// `npm run update`: verify the license, then update the source code in place.

import { fileURLToPath } from 'node:url';
import { loadConfig } from '../config/env.ts';
import { verifyLicense } from '../license/verify.ts';
import { currentVersion } from '../version/current.ts';
import { updateSourceCode } from './sourceUpdate.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));
const config = loadConfig();

const license = await verifyLicense(config);
if (!license.valid) {
  console.error(`License: ${license.message}`);
  process.exit(1);
}

const result = await updateSourceCode(config, root, currentVersion());
console.info(result.message);
for (const path of result.written) console.info(`updated ${path}`);
for (const path of result.removed) console.info(`not in this release: ${path}`);
for (const path of result.tooLarge) console.info(`too large, download the release for: ${path}`);
if (result.written.length > 0) console.info('Run "npm install" if package.json changed, then restart the server.');
