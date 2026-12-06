import { jiraStore, decision, ticket } from './parking/fixtures';
import { STAGE_ROLE, type Stage } from '../../../src/shared';

export const DEATH = 'codex exited null: No provider diagnostic was returned. Read the saved session before another attempt.';
export const LEGACY_BLOCKER = `Interrupted stage; external effects require reconciliation. Error: ${DEATH}`;

/**
 * A ticket whose read-only worker died. `legacy` is the record an earlier release
 * saved: an unknown write, with an uncertain receipt. Otherwise the record this release saves.
 */
export function stoppedRead(legacy = false, detail = DEATH, stage: Stage = 'understand') {
    const { store, clock } = jiraStore(), t = ticket('In Progress');
    const blocker = legacy ? `Interrupted stage; external effects require reconciliation. Error: ${detail}` : `The ${stage} worker stopped before it returned a result. It was a read and wrote nothing; the stage can be run again. Error: ${detail}`;
    Object.assign(t, { stage, activity: 'blocked', blocker, commit: '', prId: 0, stop: { kind: legacy ? 'uncertain-effect' : 'unclassified', at: '2026-10-31T19:00:00Z' } });
    t.results[stage] = decision('', { summary: blocker, blocker: '', resolution: null, commit: '', prId: 0, paidRuns: null, receipts: [{ id: 'attempt-1', action: stage, target: t.key, verified: false, uncertain: legacy, detail: 'Worker did not return a verified final result' }] });
    store.state.tickets = [t];
    const work: any = { id: 'run-1', ticket: t.key, role: STAGE_ROLE[stage], stage, status: 'failed', startedAt: '2026-10-31T18:55:00Z', endedAt: '2026-10-31T19:00:00Z', failure: { category: 'other', dispatched: true, detail } };
    store.state.workLog = [{ id: 'run-0', ticket: t.key, role: 'pm', stage: 'transition', status: 'completed', executionStatus: 'completed', startedAt: '2026-10-31T18:54:00Z', endedAt: '2026-10-31T18:55:00Z' } as any, work];
    store.state.deliveryQueue = [{ id: 'request-0', key: t.key, action: 'start-pilot', requestedAt: '2026-10-31T18:50:00Z', status: 'completed', error: '' }];
    return { store, clock, t, work };
}
