import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const worker = { ticket: 'GH-4', requestId: 'job', stage: 'github-review' };
const opening = { ...worker, id: 'first', status: 'completed', endedAt: iso(-2000) };
const closing = { ...worker, id: 'last', status: 'failed', endedAt: iso(-1000) };
const steps = [opening, closing].map(({ id }, i) => ({
    stage: 'review', workerId: id, result: { outcome: 'passed', findings: [{ id: 'item', status: i ? 'fixed' : 'open' }] },
}));
const job = { id: worker.requestId, key: worker.ticket, status: 'completed', requestedAt: iso(-3000), steps };
const project = (fields: object) => projectHistory({ jobs: [job], workLog: [opening, { ...closing, ...fields }] });

it('requires literal acceptance to override a recorded failure on a closing report', async () => {
    const failed = await project({});
    expect(failed.incidents[0].members).toMatchObject([
        { status: 'failed', at: closing.endedAt }, { status: 'passed', at: opening.endedAt },
    ]);
    expect(failed.coverage.incomplete).toBe(false);
    for (const completionAccepted of ['false', 1, false, null, {}]) {
        const invalid = await project({ completionAccepted });
        expect(invalid.incidents).toEqual(failed.incidents);
        expect(invalid.coverage).toMatchObject({ incomplete: true, excluded: 1 });
    }
    const accepted = await project({ completionAccepted: true });
    expect(accepted.incidents[0].members).toMatchObject([
        { status: 'repair', at: closing.endedAt, findings: [{ status: 'fixed' }] },
        { status: 'passed', at: opening.endedAt, findings: [{ status: 'open' }] },
    ]);
    expect(accepted.coverage.incomplete).toBe(false);
});
