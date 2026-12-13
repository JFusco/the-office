import { isAbsolute, normalize } from 'node:path';
import { z } from 'zod';

const commit = z.string().regex(/^[0-9a-f]{40}$/);
const path = z.string().max(256).regex(/^(?:src\/(?:health|timing|people)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:tsx?|css)|tests\/unit\/ui\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.test\.tsx?)$/);

/** A small display-only envelope. The caller independently owns review, authority and CI verification. */
export const RepairBinding = z.object({
    incident: z.string().regex(/^inc-[a-f0-9]{16}$/),
    source: commit, instance: z.string().min(1).max(256),
    head: commit, tree: commit, merge: commit,
    /** Without separate provider evidence the repair must still be the exact main tip. */
    observedMain: commit.optional(),
    review: z.string().regex(/^[a-f0-9]{64}$/),
    paths: z.array(path).min(1).max(12).refine(list => list.some(p => p.startsWith('src/')) &&
        list.some(p => p.startsWith('tests/')) && list.every((p, i) => !i || p > list[i - 1])),
    repo: z.string().refine(p => isAbsolute(p) && normalize(p) === p && !/[\x00-\x1f]/.test(p)),
}).strict();
export type RepairBinding = z.infer<typeof RepairBinding>;

/** A distinct verb fails closed even with the older controller that ignores unknown flags on deploy. */
export function repairInvocation(args: string[]) {
    if (args.length !== 7 || args[0] !== 'deploy-repair' || args[2] !== '--operation' || args[4] !== '--controller')
        throw Error('Invalid repair invocation');
    const repair = RepairBinding.parse(JSON.parse(args[6]));
    if (repair.merge !== args[1] || !/^deploy-\d{8}t\d{6}z-[a-f0-9]{8}$/.test(args[3]) || !commit.safeParse(args[5]).success)
        throw Error('Repair target or controller changed');
    return repair;
}
