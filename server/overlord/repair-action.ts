import { z } from 'zod';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { routeOf } from '../github/identity/write-inventory';
import { MUTATIONS, type WriteMutation } from '../github/identity/write-operations';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const branch = z.string().regex(/^codex\/[1-9]\d*-[a-z0-9][a-z0-9-]{0,60}$/);
const title = z.string().trim().min(1).max(256), body = z.string().min(1);
const pr = z.int().positive();
export const RepairAction = z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('issue'), title, body, labels: z.array(title).min(1) }).strict(),
    z.object({ kind: z.literal('push'), branch, head: sha, force: z.literal(false) }).strict(),
    z.object({ kind: z.literal('draft'), branch, base: z.literal('main'), head: sha, title, body, draft: z.literal(true) }).strict(),
    z.object({ kind: z.literal('ready'), pr, head: sha, ready: z.literal(true) }).strict(),
    z.object({ kind: z.literal('merge'), pr, head: sha, method: z.literal('merge') }).strict(),
]);
export type RepairAction = z.infer<typeof RepairAction>;
const adapters = {
    issue: ['github-issue-create', 'rest-create-issue'], push: ['git-push', 'git-push'],
    draft: ['github-pr-create', 'rest-create-pull'], ready: ['github-pr-ready', 'cli-pr-ready'],
    merge: ['github-merge', 'rest-merge-pull'],
} as const satisfies Record<RepairAction['kind'], readonly [string, WriteMutation]>;

/** Only deterministic transports choose adapters. A worker cannot supply an arbitrary target. */
export function repairAction(input: RepairAction) {
    const payload = RepairAction.parse(input);
    const [operation, mutation] = adapters[payload.kind];
    const route = routeOf({ provider: 'github' }, operation);
    if (route?.mutation !== mutation || route.operation !== MUTATIONS[mutation].operation)
        throw Error('Unrecognized repair adapter');
    const target = 'pr' in payload ? 'https://github.com/' + OFFICE_REPOSITORY + '/pull/' + payload.pr :
        payload.kind === 'push' ? OFFICE_REPOSITORY + ':' + payload.branch : OFFICE_REPOSITORY;
    return { operation, target, payload, route };
}
