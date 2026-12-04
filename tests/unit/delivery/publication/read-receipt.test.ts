import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { CARD_STATUS_QUERY } from '../../../../server/delivery/board/project-graphql';
import { readSavedCard, validCardRead } from '../../../../server/delivery/publication/card-read';
import { readPublication } from '../../../../server/delivery/publication/read-command';
import { withAssignment } from '../../../../server/workers/assignment-context';
import type { command } from '../../../../server/workers/process';
import type { BoardUpdate } from '../../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

function draftFixture() {
    const f = fakeGitHub();
    const job = f.candidate({ stage: 'draft' });
    const root = f.artifactRoot(job);
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'draft-worker', 'draft')!;
    const update: BoardUpdate = {
        stage: 'draft', head: job.head, project: 'board', item: 'issue-card', field: 'status', option: 'review',
        target: 'In review', at: f.store.clock.now().toISOString(), status: 'uncertain', detail: '',
    };
    return { ...f, job, root, claim, update };
}

function receipt(f: ReturnType<typeof draftFixture>, session: string, status: string) {
    const rows = f.store.db.prepare("SELECT * FROM attempts WHERE stage='publication-read'").all() as {
        id: string; ticket: string; stage: string; status: string; session: string; body: string;
    }[];
    expect(rows).toHaveLength(1);
    const [row] = rows;
    expect(row).toMatchObject({ id: expect.stringMatching(/^publication-read-[a-f0-9-]+$/), ticket: f.job.key, stage: 'publication-read', status, session });
    const files = readdirSync(f.root).filter(name => name.startsWith('publication-read-'));
    expect(files).toEqual([`${row.id}.json`]);
    const path = resolve(f.root, files[0]);
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(readFileSync(path, 'utf8')).toBe(row.body);
    return { id: row.id, proof: JSON.parse(row.body) };
}

test.each(['card', 'pr'] as const)('%s read keeps the started snapshot and session through its outcomes', async kind => {
    const f = draftFixture();
    const expectedClaim = structuredClone(f.claim);
    const expectedInput = { query: CARD_STATUS_QUERY, variables: { item: f.update.item } };
    let startedId: string | undefined;
    let calls = 0;
    const execute: typeof command = async (program, args, options) => {
        expect(program).toBe('gh');
        expect(options).toMatchObject({ cwd: f.store.project.repo, timeout: 60000, readOnly: true });
        const started = receipt(f, expectedClaim.id, 'started');
        expect(started.proof).toMatchObject({
            claim: expectedClaim, lane: 'delivery', args, program: 'gh', readOnly: true,
            repository: f.store.project.repository, jobId: f.job.id, key: f.job.key, head: f.job.head, pr: f.job.pr,
        });
        if (kind === 'card') {
            expect(args).toEqual(['api', 'graphql', '--input', '-']);
            expect(options?.input).toBe(JSON.stringify(expectedInput));
            expect(started.proof).toMatchObject({
                protocol: 'draft-card-read-v1', read: 'card-status', boundPr: 200, input: expectedInput,
                update: { stage: 'draft', head: f.job.head, project: 'board', item: 'issue-card', field: 'status', option: 'review', at: f.update.at },
            });
        } else {
            expect(args).toEqual(['api', `repos/${f.store.project.repository}/pulls/200`, '--method', 'GET']);
            expect(started.proof).toMatchObject({ protocol: 'draft-publication-read-v1', read: 'pull-request' });
        }
        if (++calls === 1) {
            startedId = started.id;
            expect(started.proof.attempts).toEqual([{ at: expect.any(String), outcome: 'started' }]);
            f.claim.work.id = 'changed-in-runner';
            f.store.finishClaim(expectedClaim.id, 'interrupted');
            throw new Error('gh: HTTP 502');
        }
        expect(started.id).toBe(startedId);
        expect(started.proof.attempts.map((attempt: { outcome: string }) => attempt.outcome)).toEqual(['http-502', 'started']);
        return '{"number":200}';
    };
    const invoke = () => kind === 'card'
        ? readSavedCard(f.store, execute, f.job, f.root, f.update, 200)
        : readPublication(f.store, execute, f.job, f.root, 'pull-request', 200);

    if (kind === 'card') await expect(withAssignment(f.claim, 'delivery', invoke)).rejects.toThrow('HTTP 502');
    else await expect(withAssignment(f.claim, 'delivery', invoke)).resolves.toEqual({ number: 200 });

    const final = receipt(f, expectedClaim.id, kind === 'card' ? 'http-502' : 'completed');
    expect(final.id).toBe(startedId);
    expect(final.proof).toMatchObject({ claim: expectedClaim, lane: 'delivery' });
    expect(final.proof.attempts.map((attempt: { outcome: string }) => attempt.outcome)).toEqual(kind === 'card' ? ['http-502'] : ['http-502', 'completed']);
    expect(calls).toBe(kind === 'card' ? 1 : 2);
});

test.each(['card', 'pr'] as const)('%s read retains an assignment that differs from the running row without binding its session', async kind => {
    const f = draftFixture();
    const presented = { ...f.claim, owner: 'different-owner' };
    const execute: typeof command = async () => {
        expect(receipt(f, '', 'started').proof).toMatchObject({ claim: presented, lane: 'delivery' });
        return JSON.stringify(kind === 'pr' ? { number: 200 } : { data: { node: {
            id: f.update.item, fieldValues: { nodes: [{ field: { id: f.update.field }, optionId: f.update.option }], pageInfo: { hasNextPage: false } },
        } } });
    };
    await withAssignment(presented, 'delivery', async () => {
        if (kind === 'card') await expect(readSavedCard(f.store, execute, f.job, f.root, f.update, 200)).resolves.toBe(f.update.option);
        else await expect(readPublication(f.store, execute, f.job, f.root, 'pull-request', 200)).resolves.toEqual({ number: 200 });
    });
    expect(receipt(f, '', 'completed').proof).toMatchObject({ claim: presented, lane: 'delivery' });
});

test('a pre-PR card receipt validates only its exact saved update and bound PR', async () => {
    const f = draftFixture();
    f.job.pr = 0;
    f.job.boardUpdates = [f.update];
    const execute: typeof command = async () => JSON.stringify({ data: { node: {
        id: f.update.item,
        fieldValues: {
            nodes: [{ field: { id: f.update.field }, optionId: f.update.option }],
            pageInfo: { hasNextPage: false },
        },
    } } });

    await expect(withAssignment(f.claim, 'delivery', () =>
        readSavedCard(f.store, execute, f.job, f.root, f.update, 200))).resolves.toBe('review');
    const { proof } = receipt(f, f.claim.id, 'completed');
    expect(proof.pr).toBe(0);
    expect(JSON.stringify(proof.update)).toBe(JSON.stringify({
        stage: 'draft', head: f.job.head, project: 'board', item: 'issue-card',
        field: 'status', option: 'review', at: f.update.at,
    }));

    f.store.finishClaim(f.claim.id, 'completed');
    const row = f.store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(f.claim.id) as { body: string };
    const claim = JSON.parse(row.body);
    f.job.pr = 200;
    expect(validCardRead(f.store, f.job, claim, proof)).toBe(true);
    expect(validCardRead(f.store, f.job, claim, { ...proof, update: { ...proof.update, option: 'progress' } })).toBe(false);
    expect(validCardRead(f.store, f.job, claim, { ...proof, update: { ...proof.update, status: 'uncertain' } })).toBe(false);
    expect(validCardRead(f.store, f.job, claim, { ...proof, boundPr: 201 })).toBe(false);
});

test('a failed initial artifact write leaves no attempt row and never executes the read', async () => {
    const f = draftFixture();
    const rootFile = resolve(f.root, 'regular-file');
    writeFileSync(rootFile, '');
    const execute = vi.fn(async () => '{}');
    await expect(withAssignment(f.claim, 'delivery', () =>
        readPublication(f.store, execute, f.job, rootFile, 'pull-request', 200))).rejects.toMatchObject({ code: 'ENOTDIR' });
    expect(execute).not.toHaveBeenCalled();
    expect(f.store.db.prepare("SELECT id FROM attempts WHERE stage='publication-read'").all()).toEqual([]);
});
