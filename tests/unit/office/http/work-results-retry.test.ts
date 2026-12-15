import { expect, it } from 'vitest';
import type { TicketJob } from '../../../../src/shared';
import { planDeliveryRetry } from '../../../../server/delivery/attempts/plan-delivery-retry';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const head = 'a'.repeat(40), stop = iso(-240000), queuedAt = iso(-180000);
const job: TicketJob = {
    id: 'job', key: 'GH-5', stage: 'review', head, branch: 'candidate', pr: 2, prUrl: '', worktree: 'work',
    requestedAt: iso(-8 * 3600000), updatedAt: iso(-239900), status: 'blocked', stop: { kind: 'transient', at: stop },
    detail: 'quota', steps: [{ stage: 'implement', result: {
        outcome: 'passed', commit: head, branch: 'candidate', worktree: 'work', prId: 0, summary: '', blocker: '',
        findings: [], evidence: [], receipts: [], previewUrl: '', qaRunDir: '', paidRuns: 0,
    } }],
};
const project = (record: object) => projectHistory({ jobs: [record] });

function quota(since: string) {
    const record: TicketJob = { ...job, retry: {
        stage: job.stage, head, attempts: 0, nextAt: '', exhausted: false, history: [], quota: { since },
    } };
    const decision = { job: job.id, stage: job.stage, head, stop, at: stop, state: 'pending',
        mode: 'read', reason: 'review', diagnostic: 'quota', policy: { kind: 'quota' } } as const;
    planDeliveryRetry(record, decision, new Date(stop));
    planDeliveryRetry(record, decision, new Date(queuedAt));
    return record;
}

it('keeps the original stop when a quota timer expires without queue entry', async () => {
    const expired = quota(iso(-7 * 3600000));
    expect(expired.retry).toMatchObject({ attempts: 0, nextAt: '', exhausted: true, binding: { stop } });
    expect(expired.retry!.binding!.queuedAt).toBeUndefined();
    expect(expired.retry!.binding!.claim).toBeUndefined();
    const data = await project(expired);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'passed' }, { status: 'blocked', at: job.updatedAt },
    ]);
});

it('dates entry by the quota queue time even when the previous job update predates it', async () => {
    const record = quota(stop);
    expect(record).toMatchObject({ status: 'queued', updatedAt: job.updatedAt,
        retry: { attempts: 0, nextAt: '', exhausted: false, binding: { queuedAt } } });
    expect((await project(record)).incidents).toEqual([]);
    record.status = 'working';
    expect((await project(record)).incidents).toEqual([]);
    const binding = record.retry!.binding!;
    binding.claim = 'entered';
    const data = await project(record);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'repair', at: queuedAt }, { status: 'passed', at: job.updatedAt },
    ]);
    expect(data.coverage.incomplete).toBe(false);
    for (const at of [iso(-240001), iso(1), 'bad']) {
        binding.queuedAt = at;
        const invalid = await project(record);
        expect(invalid.incidents).toEqual([]);
        expect(invalid.coverage).toMatchObject({ incomplete: true, excluded: 1 });
    }
});

it.each([
    ['review', 'read', true], ['review', undefined, true], ['review', 'board', false], ['review', 'draft', false],
    ['lead-pr', 'read', true], ['closeout', 'read', true], ['draft', 'board', true], ['draft', 'draft', true],
    ['draft', 'read', false], ['update-base', 'base-preflight', true], ['update-base', 'read', false],
    ['implement', 'board', false], ['review', 'unknown', false],
] as const)('checks the supplied retry mode for %s with %s', async (stage, mode, valid) => {
    const binding = { job: job.id, stop, stage, head, branch: job.branch, pr: job.pr, worktree: job.worktree,
        queuedAt, claim: 'entered', mode };
    const record = { ...job, status: 'working', updatedAt: iso(-60000), stage, retry: { stage, head, binding, nextAt: '' } };
    const data = await project(record);
    expect(data.incidents.flatMap(row => row.members.map(m => m.status))).toEqual(valid ? ['passed', 'repair'] : []);
    expect(data.coverage).toMatchObject({ incomplete: !valid, excluded: Number(!valid) });
});

it('keeps an entered quota claim after the stage clears the preceding stop', async () => {
    const record = quota(stop);
    record.status = 'working';
    const binding = record.retry!.binding!;
    delete record.stop;
    expect((await project(record)).incidents).toEqual([]);
    binding.claim = 'entered';
    expect((await project(record)).incidents[0]?.members[0]).toMatchObject({ status: 'repair', at: queuedAt });
    expect((await project({ ...record, stop: { at: iso(-251000) } })).incidents).toEqual([]);
    expect((await project({ ...record, status: 'queued' })).incidents).toEqual([]);
    binding.queuedAt = iso(1);
    expect((await project(record)).incidents).toEqual([]);
});

it('binds a pre-writer read retry only to the unadvanced candidate base', async () => {
    const record = quota(stop);
    const scoped = (head: string, candidateBase: string) => ({
        ...record, head, stage: 'implement', candidateBase, steps: [], status: 'working',
        retry: { ...record.retry, stage: 'implement', head, binding: {
            ...record.retry!.binding, head, stage: 'implement', mode: 'read', claim: 'entered',
        } },
    });
    expect((await project(scoped('', head))).incidents[0]?.members[0]).toMatchObject({ status: 'repair', at: queuedAt });
    for (const job of [scoped('', ''), scoped(head, head), scoped('', 'bad')])
        expect((await project(job)).incidents).toEqual([]);
});
