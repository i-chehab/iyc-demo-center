/**
 * Pre-build gate: fails the build if the catalogue is structurally invalid,
 * references a missing image, or contains an unapproved / unsafe launch URL.
 * Run: node scripts/validate-catalogue.ts   (Node >= 22.18, native type stripping)
 */
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOGUE } from '../src/content/catalogue.ts';
import { validateCatalogue } from '../src/lib/catalogue-validation.ts';
import { resolveLaunch } from '../src/lib/launch.ts';
import { APPROVED_LAUNCH_HOSTS } from '../src/config/site.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = validateCatalogue(CATALOGUE, {
  approvedHosts: APPROVED_LAUNCH_HOSTS,
  fileExists: (p) => existsSync(join(root, 'public', p)),
});

const launchable = CATALOGUE.filter((i) => resolveLaunch(i.launch, APPROVED_LAUNCH_HOSTS).kind === 'available');
const withImages = CATALOGUE.filter((i) => i.preview.src && i.preview.approved);

if (errors.length > 0) {
  console.error(`Catalogue validation failed (${errors.length} problem${errors.length === 1 ? '' : 's'}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `Catalogue OK: ${CATALOGUE.length} items, ${withImages.length} approved images, ${launchable.length} launchable demos, ${APPROVED_LAUNCH_HOSTS.length} approved launch hosts.`,
);
