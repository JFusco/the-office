import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Receipt, WorkTime } from '../../src/shared';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import type { VendorReadbackFiles } from './vendor-readback-files';

const providerId = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const comment = z.object({
    id: providerId,
    issue_url: z.string().max(512),
    html_url: z.string().max(512),
    url: z.string().max(512),
    user: z.object({ id: providerId, login: z.string().min(1).max(100) }),
    body: z.string().min(1).max(65536),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export function bindOriginalComments(
    store: Store, runId: string, worker: WorkTime, files: VendorReadbackFiles,
    writes: { issue: number; body: string; target: string }[], receipts: readonly Receipt[], priorReadbacks: readonly Receipt[],
) {
    const { repository } = store.project;
    const assertCommentEvidence = (ok: unknown) => { if (!ok) throw new Error('The original comment evidence is missing or inconsistent'); };
    assertCommentEvidence(/^[\w.-]+\/[\w.-]+$/.test(repository) && writes.length === 2 && new Set(writes.map(write => write.issue)).size === 2);
    const owned = (name: string) => files.json(store.dataRoot, resolve(store.dataRoot, 'runs', runId, name)).value;
    const bound = writes.map(write => {
        const posted = comment.parse(owned(`write-comment-${write.issue}.json`));
        const readBack = comment.parse(owned(`readback-comment-${write.issue}.json`));
        const lower = Date.parse(worker.startedAt), upper = Date.parse(worker.endedAt), created = Date.parse(posted.created_at);
        const issueURL = `https://github.com/${repository}/issues/${write.issue}`;
        assertCommentEvidence(isDeepStrictEqual(posted, readBack) && posted.body === write.body && posted.html_url === write.target &&
            posted.html_url === `${issueURL}#issuecomment-${posted.id}` &&
            posted.url === `https://api.github.com/repos/${repository}/issues/comments/${posted.id}` &&
            posted.issue_url === `https://api.github.com/repos/${repository}/issues/${write.issue}` &&
            Math.floor(lower / 1000) * 1000 <= created && created <= upper && posted.created_at === posted.updated_at);
        return posted;
    });
    assertCommentEvidence(new Set(bound.map(row => row.id)).size === 2 && receipts.length === 2 && new Set(receipts.map(row => row.target)).size === receipts.length);
    for (const receipt of [...receipts, ...priorReadbacks]) {
        assertCommentEvidence(receipt.action === 'add issue evidence comment' && bound.some(row => row.html_url === receipt.target));
    }
    return bound;
}

export async function readOriginalComments(store: Store, execute: typeof command, original: ReturnType<typeof bindOriginalComments>, check: () => void) {
    const observations: string[] = [];
    for (const expected of original) {
        check();
        const body = await execute('gh', ['api', '--hostname', 'github.com', '--method', 'GET', `repos/${store.project.repository}/issues/comments/${expected.id}`], {
            cwd: store.project.repo, readOnly: true, probeGitHubQuota: false, timeout: 30000, stdoutLimit: 128 * 1024,
        });
        if (Buffer.byteLength(body) > 128 * 1024 || !isDeepStrictEqual(comment.parse(JSON.parse(body)), expected)) {
            throw new Error('GitHub did not return the original comment evidence');
        }
        observations.push(store.clock.now().toISOString());
    }
    check();
    if (observations.length !== 2) throw new Error('Both original comments must be verified');
    return [observations[0], observations[1]] satisfies [string, string];
}
