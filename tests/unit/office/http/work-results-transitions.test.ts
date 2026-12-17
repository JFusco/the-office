import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const boundary = -90 * 86400000;
const job = { id: 'delivery', key: 'GH-5', status: 'completed', requestedAt: iso(boundary - 1000) };
const incidentId = hash(1, 'demo', 'example/app', 'delivery', job.id);
type Finding = { id: string; status: string };
const open = (id: string) => ({ id, status: 'open' });
const fixed = (id: string) => ({ id, status: 'fixed' });
const reported = ({ id, status }: Finding) => ({ ref: hash(incidentId, id), status });

async function reports(findings: Finding[][], expired = false) {
    const workLog = findings.map((_, i) => ({
        id: 'worker-' + i, requestId: job.id, ticket: job.key, status: 'completed',
        endedAt: iso(i === 0 && expired ? boundary - 1 : boundary + i),
    }));
    const steps = findings.map((report, i) => ({
        stage: 'review', workerId: workLog[i].id, result: { outcome: 'passed', findings: report },
    }));
    const data = await projectHistory({ jobs: [{ ...job, steps }], workLog });
    expect(data.coverage).toMatchObject({ limited: true, incomplete: expired, excluded: Number(expired), reasons: [] });
    expect(data.incidents).toHaveLength(1);
    return data.incidents[0].members;
}

it.each([true, false])('keeps both closures and the in-window opening with historical first = %s', async historicalFirst => {
    const closes = [fixed('a'), { id: 'b', status: 'verified' }];
    if (!historicalFirst) closes.reverse();
    const members = await reports([[open('a')], [open('b')], ...Array(15).fill([]), closes], true);
    expect(members).toMatchObject([
        { status: 'repair', findings: closes.map(reported) },
        ...Array(14).fill({ status: 'passed', findings: [] }),
        { at: iso(boundary + 1), status: 'passed', findings: [reported(open('b'))] },
    ]);
});

it.each([true, false])('reserves both visible pairs at the finding limit with historical first = %s', async historicalFirst => {
    const expired = Array.from({ length: 8 }, (_, i) => 'old-' + i);
    const closes = (ids: string[]) => (historicalFirst ? [...ids, 'b', 'c'] : ['b', 'c', ...ids]).map(fixed);
    const members = await reports([
        expired.map(open), [open('b')], [open('c')], ...Array(15).fill([]), closes(expired),
    ], true);
    expect(members).toMatchObject([
        { at: iso(boundary + 18), status: 'repair', findings: closes(expired.slice(0, 6)).map(reported) },
        ...Array.from({ length: 13 }, (_, i) => ({ at: iso(boundary + 17 - i), status: 'passed', findings: [] })),
        { at: iso(boundary + 2), status: 'passed', findings: [reported(open('c'))] },
        { at: iso(boundary + 1), status: 'passed', findings: [reported(open('b'))] },
    ]);
});

const orders = [['b', 'c'], ['c', 'b']];
const mixedReports = orders.flatMap(openings => orders.flatMap(closings =>
    ['fixed', 'verified'].map(status => ({ openings, closings, status })),
));

it.each(mixedReports)('keeps the first $status pair in $closings after opening $openings', async ({ openings, closings, status }) => {
    const expired = Array.from({ length: 7 }, (_, i) => 'old-' + i);
    const close = (id: string) => ({ id, status });
    const newer = Array.from({ length: 7 }, (_, i) => [open('new-' + i), close('new-' + i)]).flat();
    const members = await reports([
        expired.map(open), ...openings.map(id => [open(id)]), [...expired, ...closings].map(close),
        ...newer.map(finding => [finding]), [], [],
    ], true);
    const first = closings[0];
    expect(members).toMatchObject([
        ...newer.map((finding, i) => ({
            at: iso(boundary + 4 + i), status: finding.status === 'open' ? 'passed' : 'repair', findings: [reported(finding)],
        })).reverse(),
        { at: iso(boundary + 3), status: 'repair', findings: [...expired, first].map(close).map(reported) },
        { at: iso(boundary + 1 + openings.indexOf(first)), status: 'passed', findings: [reported(open(first))] },
    ]);
});

it('skips an oversized opening chain and removes its ref even when the opening survives as a repair', async () => {
    const newer = Array.from({ length: 6 }, (_, i) => [[open('new-' + i)], [fixed('new-' + i)]]).flat();
    const members = await reports([
        [open('x')], [open('y')], [open('z')], [fixed('x'), open('b'), fixed('y'), fixed('z')],
        [open('c')], [fixed('b'), fixed('c')], ...newer, [], [],
    ]);
    // Four slots remain. The closer fits with C, then B's report fits with X alone.
    expect(members.slice(-4)).toMatchObject([
        { at: iso(boundary + 5), status: 'repair', findings: [reported(fixed('c'))] },
        { at: iso(boundary + 4), status: 'passed', findings: [reported(open('c'))] },
        { at: iso(boundary + 3), status: 'repair', findings: [reported(fixed('x'))] },
        { at: iso(boundary), status: 'passed', findings: [reported(open('x'))] },
    ]);
});

it.each([true, false])('retains both eligible pairs past unrelated findings with A first = %s', async aFirst => {
    const noise = Array.from({ length: 8 }, (_, i) => fixed('other-' + i));
    const closes = [fixed('a'), { id: 'b', status: 'verified' }];
    if (!aFirst) closes.reverse();
    const members = await reports([
        [...noise, open('a')], [...noise, open('b')], ...Array(15).fill([]), [...noise, ...closes],
    ]);
    expect(members).toMatchObject([
        { status: 'repair', findings: [...noise.slice(0, 6), ...closes].map(reported) },
        ...Array(13).fill({ status: 'passed', findings: [] }),
        { at: iso(boundary + 1), status: 'passed', findings: [...noise.slice(0, 7), open('b')].map(reported) },
        { at: iso(boundary), status: 'passed', findings: [...noise.slice(0, 7), open('a')].map(reported) },
    ]);
});

it('keeps eight complete pairs when nine reports share an opening member', async () => {
    const ids = Array.from({ length: 9 }, (_, i) => 'item-' + i);
    const members = await reports([ids.map(open), ...ids.map(id => [fixed(id)])]);
    expect(members).toMatchObject([
        { at: iso(boundary + 9), status: 'passed', findings: [] },
        ...ids.slice(0, 8).reverse().map(id => ({ status: 'repair', findings: [reported(fixed(id))] })),
        { status: 'passed', findings: ids.slice(0, 8).map(open).map(reported) },
    ]);
});

it('retains the only closure on a report that opens eight more findings', async () => {
    const ids = Array.from({ length: 8 }, (_, i) => 'item-' + i);
    const members = await reports([[open('a')], [...ids.map(open), fixed('a')], ...ids.map(id => [fixed(id)])]);
    expect(members).toMatchObject([
        { at: iso(boundary + 9), status: 'passed', findings: [] },
        ...ids.slice(0, 7).reverse().map(id => ({ status: 'repair', findings: [reported(fixed(id))] })),
        { status: 'repair', findings: [...ids.slice(0, 7).map(open), fixed('a')].map(reported) },
        { status: 'passed', findings: [reported(open('a'))] },
    ]);
});
