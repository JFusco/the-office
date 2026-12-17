import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const job = { id: 'delivery', key: 'GH-5', status: 'completed', requestedAt: iso(-30000), updatedAt: iso(-1) };
const incidentId = hash(1, 'demo', 'example/app', 'delivery', job.id);
const ref = hash(incidentId, 'shared');
const attempt = (outcome: string, findings: { id: string; status: string }[] = []) => ({ outcome, findings });
const passes = Array(15).fill(attempt('passed'));
const head = 'a'.repeat(40);
const repair = {
    head, branch: 'candidate', repairCycle: { attempts: 1 },
    ciRepairs: [{ id: 'ci', head, branch: 'candidate', phase: 'done', startedAt: job.updatedAt }],
};

async function capped(results: ReturnType<typeof attempt>[], extra = {}) {
    const workLog = results.map((_, i) => ({
        id: 'worker-' + i, requestId: job.id, ticket: job.key, status: 'completed', endedAt: iso(-20000 + i * 1000),
    }));
    const steps = results.map((result, i) => ({ stage: 'review', workerId: workLog[i].id, result }));
    const data = await projectHistory({ jobs: [{ ...job, ...extra, steps }], workLog });
    expect(data.coverage).toMatchObject({ limited: true, incomplete: false, excluded: 0, reasons: [] });
    expect(data.incidents).toHaveLength(1);
    expect(data.incidents[0].members).toHaveLength(16);
    return data.incidents[0].members;
}

it('keeps a failed step alongside the newer job repair at the member cap', async () => {
    const members = await capped([attempt('failed'), ...passes], repair);
    expect(members.map(row => row.status)).toEqual(['repair', ...Array(14).fill('passed'), 'failed']);
    expect(members.at(-1)).toMatchObject({ at: iso(-20000), fallback: false });
});

it.each(['fixed', 'verified'])('keeps the opening that supports a %s report at the member cap', async status => {
    const members = await capped([
        attempt('passed', [{ id: 'shared', status: 'open' }]), ...passes, attempt('passed', [{ id: 'shared', status }]),
    ]);
    expect(members[0]).toMatchObject({ status: 'repair', findings: [{ ref, status }] });
    expect(members.at(-1)).toMatchObject({ status: 'passed', findings: [{ ref, status: 'open' }] });
});

it('reserves the job stop and cycle alongside the failed step and finding pair', async () => {
    const members = await capped([
        attempt('failed'), attempt('passed', [{ id: 'shared', status: 'open' }]),
        attempt('passed', [{ id: 'shared', status: 'fixed' }]), ...passes,
    ], { status: 'blocked', ...repair });
    expect(members.slice(0, 2)).toMatchObject([{ status: 'blocked', fallback: true }, { status: 'repair', fallback: true }]);
    expect(members.slice(-3)).toMatchObject([
        { status: 'repair', findings: [{ ref, status: 'fixed' }] },
        { status: 'passed', findings: [{ ref, status: 'open' }] },
        { status: 'failed', fallback: false },
    ]);
});

const openA = { id: 'shared', status: 'open' }, openB = { id: 'second', status: 'open' };
const fixed = { ...openA, status: 'fixed' }, verified = { ...openB, status: 'verified' };
const second = hash(incidentId, openB.id);

it('keeps both links through a repair that opens the next finding', async () => {
    const members = await capped([
        attempt('passed', [openA]), attempt('passed', [fixed, openB]), ...passes.slice(1), attempt('passed', [verified]),
    ]);
    expect(members).toMatchObject([
        { at: iso(-4000), status: 'repair', findings: [{ ref: second, status: 'verified' }] },
        ...Array.from({ length: 13 }, (_, i) => ({ at: iso(-5000 - i * 1000), status: 'passed', findings: [] })),
        { at: iso(-19000), status: 'repair', findings: [{ ref, status: 'fixed' }, { ref: second, status: 'open' }] },
        { at: iso(-20000), status: 'passed', findings: [{ ref, status: 'open' }] },
    ]);
});

it('keeps only supported repairs when a chain exceeds the member limit', async () => {
    const members = await capped(Array.from({ length: 18 }, (_, i) => attempt('passed', [
        ...(i > 0 ? [{ id: 'link-' + (i - 1), status: 'fixed' }] : []),
        ...(i < 17 ? [{ id: 'link-' + i, status: 'open' }] : []),
    ])));
    expect(members.filter(row => row.status === 'repair')).toHaveLength(15);
    for (const [i, row] of members.entries()) {
        const closes = row.findings.filter(finding => finding.status === 'fixed');
        expect(closes).toHaveLength(row.status === 'repair' ? 1 : 0);
        for (const close of closes) expect(members[i + 1]?.findings).toContainEqual({ ref: close.ref, status: 'open' });
    }
});

it.each([false, true])('keeps both repairs sharing an opening before passes with job evidence = %s', async required => {
    const results = [attempt('passed', [openA, openB]), attempt('passed', [fixed]), attempt('passed', [verified]), ...passes.slice(1)];
    if (required) results.unshift(attempt('failed'));
    const members = await capped(results, required ? { status: 'blocked', ...repair } : {});
    expect(members).toMatchObject([
        ...(required ? [{ status: 'blocked', fallback: true }, { status: 'repair', fallback: true }] : []),
        ...Array.from({ length: required ? 10 : 13 }, (_, i) => ({
            at: iso(-20000 + (results.length - 1 - i) * 1000), status: 'passed', findings: [],
        })),
        { status: 'repair', findings: [{ ref: second, status: 'verified' }] },
        { status: 'repair', findings: [{ ref, status: 'fixed' }] },
        { status: 'passed', findings: [{ ref, status: 'open' }, { ref: second, status: 'open' }] },
        ...(required ? [{ status: 'failed', fallback: false }] : []),
    ]);
});

it.each([1, 15])('orders tied maintenance evidence consistently with %i retries', async count => {
    const a = { id: 'a', checkpointId: 'c1', status: 'blocked', startedAt: iso(-2), endedAt: iso(-1), steps: [] };
    const b = { ...a, id: 'b', checkpointId: 'c2', status: 'interrupted', supersedes: [a.id] };
    const retries = Array.from({ length: count }, (_, i) => ({ ...a, id: 'retry-' + i, checkpointId: b.checkpointId, status: 'completed' }));
    const runs = [a, b, ...retries];
    const data = await projectHistory({ runs });
    expect(await projectHistory({ runs: [...runs].reverse() })).toEqual(data);
    expect(data.coverage).toMatchObject({ limited: count === 15, incomplete: false, excluded: 0 });
    expect(data.incidents).toMatchObject([{ incidentId: hash(1, 'demo', 'example/app', 'maintenance', 'checkpoint/c1') }]);
    expect(data.incidents[0].members).toHaveLength(Math.min(16, runs.length));
    expect(data.incidents[0].members.map(row => row.status)).toEqual(expect.arrayContaining(['blocked', 'interrupted', 'passed']));
});
