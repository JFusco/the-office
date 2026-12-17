import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const at = (index: number) => new Date(now - 1000 + index).toISOString();
const pair = (id: string) => [{ id, status: 'open' }, { id, status: 'fixed' }];

it('ranks an incident by its newest pass when eight complete pairs fill the member limit', async () => {
    const job = { id: 'delivery', key: 'GH-5', status: 'completed', requestedAt: at(-1) };
    const other = { ...job, id: 'other', key: 'GH-6' };
    const proof = Array.from({ length: 8 }, (_, i) => pair('item-' + i)).flat();
    const reports = [
        ...proof.map(finding => ({ job, findings: [finding] })),
        ...pair('other').map(finding => ({ job: other, findings: [finding] })),
        { job, findings: [] },
    ];
    const workLog = reports.map(({ job }, i) => ({
        id: 'worker-' + i, requestId: job.id, ticket: job.key, status: 'completed', endedAt: at(i),
    }));
    const jobs = [other, job].map(delivery => ({
        ...delivery,
        steps: reports.flatMap(({ job, findings }, i) => job === delivery ? [{
            stage: 'review', workerId: workLog[i].id, result: { outcome: 'passed', findings },
        }] : []),
    }));
    const data = await projectHistory({ jobs, workLog });
    const incidentId = hash(1, 'demo', 'example/app', 'delivery', job.id);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: false, excluded: 0, reasons: [] });
    expect(data.incidents).toMatchObject([
        {
            incidentId, at: at(18),
            members: proof.map(({ id, status }, i) => ({
                at: at(i), status: status === 'open' ? 'passed' : 'repair',
                findings: [{ ref: hash(incidentId, id), status }],
            })).reverse(),
        },
        { incidentId: hash(1, 'demo', 'example/app', 'delivery', other.id), at: at(17) },
    ]);
});
