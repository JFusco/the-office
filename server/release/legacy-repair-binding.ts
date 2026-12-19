import { isAbsolute, normalize } from 'node:path';
import { z } from 'zod';

const commit = z.string().regex(/^[0-9a-f]{40}$/);
const path = z.string().max(256).regex(/^(?:src\/(?:health|timing|people)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:tsx?|css)|tests\/unit\/ui\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.test\.tsx?)$/);

/** Read historical deployment journals without accepting new unattended repair launches. */
export const LegacyRepairBinding = z.object({
    incident: z.string().regex(/^inc-[a-f0-9]{16}$/),
    source: commit, instance: z.string().min(1).max(256),
    head: commit, tree: commit, merge: commit,
    observedMain: commit.optional(),
    review: z.string().regex(/^[a-f0-9]{64}$/),
    paths: z.array(path).min(1).max(12).refine(list => list.some(p => p.startsWith('src/')) &&
        list.some(p => p.startsWith('tests/')) && list.every((p, i) => !i || p > list[i - 1])),
    repo: z.string().refine(p => isAbsolute(p) && normalize(p) === p && !/[\x00-\x1f]/.test(p)),
}).strict();
