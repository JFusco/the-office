import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const boundary = -90 * 86400000;
const job = { id: 'delivery', key: 'GH-5', status: 'completed', requestedAt: iso(boundary - 1000), updatedAt: iso(-1) };
const worker = { ticket: job.key, requestId: job.id, status: 'completed' };
const opening = { id: 'shared', status: 'open' };
const incidentId = hash(1, 'demo', 'example/app', 'delivery', job.id);
const ref = hash(incidentId, opening.id);

function transition(endedAt: string, status: string, findings = [opening]) {
    const steps = [
        { stage: 'review', workerId: 'first', result: { outcome: 'passed', findings } },
        { stage: 'review', workerId: 'last', result: { outcome: 'passed', findings: [{ id: opening.id, status }] } },
    ];
    const workLog = [{ ...worker, id: 'first', endedAt }, { ...worker, id: 'last', endedAt: iso(-1000) }];
    return projectHistory({ jobs: [{ ...job, steps }], workLog });
}

it.each(['fixed', 'verified'])('keeps a recent %s report when its opening crosses retention', async status => {
    const repair = { source: 'review', at: iso(-1000), status: 'repair', fallback: false, findings: [{ ref, status }] };
    const current = await transition(iso(boundary), status);
    expect(current.coverage).toMatchObject({ incomplete: false, excluded: 0, limited: false });
    expect(current.incidents).toMatchObject([{ incidentId, members: [
        repair, { at: iso(boundary), status: 'passed', fallback: false, findings: [{ ref, status: 'open' }] },
    ] }]);
    const expired = await transition(iso(boundary - 1), status);
    expect(expired.coverage).toMatchObject({ incomplete: true, excluded: 1, limited: false });
    expect(expired.incidents).toMatchObject([{ incidentId, at: repair.at, members: [repair] }]);
});

it.each([
    { at: iso(1), findings: [opening] },
    { at: 'malformed', findings: [opening] },
    { at: '2026-02-30T00:00:00Z', findings: [opening] },
    { at: iso(boundary - 1), findings: [{ ...opening, id: 'other' }] },
    { at: iso(boundary - 1), findings: [opening, { ...opening, status: 'fixed' }] },
])('rejects invalid or unrelated historical openings (%j)', async ({ at, findings }) => {
    const data = await transition(at, 'verified', findings);
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});
