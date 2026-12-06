import { expect, test } from 'vitest';
import type { ITInvestigation } from '../../../../src/contracts/it-investigations';
import { investigationFixture } from './fixture';
import { followUpSourceResolution } from '../../../../server/it/investigations/follow-up-source-resolution';
import { investigationFollowUps } from '../../../../server/it/investigations/follow-ups';
import { investigationResolution, syncInvestigations } from '../../../../server/it/investigations/ledger';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';
import { scheduledRetrospectives } from '../../../../server/knowledge/scheduled-retrospectives';

const HEAD = 'investigation:brain:worker:stopped:other', CHILD = 'investigation:brain:worker:hop:other';
const SUBPROCESS_CHILD = 'investigation:brain:worker:hop:surviving-subprocesses';
const REQUEST = `harper-followup:investigation:${HEAD}:send-1`, RECEIPT = { kind: 'superseded', sourceId: 'hop', receipt: `follow-up:${REQUEST}` };
const failure = { category: 'other', dispatched: true, detail: 'codex exited 1: Invalid schema for response_format' };
/** The run that stopped, and the failed follow-up about its investigation that an earlier release went on to investigate. */
const stopped = (): any => ({ id: 'stopped', requestId: 'original-request', stage: 'github-implement', role: 'developer', status: 'failed', ticket: 'GH-350', startedAt: '2026-11-08T01:00:00Z', endedAt: '2026-11-08T01:10:00Z', failure });
const hop = (requestId = REQUEST): any => ({ id: 'hop', requestId, stage: 'conversation-readback', role: 'pm', status: 'failed', ticket: 'GH-350', startedAt: '2026-11-08T02:00:00Z', endedAt: '2026-11-08T02:01:00Z', failure });
const saved = (id: string, source: object, extra: object = {}): any => ({ id, source: { kind: 'worker', ticket: 'GH-350', failureKind: 'other', ...source }, status: 'blocked', attempts: 3, createdAt: '2026-11-08T02:02:00Z', updatedAt: '2026-11-08T02:05:00Z', nextAt: '', lastError: 'Investigation attempts were used up.', ...extra });
const head = (extra: object = {}) => saved(HEAD, { id: 'stopped', requestId: 'original-request', workerIds: ['stopped'] }, extra);
const child = (extra: object = {}, requestId = REQUEST) => saved(CHILD, { id: 'hop', requestId, workerIds: ['hop'] }, extra);
const batch = (id: string, subject: string): any => ({ id, jobId: subject, key: 'GH-350', source: { kind: 'investigation', id: subject }, subject: 'investigation', trigger: 'learning', createdAt: '2026-11-08T02:06:00Z', attempts: 0, nextAt: '', lastError: '', eventIds: [], opportunities: [] });

function subprocessChild(extra: Partial<ITInvestigation> = {}): ITInvestigation {
    return saved(SUBPROCESS_CHILD, { id: 'hop', requestId: REQUEST, workerIds: ['hop'], failureKind: 'surviving-subprocesses' }, extra);
}

const proposedReport = {
    summary: 'A helper stayed alive after the follow-up worker exited.',
    cause: 'process',
    evidence: [{ ref: 'artifact:hop/process-lifecycle.json', observation: 'The helper remained in the original process group.' }],
    recommendation: 'Morgan reviews the Office fix.',
    blocker: '',
    officeFix: {
        status: 'proposed',
        title: 'Wait for the follow-up helper to exit',
        changes: [{ sourceRef: 'office-source:server/workers/process.ts', change: 'Confirm that the owned helper exited before releasing the worker claim.' }],
        tests: ['An isolated worker fixture checks that the claim stays held until the helper exits.'],
        evidenceRefs: ['artifact:hop/process-lifecycle.json'],
    },
} satisfies NonNullable<ITInvestigation['report']>;

/** The follow-up records as the earlier release left them: both waiting on Morgan, before this rule could read the child. */
function recordedWhileBlocked(f: ReturnType<typeof chain>) {
    const entry = f.store.state.it!.investigations![1];
    entry.source.requestId = 'not-yet-recognised';
    reconcileBlockerFollowups(f.store);
    entry.source.requestId = REQUEST;
    expect(f.store.state.knowledge!.followups!.map(item => item.disposition)).toEqual(['needs-input', 'needs-input']);
}

function chain(entries: any[] = [head(), child()]) {
    const f = investigationFixture();
    f.store.state.workLog = [stopped(), hop()]; f.store.state.slackDeliveries = [];
    f.store.state.it!.investigations = entries;
    return f;
}

test('an investigation whose source is a failed follow-up about an investigation is kept as history; the head of the chain is not', () => {
    const f = chain(); try {
        expect(followUpSourceResolution(f.store, child())).toEqual(RECEIPT);
        expect(investigationResolution(f.store, child())).toEqual(RECEIPT);
        expect(followUpSourceResolution(f.store, head())).toBeUndefined();
        expect(investigationResolution(f.store, head())).toBeUndefined();
        // The earlier hand-off ids, which ended in a digest, share the harness-minted prefix.
        expect(followUpSourceResolution(f.store, child({}, `harper-followup:investigation:${HEAD}:566ec721`))).toMatchObject({ kind: 'superseded' });
        // A hand-off bound on the follow-up record, whatever its id.
        f.store.state.knowledge!.followups = [{ id: `investigation:${HEAD}`, source: { kind: 'investigation', id: HEAD }, handoffId: 'bound', handoffIds: ['bound'] }] as any;
        expect(followUpSourceResolution(f.store, child({}, 'bound'))).toEqual({ ...RECEIPT, receipt: 'follow-up:bound' });
    } finally { f.close(); }
});

test('a follow-up about another kind of source and a Slack source are left alone', () => {
    const f = chain(); try {
        expect(followUpSourceResolution(f.store, child({}, 'harper-followup:job:job-1:send-1'))).toBeUndefined();
        expect(followUpSourceResolution(f.store, child({}, ''))).toBeUndefined();
        expect(followUpSourceResolution(f.store, saved(CHILD, { kind: 'slack', id: 'hop', requestId: REQUEST, workerIds: [] }))).toBeUndefined();
    } finally { f.close(); }
});

test('a blocked subprocess child without a diagnosis resolves as history', () => {
    const entry = subprocessChild();
    const f = chain([head(), entry]); try {
        syncInvestigations(f.store);
        expect(entry).toMatchObject({ status: 'resolved', resolution: RECEIPT });
        expect(investigationFollowUps(f.store).map(item => item.id)).toEqual([HEAD]);
    } finally { f.close(); }
});

test.each(['blocked', 'diagnosed'] as const)('a %s subprocess child with a proposed Office fix stays with Morgan', status => {
    const entry = subprocessChild({ status, report: proposedReport });
    const f = chain([head(), entry]); try {
        syncInvestigations(f.store);
        expect(entry.status).toBe(status);
        expect(entry.resolution).toBeUndefined();
        expect(investigationFollowUps(f.store)).toContainEqual(expect.objectContaining({ id: entry.id, owner: 'Morgan' }));
    } finally { f.close(); }
});

test('the ledger closes it once, in plain words, and it is no longer listed as a follow-up; the head still is', () => {
    const f = chain(); try {
        const [first, second] = f.store.state.it!.investigations!;
        // The list is a live projection: the rule applies before the ledger's next pass saves it.
        expect(investigationFollowUps(f.store).map(item => item.id)).toEqual([HEAD]);
        expect(second.status).toBe('blocked');
        syncInvestigations(f.store);
        expect(second).toMatchObject({ status: 'resolved', resolution: RECEIPT });
        expect(first).toMatchObject({ status: 'blocked' });
        expect(first.resolution).toBeUndefined();
        expect(investigationFollowUps(f.store).map(item => item.id)).toEqual([HEAD]);
        expect(f.store.state.events.filter(event => /failed follow-up about another investigation/.test(event.message))).toHaveLength(1);
        const once = JSON.stringify(f.store.state.it!.investigations); syncInvestigations(f.store);
        expect(JSON.stringify(f.store.state.it!.investigations)).toBe(once);
    } finally { f.close(); }
});

test('nothing is learned from it: its queued batch is dropped and its follow-up record closes without a lesson', () => {
    const f = chain(); try {
        const knowledge = f.store.state.knowledge!;
        // While blocked, both follow-up records exist and, as the loop did, a batch waits for each.
        recordedWhileBlocked(f);
        knowledge.pending.push(batch('learning:child', CHILD), batch('learning:head', HEAD));
        const consumed = [...(knowledge.learningConsumed || [])];
        syncInvestigations(f.store); reconcileBlockerFollowups(f.store);
        expect(knowledge.pending.map(item => item.id)).toEqual(['learning:head']);
        expect(knowledge.learningConsumed || []).toEqual(consumed);
        const record = knowledge.followups!.find(item => item.id === `investigation:${CHILD}`)!;
        expect(record).toMatchObject({ disposition: 'superseded', nextAction: 'This concerned a failed follow-up about another investigation, which keeps its own record.' });
        expect(record.history.length).toBeGreaterThan(1);
        expect(knowledge.followups!.find(item => item.id === `investigation:${HEAD}`)).toMatchObject({ disposition: 'needs-input' });
    } finally { f.close(); }
});

test.each(['changes', 'matches'])('reconciliation drops the due child batch before IT sync when its follow-up fingerprint %s', fingerprint => {
    const f = chain(); try {
        const { store } = f, knowledge = store.state.knowledge!;
        knowledge.enabled = true;
        recordedWhileBlocked(f);
        if (fingerprint === 'matches') reconcileBlockerFollowups(store);
        knowledge.pending.push(batch('learning:child', CHILD), batch('learning:head', HEAD));
        store.save();
        const scheduled = () => scheduledRetrospectives(store, async () => { throw new Error('Unexpected retrospective run'); })
            .map(item => ({ id: item.work.id, state: item.eligibility.state }));
        expect(scheduled()).toEqual([{ id: 'learning:child', state: 'runnable' }, { id: 'learning:head', state: 'runnable' }]);
        const consumed = [...(knowledge.learningConsumed || [])];
        const record = knowledge.followups!.find(item => item.source.id === CHILD)!;
        const before = record.fingerprint;

        reconcileBlockerFollowups(store);

        expect(store.state.it!.investigations![1].status).toBe('blocked');
        expect(record.disposition).toBe('superseded');
        expect(record.fingerprint === before).toBe(fingerprint === 'matches');
        expect(knowledge.learningConsumed || []).toEqual(consumed);
        expect(knowledge.pending.map(item => item.id)).toEqual(['learning:head']);
        expect(scheduled()).toEqual([{ id: 'learning:head', state: 'runnable' }]);
        const stored = store.db.prepare("SELECT body FROM state_parts WHERE key = 'knowledge'").get();
        expect(JSON.parse(String(stored?.body)).pending).toEqual([batch('learning:head', HEAD)]);
    } finally { f.close(); }
});

test('reconciliation learns once when a working subprocess child finishes a proposed Office fix', () => {
    const entry = subprocessChild({ status: 'working' });
    const f = chain([head(), entry]); try {
        const { store } = f, knowledge = store.state.knowledge!;
        // The working observation was saved before this source was recognized as a chain child.
        entry.source.requestId = 'not-yet-recognised';
        reconcileBlockerFollowups(store);
        expect(knowledge.followups!.find(item => item.source.id === entry.id)?.disposition).toBe('unresolved');
        const recoveryLessons = () => (knowledge.learningConsumed || []).filter(id => id.startsWith(`investigation:${entry.id}:recovery:`));
        expect(recoveryLessons()).toEqual([]);

        entry.source.requestId = REQUEST;
        Object.assign(entry, { status: 'diagnosed', lastError: '', report: proposedReport });
        reconcileBlockerFollowups(store);

        expect(investigationResolution(store, entry)).toBeUndefined();
        expect(investigationFollowUps(store)).toContainEqual(expect.objectContaining({ id: entry.id, owner: 'Morgan' }));
        expect(recoveryLessons()).toHaveLength(1);
        const consumed = [...knowledge.learningConsumed!];
        reconcileBlockerFollowups(store);
        expect(knowledge.learningConsumed).toEqual(consumed);
    } finally { f.close(); }
});

test('one that the finished-work rule closes teaches nothing either, while an ordinary investigation closed the same way still does', () => {
    const f = chain(); try {
        const knowledge = f.store.state.knowledge!;
        recordedWhileBlocked(f);
        knowledge.pending.push(batch('learning:child', CHILD));
        const consumed = () => (knowledge.learningConsumed || []).filter(id => id.includes(CHILD)).length, before = consumed();
        const others = () => (knowledge.learningConsumed || []).filter(id => id.includes(HEAD)).length, ordinary = others();
        // The ticket's only delivery is retired: the finished-work rule now closes both, ahead of the follow-up rule.
        f.store.state.coordination!.jobs = [{ id: 'job-1', key: 'GH-350', status: 'cancelled', steps: [] }] as any;
        syncInvestigations(f.store); reconcileBlockerFollowups(f.store);
        const [first, second] = f.store.state.it!.investigations!;
        expect(second).toMatchObject({ status: 'resolved', resolution: { receipt: 'job:job-1:cancelled' } });
        expect(first).toMatchObject({ status: 'resolved', resolution: { receipt: 'job:job-1:cancelled' } });
        expect(knowledge.pending.some(item => item.source?.id === CHILD)).toBe(false);
        expect(consumed()).toBe(before);
        expect(others()).toBeGreaterThan(ordinary);
    } finally { f.close(); }
});
