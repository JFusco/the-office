import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const at = new Date(now - 5000).toISOString();
const job = { id: 'job', key: 'GH-4', status: 'completed', requestedAt: at };
const worker = { id: 'worker', ticket: job.key, requestId: job.id, status: 'completed', endedAt: at };
const failure = { stage: 'review', result: { outcome: 'failed', findings: [] } };
const linked = { ...failure, workerId: worker.id };
const member = { source: 'review', status: 'failed', at, findings: [], fallback: false };
const report = (findings: unknown) => ({ stage: 'review', result: { outcome: 'passed', findings } });
const open = { id: 'finding', status: 'open' }, fixed = { ...open, status: 'fixed' };
const history = (steps: object[], workLog: object[] = [worker]) => projectHistory({ jobs: [{ ...job, steps }], workLog });

it.each(['github-implement', 'implement', 'github-lead-pr', 'github-review-other', '', null])(
    'withholds a review outcome and each side of a closure for worker stage %j', async stage => {
        const log = [{ ...worker, stage }];
        const data = await history([linked, failure], log);
        expect(data.incidents[0].members).toEqual([{ ...member, fallback: true }]);
        expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
        for (const bad of [0, 1]) {
            const steps = [report([open]), report([fixed])].map((step, i) => i === bad ? { ...step, workerId: worker.id } : step);
            const result = await history(steps, log);
            expect(result.incidents).toEqual([]);
            expect(result.coverage).toMatchObject({ incomplete: true, excluded: 1 });
        }
    },
);

it.each(['github-review', 'review', undefined])('keeps a supported review closure for worker stage %s', async stage => {
    const data = await history([report([open]), { ...report([fixed]), workerId: worker.id }], [{ ...worker, stage }]);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'passed', fallback: true }, { source: 'review', status: 'repair', fallback: false },
    ]);
    expect(data.coverage.incomplete).toBe(false);
});

it.each([
    ['github-review', 'repair-diagnosis'], ['github-review', 'review-refused'], ['validation-readback', 'validate'],
    ['preparation-readback', 'prepare-pr'], ['closeout-original-readback', 'closeout-readback'],
    ['github-draft', 'conflict-readback'], ['github-implement', 'release-marker-return'],
    ['github-implement', 'release-marker-correction'],
])('recognizes a %s worker recorded as %s', async (stage, recorded) => {
    const data = await history([{ ...linked, stage: recorded }], [{ ...worker, stage }]);
    expect(data.incidents[0].members).toMatchObject([{ status: 'failed', at, fallback: false }]);
    expect(data.coverage.incomplete).toBe(false);
});

it('counts an identical attempt once and preserves separate worker and workerless outcomes', async () => {
    const repeated = await history([linked, structuredClone(linked), linked]);
    expect(repeated.incidents[0].members).toEqual([member]);
    expect(repeated.coverage.incomplete).toBe(false);
    const distinct = await history([linked, { ...linked, workerId: 'other' }, failure], [worker, { ...worker, id: 'other' }]);
    expect(distinct.incidents[0].members).toEqual([member, member, { ...member, fallback: true }]);
});

it.each([null, '', false, 0, 'missing'])('drops an unresolved link %j from outcomes and both sides of a transition', async workerId => {
    const data = await history([{ ...failure, workerId }, failure]);
    expect(data.incidents[0].members).toEqual([{ ...member, fallback: true }]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
    for (const bad of [0, 1]) {
        const steps = [report([open]), report([fixed])].map((step, i) => i === bad ? { ...step, workerId } : step);
        expect((await history(steps)).incidents).toEqual([]);
    }
});

it('rejects conflicting workers and conflicting reports without losing independent evidence', async () => {
    const duplicate = await history([linked, failure], [worker, { ...worker, ticket: 'GH-9' }]);
    expect(duplicate.incidents[0].members).toEqual([{ ...member, fallback: true }]);
    expect(duplicate.coverage.excluded).toBe(2);
    for (const [first, other] of [
        [report([open]), report([fixed])], [failure, report([open])], [failure, { ...failure, stage: 'implement' }],
    ]) {
        const steps = [first, other, first].map(step => ({ ...step, workerId: worker.id }));
        const data = await history([...steps, failure]);
        expect(data.incidents[0].members).toEqual([{ ...member, fallback: true }]);
        expect(data.coverage.incomplete).toBe(true);
    }
});

it.each([9995, 9996, 9997])('checks every possible worker reference with %i intervening steps', async count => {
    let links = 0;
    const older = { ...report([open]), get workerId() { links++; return worker.id; } };
    const steps = [older, ...Array(count).fill(report([])), linked];
    const data = await history(steps);
    // Job and log cost two, newest report and its link two, then the intervening steps.
    expect(links).toBe(0);
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, reasons: ['scan-incomplete'] });
});

it('uses a known link when only the last report’s findings cross the cutoff', async () => {
    const findings = Array(9997).fill(open);
    const data = await history([{ ...linked, result: { outcome: 'failed', findings } }]);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, reasons: ['scan-incomplete'] });
    expect(data.incidents[0].members).toEqual([member]);
});

it.each([{ findings: null }, { findings: { 0: open, length: 1 } }, { findings: [null] }])('isolates malformed findings %j from valid step outcomes', async ({ findings }) => {
    const bad = await history([{ ...failure, result: { outcome: 'failed', findings } }, report([fixed])]);
    const ref = hash(bad.incidents[0].incidentId, fixed.id);
    expect(bad.incidents[0].members).toEqual([
        { ...member, fallback: true },
        { ...member, status: 'passed', fallback: true, findings: [{ ref, status: 'fixed' }] },
    ]);
    expect(bad.coverage).toMatchObject({ incomplete: true, excluded: 1 });
    const closing = await history([report([open]), report({ 0: fixed, length: 1 })]);
    expect(closing.incidents).toEqual([]);
    expect(closing.coverage.incomplete).toBe(true);
    const valid = await history([report([open]), report([fixed])]);
    expect(valid.incidents[0].members.map(row => row.status)).toEqual(['passed', 'repair']);
});
