// The HTML of page "/".

import { escapeHtml } from '../http/requireLicense.ts';
import type { LicenseStatus } from '../license/verify.ts';
import type { VersionStatus } from '../version/check.ts';

export function homePage(license: LicenseStatus, version: VersionStatus | null, current: string): string {
  const versionLine = version ? version.message : 'The version check is not available right now.';
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Example server</title></head>
<body style="font-family: system-ui, sans-serif; margin: 2rem;">
  <h1>This is server page.</h1>
  <p>Version ${escapeHtml(current)}. ${escapeHtml(versionLine)}</p>
  <p>License: ${escapeHtml(license.message)}</p>
</body>
</html>`;
}
