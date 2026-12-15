import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const original = 'a'.repeat(40), head = 'b'.repeat(40), branch = 'candidate';
const source = { id: 'ci', phase: 'done', plan: { kind: 'source' }, head: original, branch, startedAt: iso(-5000) };
const review = { stage: 'lead-pr', result: { outcome: 'passed', commit: original } };
const pending = { id: 'job', key: 'GH-4', stage: 'update-base', status: 'queued', head: original, branch,
    requestedAt: iso(-10000), updatedAt: iso(-1000), repairReason: 'ci', ciRepairs: [source], steps: [review] };
const worker = { id: 'writer', stage: 'github-update-base', status: 'completed', requestId: pending.id,
    ticket: pending.key, startedAt: iso(-4000), endedAt: iso(-2000) };
const update = { stage: 'update-base', workerId: worker.id, result: { outcome: 'passed', commit: head } };
const accepted = { ...pending, stage: 'review', head, steps: [review, update] };
const project = (job: object, workLog: object[] = [worker]) => projectHistory({ jobs: [job], workLog });

it.each(['queued', 'working'])('does not turn a source handoff into repair while update-base is %s', async status => {
    for (const steps of [[review], [review, update]]) {
        const data = await project({ ...pending, status, steps });
        expect(data.incidents).toEqual([]);
        expect(data.coverage.incomplete).toBe(true);
    }
    const completed = { ...source, id: 'published', plan: { kind: 'retry' }, startedAt: iso(-7000) };
    const mixed = await project({ ...pending, status, ciRepairs: [completed, source] });
    expect(mixed.incidents[0].members).toMatchObject([
        { status: 'passed', commit: original }, { status: 'repair', at: completed.startedAt },
    ]);
});

it('requires an ordered, accepted update of the diagnosed candidate', async () => {
    const data = await project(accepted);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'passed', commit: original }, { status: 'passed', commit: head, at: worker.endedAt },
        { status: 'repair', at: source.startedAt },
    ]);
    expect(data.coverage.incomplete).toBe(false);
    for (const change of [
        { steps: [review] }, { steps: [update, review] }, { head: 'c'.repeat(40) }, { head: original },
        { stage: 'update-base', status: 'working' }, { repairReason: 'conflicts' },
        { ciRepairs: [{ ...source, head: 'c'.repeat(40) }] }, { ciRepairs: [{ ...source, phase: 'apply' }] },
    ]) {
        expect((await project({ ...accepted, ...change })).incidents).toEqual([]);
    }
    for (const fields of [{ startedAt: iso(-7000), endedAt: iso(-6000) }, { startedAt: iso(-5001) },
        { stage: 'github-review' }, { status: 'failed' }]) {
        const invalid = await project(accepted, [{ ...worker, ...fields }]);
        expect(invalid.incidents.flatMap(row => row.members.map(m => m.status))).not.toContain('repair');
        expect(invalid.coverage.incomplete).toBe(true);
    }
});

it('binds a source repair to the preceding PR review and the new accepted commit without worker IDs', async () => {
    const steps = [review, { stage: update.stage, result: update.result }];
    const data = await project({ ...accepted, steps }, []);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'passed', commit: original }, { status: 'passed', commit: head },
        { status: 'repair', at: source.startedAt },
    ]);
    expect(data.coverage.incomplete).toBe(false);
    const other = { ...review, result: { ...review.result, commit: 'c'.repeat(40) } };
    const unrelated = await project({ ...accepted, steps: [review, other, steps[1]] }, []);
    expect(unrelated.incidents).toEqual([]);
    expect(unrelated.coverage.incomplete).toBe(true);
});

it.each(['retry', 'pr-metadata', 'commit-messages'])('retains completed %s repairs without a source writer', async kind => {
    const replacement = kind === 'commit-messages' ? { repairedHead: head } : {};
    const record = { ...source, ...replacement, plan: { kind } };
    const job = { ...pending, status: 'watching', stage: 'lead-pr', head: record.repairedHead ?? original, ciRepairs: [record] };
    const data = await project(job, []);
    expect(data.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: source.startedAt }]);
    expect(data.coverage.incomplete).toBe(false);
});

it.each(['queued', 'working'])('retains a proven update while the next candidate is %s', async status => {
    const again = { ...source, id: 'second', head, startedAt: iso(-1100) };
    const result = { outcome: 'passed', commit: head };
    const results = [{ stage: 'review', result }, { stage: 'lead-pr', result }];
    const job = { ...accepted, status, stage: 'update-base', ciRepairs: [source, again] };
    const data = await project({ ...job, steps: [...accepted.steps, ...results] });
    expect(data.incidents.flatMap(i => i.members).filter(m => m.status === 'repair'))
        .toMatchObject([{ at: source.startedAt }]);
    expect(data.coverage.incomplete).toBe(true);
    for (const commit of [original, 'c'.repeat(40)]) {
        const steps = [...accepted.steps, { stage: 'review', result: { ...result, commit } }];
        expect((await project({ ...job, steps })).incidents).toEqual([]);
    }
});

it('does not reuse an earlier lead review when the intervening review fails worker validation', async () => {
    const row = { ...worker, id: 'wrong', stage: 'github-implement', endedAt: iso(-6000), startedAt: iso(-7000) };
    const intervening = { stage: 'lead-pr', workerId: row.id, result: { outcome: 'passed', commit: 'c'.repeat(40) } };
    const data = await project({ ...accepted, steps: [review, intervening, update] }, [worker, row]);
    expect(data.incidents).toEqual([]);
    expect(data.coverage.incomplete).toBe(true);
});

it.each(['blocked', 'unknown', 'commit-messages', null])('rejects an unproven explicit diagnosis %s', async kind => {
    const job = { ...pending, stage: 'lead-pr', ciRepairs: [{...source, plan: kind ? { kind } : null }] };
    const data = await project(job, []);
    expect(data.incidents).toEqual([]);
    expect(data.coverage.incomplete).toBe(true);
    const historical = await project({ ...job, ciRepairs: [{ ...source, plan: undefined }] }, []);
    expect(historical.incidents[0].members.at(-1)).toMatchObject({status:'repair'});
});
