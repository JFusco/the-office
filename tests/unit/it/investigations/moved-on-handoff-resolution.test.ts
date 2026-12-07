import { expect, test } from 'vitest';
import type { ITInvestigation } from '../../../../src/contracts/it-investigations';
import type { BlockerFollowup } from '../../../../src/contracts/knowledge';
import type { WorkFailure } from '../../../../src/contracts/work';
import { investigationFixture } from './fixture';
import { investigationId } from '../../../../server/it/investigations/candidates';
import { movedOnHandoffResolution } from '../../../../server/it/investigations/moved-on-handoff-resolution';
import { investigationFollowUps } from '../../../../server/it/investigations/follow-ups';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';

const RECOVERY = 'project-progress';
const REQUEST = `harper-followup:recovery:${RECOVERY}:send-2`;
const ENDED_AT = '2026-11-08T02:00:00Z', MOVED_AT = '2026-11-08T02:10:00Z';
const asked = { at: '2026-11-08T01:40:00Z', disposition: 'needs-input', fingerprint: 'asked' } as const;
const retrying = { at: MOVED_AT, disposition: 'unresolved', fingerprint: 'retrying', ownerStatus: 'retrying' } as const;

/** Harper's read-only hand-off about a recovery failed and its investigation ended blocked. */
function failedHandoff(history: BlockerFollowup['history'], code?: WorkFailure['code']) {
    const f = investigationFixture();
    const failure: WorkFailure = { code, category: 'transient-read', dispatched: true, detail: 'codex read timed out' };
    f.store.state.slackDeliveries = [];
    f.store.state.workLog = [{ ...f.worker, processId: undefined, id: 'handoff', requestId: REQUEST, stage: 'conversation-readback', ticket: '',
        startedAt: '2026-11-08T01:45:00Z', endedAt: ENDED_AT, failure }];
    const knowledge = f.store.state.knowledge!, last = history.at(-1)!;
    const recoveryFollowup: BlockerFollowup = { id: `recovery:${RECOVERY}`, source: { kind: 'recovery', id: RECOVERY }, key: '',
        fingerprint: last.fingerprint, owner: 'Ellis', nextAction: '', evidence: [], createdAt: history[0].at, updatedAt: last.at,
        handoffId: REQUEST, handoffIds: [REQUEST], disposition: last.disposition, history };
    knowledge.followups = [recoveryFollowup];
    f.store.state.messages.push({ id: REQUEST, requestId: REQUEST, from: 'knowledge', to: 'pm', ticket: '', actionId: `harper:${recoveryFollowup.id}`,
        status: 'failed', body: '', createdAt: asked.at, sessionId: '', recheck: false, error: failure.detail, recipients: [], receipts: [] });
    const source: ITInvestigation['source'] = { kind: 'worker', id: 'handoff', requestId: REQUEST, ticket: '',
        failureKind: failure.code || failure.category, workerIds: ['handoff'] };
    const entry: ITInvestigation = { id: investigationId(f.store.project.id, source), source,
        status: 'blocked', attempts: 1, createdAt: '2026-11-08T02:01:00Z', updatedAt: '2026-11-08T02:03:00Z', nextAt: '', lastError: '' };
    f.store.state.it!.investigations = [entry];
    return { ...f, entry, knowledge, recoveryFollowup };
}

function queueRetrospective({ knowledge, entry }: ReturnType<typeof failedHandoff>) {
    knowledge.pending.push({ id: 'queued-investigation-lesson', jobId: entry.id, key: '', source: { kind: 'investigation', id: entry.id },
        subject: 'investigation', trigger: 'learning', createdAt: entry.updatedAt, event: { stage: 'diagnosis', head: '', steps: 0, reason: 'Investigation blocked' },
        attempts: 0, nextAt: '', lastError: '', eventIds: [], opportunities: [] });
}

test('the ledger keeps a failed hand-off as history and drops its queued retrospective when the recovery retries', () => {
    const f = failedHandoff([asked, retrying, { ...asked, at: '2026-11-08T02:30:00Z' }]); try {
        // A later return to needs-input preserves the receipt of the first departure.
        const receipt = `hand-off:${REQUEST}:${MOVED_AT}`;
        expect(movedOnHandoffResolution(f.store, f.entry)).toEqual({ kind: 'superseded', sourceId: f.recoveryFollowup.id, receipt });
        queueRetrospective(f);
        syncInvestigations(f.store);
        expect(f.entry).toMatchObject({ status: 'resolved', resolution: { receipt } });
        expect(investigationFollowUps(f.store)).toEqual([]);
        expect(f.store.state.events.filter(event => event.kind === 'it-investigation-resolved').map(event => event.message))
            .toEqual(['Earlier warning kept as history: the follow-up this hand-off was sent for has moved on. The failed hand-off was not repeated.']);
        expect(f.knowledge.learningConsumed ?? []).toEqual([]);
        expect(f.knowledge.pending).toEqual([]);
    } finally { f.close(); }
});

test("Harper's follow-up about that investigation closes with it and its queued retrospective is dropped", () => {
    const f = failedHandoff([asked]); try {
        const { knowledge, recoveryFollowup } = f;
        const about = () => knowledge.followups!.find(item => item.source.kind === 'investigation' && item.source.id === f.entry.id);
        const recoveries = f.store.state.it!.recoveries;
        recoveries[RECOVERY] = { status: 'needs-human', attempts: 3, nextAt: '', detail: 'Recovery needs input' };
        reconcileBlockerFollowups(f.store);
        expect(about()?.disposition).toBe('needs-input');
        expect(recoveryFollowup.history.at(-1)?.disposition).toBe('needs-input');
        queueRetrospective(f);

        f.advance(60_000);
        recoveries[RECOVERY].status = 'retrying';
        // One pass records the recovery's exit; the next reads it.
        reconcileBlockerFollowups(f.store); reconcileBlockerFollowups(f.store);
        expect(recoveryFollowup.history.at(-1)).toMatchObject({ disposition: 'unresolved', ownerStatus: 'retrying' });
        expect(about()).toMatchObject({ disposition: 'superseded', nextAction: 'The follow-up this hand-off was sent for has moved on; the failed hand-off was not repeated.' });
        expect(f.entry.status).toBe('blocked');
        expect(knowledge.learningConsumed ?? []).toEqual([]);
        expect(knowledge.pending).toEqual([]);
    } finally { f.close(); }
});

test.each(['needs-input', 'unresolved'] as const)('a changed fingerprint that is still %s keeps the investigation blocked', disposition => {
    // The last observation at run end decides, even when an older observation needed input.
    const f = failedHandoff([asked, { at: '2026-11-08T01:55:00Z', disposition, fingerprint: 'before-run-end' }, { at: MOVED_AT, disposition, fingerprint: 'reworded' }]); try {
        expect(movedOnHandoffResolution(f.store, f.entry)).toBeUndefined();
        syncInvestigations(f.store);
        expect(f.entry.status).toBe('blocked');
        expect(investigationFollowUps(f.store)).toMatchObject([{ id: f.entry.id, owner: 'Morgan' }]);
    } finally { f.close(); }
});

test('a departure must follow the run and belong to its bound follow-up', () => {
    const f = failedHandoff([asked, retrying]); try {
        f.store.state.workLog![0].endedAt = '2026-11-08T02:20:00Z';
        expect(movedOnHandoffResolution(f.store, f.entry)).toBeUndefined();
        f.store.state.workLog![0].endedAt = ENDED_AT;
        f.recoveryFollowup.handoffId = 'another';
        f.recoveryFollowup.handoffIds = [];
        expect(movedOnHandoffResolution(f.store, f.entry)).toBeUndefined();
    } finally { f.close(); }
});

test.each([
    { description: 'uses the moved-on receipt for a failed hand-off with surviving subprocesses', proposed: false },
    { description: 'keeps a proposed subprocess fix with Morgan after the follow-up moves on', proposed: true },
])('$description', ({ proposed }) => {
    const f = failedHandoff([asked, retrying], 'surviving-subprocesses'); try {
        if (proposed) {
            f.entry.report = { summary: 'Subprocess outlived the hand-off', cause: 'process', evidence: [], recommendation: '', blocker: '',
                officeFix: { status: 'proposed', title: 'Wait for subprocess exit', changes: [], tests: [], evidenceRefs: [] } };
        }
        syncInvestigations(f.store);
        if (proposed) {
            expect(f.entry.status).toBe('blocked');
            expect(f.entry.resolution).toBeUndefined();
            expect(investigationFollowUps(f.store)).toMatchObject([{ id: f.entry.id, owner: 'Morgan' }]);
        } else {
            expect(f.entry).toMatchObject({ status: 'resolved', resolution: { receipt: `hand-off:${REQUEST}:${MOVED_AT}` } });
            expect(investigationFollowUps(f.store)).toEqual([]);
            // The closure holds on later passes, and waits for a diagnosis when there has been none.
            syncInvestigations(f.store);
            expect(f.entry.status).toBe('resolved');
            expect(movedOnHandoffResolution(f.store, { ...f.entry, status: 'queued' })).toBeUndefined();
        }
    } finally { f.close(); }
});
