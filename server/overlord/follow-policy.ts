import { lstatSync } from 'node:fs';
import { isAbsolute, join, normalize } from 'node:path';
import { z } from 'zod';
import { displayScope } from './display-authority';
import { DISPLAY_PROBE } from '../incidents/display-check';
import { parseUniqueJson } from '../incidents/display-installation';
import { SubjectFixSchema } from '../incidents/record-event';
import { readBoundedNoFollowSync } from '../store/owned-artifact';

const path = z.string().refine(value => isAbsolute(value) && normalize(value) === value && !/[\x00-\x1f]/.test(value));
const hash = z.string().regex(/^[a-f0-9]{64}$/);
const grant = z.strictObject({
    claim: hash, source: z.string().regex(/^[a-f0-9]{40}$/),
    files: z.array(z.string().regex(/^src\/(health|timing|people)\/(?:[\w-]+\/)*[\w-]+\.(tsx?|css)$/)).min(1).max(8),
    test: z.string().regex(/^tests\/unit\/ui\/[\w-]+\.test\.ts$/),
    bindings: z.array(SubjectFixSchema).max(100).refine(entries => entries.some(e => e.disposition === 'route') &&
        new Set(entries.map(e => e.subject)).size === entries.length),
});
const settings = z.strictObject({
    version: z.literal(1), investigate: z.boolean().optional(), supervise: z.literal(true).optional(), mode: z.enum(['diagnose', 'deliver']), repo: path,
    pilot: z.literal(DISPLAY_PROBE).optional(),
    checks: path, sha256: hash, executables: z.strictObject({ claude: path.optional(), codex: path.optional() }),
    repositoryId: z.int().positive(), hook: hash, grant: grant.optional(),
    review: z.enum(['cross-provider', 'distinct-model']).optional(),
    checklist: z.enum(['operator', 'branch-quality']).optional(),
});
export type FollowPolicy = z.infer<typeof settings>;

/** The installation controls the one bounded scope. Neither a finding nor a reviewer can expand it. */
export function followPolicy(dir: string) {
    const file = join(dir, 'repair-policy.json');
    const root = lstatSync(dir), info = lstatSync(file, { throwIfNoEntry: false });
    if (!info) return;
    if (!root.isDirectory() || root.uid !== process.getuid?.() || root.mode & 0o022 || !info.isFile() ||
        info.uid !== root.uid || info.nlink !== 1 || (info.mode & 0o7777) !== 0o600) throw Error('Invalid repair policy permissions');
    const read = readBoundedNoFollowSync(file, 65536, { singleLink: true });
    if (!('text' in read)) throw Error('Invalid repair policy');
    const policy = settings.parse(parseUniqueJson(read.text));
    if (!displayScope(policy) || policy.pilot && policy.grant || (policy.mode === 'deliver') !== !!(policy.grant || policy.pilot))
        throw Error('Invalid repair grant');
    if (policy.mode === 'diagnose' && (policy.review === 'distinct-model' || policy.checklist === 'branch-quality'))
        throw Error('Repair opt-ins require a delivery grant');
    return { policy, hash: read.sha256 };
}
