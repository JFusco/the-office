import { afterEach, expect, test, vi } from 'vitest';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import * as checkpointRoute from '../../../../server/office/daily-checkpoint-route';
import { dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
import { admissionCursor, admissionJournalHandoff, admissionJournalMarker, admissionsSince, recordAdmission, type Admission } from '../../../../server/store/admission-journal';
import { dispositionFixture } from './fixture';

const cleanups: (() => void)[] = [];
function fixture(id?: string) {
    const f = dispositionFixture(id);
    cleanups.push(f.close);
    return f;
}
afterEach(() => {
    vi.restoreAllMocks();
    cleanups.splice(0).forEach(close => close());
});

test('two bracketing events and a freshly empty Effects ledger cannot establish episode coverage', async () => {
    const f = fixture();
    f.store.db.exec('DELETE FROM checkpoint_disposition_evidence; DROP TABLE effects');
    const update = f.store.db.prepare('UPDATE events SET body=? WHERE id=?');
    for (const boundary of [f.evidence.before, f.evidence.after]) {
        const stored = f.store.db.prepare('SELECT body FROM events WHERE id=?').get(boundary.id) as { body: string };
        const event = { ...JSON.parse(stored.body), kind: 'unrelated-fixture-history', message: 'An unrelated record.', role: undefined };
        boundary.sha256 = canonicalDigest(event);
        update.run(JSON.stringify(event), boundary.id);
    }
    f.reopen();
    const retention = Object.fromEntries(Object.keys(f.evidence.coverage).map(source => [source, 'complete']));
    const { coverage: _coverage, provenance: _provenance, ...legacy } = f.evidence;
    f.store.db.prepare('UPDATE checkpoint_disposition_cases SET evidence=? WHERE id=?')
        .run(JSON.stringify({ ...legacy, retention: { ...retention, evidenceRef: 'bracketing-events' } }), f.body.caseId);
    await expect(f.post()).rejects.toThrow('provenance');
    expect(f.requests()).toHaveLength(0);
    expect(f.action().status).toBe('open');
});

function importSource(f: ReturnType<typeof fixture>, name: 'effects' | 'admissions', capturedHandoff?: { sequence: number; admissions: Admission[] }) {
    const sourceRef = f.evidence.coverage[name];
    const { body } = f.store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?').get(sourceRef.id) as { body: string };
    const source = JSON.parse(body);
    const handoff = capturedHandoff ?? (name === 'admissions' ? admissionJournalHandoff(f.store.db, source.admissionsJournal.generation) : undefined);
    const event = f.store.emit('checkpoint-history-imported', source.origin, undefined, f.checkpoint().id);
    const receipt = f.archive('import-receipt', {
        kind: 'checkpoint-source-import', database: source.database, project: source.project, repository: source.repository,
        checkpointSha256: source.checkpointSha256, release: source.release,
        requestedAt: source.requestedAt, startedAt: source.startedAt, endedAt: source.endedAt,
        source: source.source, origin: source.origin, rowsSha256: source.rowsSha256,
        event: { id: event.id, sha256: canonicalDigest(event) },
        ...(name === 'admissions' && { admissionsJournal: {
            generation: admissionJournalMarker(f.store.db)!.generation, previousGeneration: source.admissionsJournal.generation,
            throughSequence: source.admissionsJournal.throughSequence, handoffSequence: handoff!.sequence,
            handoffSha256: canonicalDigest(handoff!.admissions),
        } }),
    });
    f.evidence.coverage[name] = f.archive('imported-source', { ...source, continuity: { kind: 'import', receipt } });
    f.authorize();
}

test.each(['effects', 'admissions'] as const)('imported %s use the exact export and retained import receipt', async name => {
    const f = fixture();
    if (name === 'admissions') {
        f.store.db.exec('DELETE FROM admission_journal_marker');
        f.reopen();
        await expect(f.post()).rejects.toThrow('coverage does not match the verified generation and sequence');
    }
    importSource(f, name);
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.action().status).toBe('resolved');
});

test.each(['episode only', 'different row at the same sequence', 'complete history'])(
    'a journal import with %s is compared to the independently retained handoff',
    async transfer => {
        const f = fixture(), previous = admissionJournalMarker(f.store.db)!;
        const at = f.clock.now().toISOString();
        expect(previous.sequence).toBe(0);
        recordAdmission(f.store.db, 'effect', 'later-orphan', at);
        const prior = admissionsSince(f.store.db, 0);
        expect(prior).toEqual([{ seq: 1, kind: 'effect', ref: 'later-orphan', at }]);
        f.store.db.exec("DELETE FROM admission_journal_marker; DELETE FROM admissions; DELETE FROM sqlite_sequence WHERE name='admissions'");
        if (transfer === 'complete history') {
            const insert = f.store.db.prepare('INSERT INTO admissions(seq,kind,ref,at) VALUES(?,?,?,?)');
            insert.run(prior[0].seq, prior[0].kind, prior[0].ref, prior[0].at);
        }
        f.reopen();
        if (transfer === 'different row at the same sequence')
            recordAdmission(f.store.db, 'effect', 'replacement-effect', at);
        const current = admissionJournalMarker(f.store.db)!;
        expect(current.generation).not.toBe(previous.generation);
        expect(admissionJournalHandoff(f.store.db, previous.generation)).toEqual({
            successor: current.generation, sequence: 1, admissions: prior,
        });
        importSource(f, 'admissions');
        if (transfer === 'complete history')
            await expect(f.post()).rejects.toThrow('retained effect admission has no unique matching work record');
        if (transfer === 'episode only')
            await expect(f.post()).rejects.toThrow('restored admission journal is missing or differs from the full handoff history');
        if (transfer !== 'episode only') {
            const id = transfer === 'complete history' ? 'later-orphan' : 'replacement-effect';
            f.store.putEffect({
                id, work: { projectId: f.project.id, kind: 'delivery', id: 'independent-delivery' },
                attemptId: 'independent-attempt', operation: 'fixture-effect', target: 'fixture-target', authorization: 'fixture',
                payload: {}, expectedState: null, status: 'uncertain', createdAt: at, dispatchedAt: at, verifiedAt: '',
                receipt: null, error: '', elapsedMs: null,
            });
            if (transfer === 'different row at the same sequence')
                await expect(f.post()).rejects.toThrow('restored admission journal is missing or differs from the full handoff history');
        }
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
        if (transfer === 'complete history') {
            expect((await f.post())?.status).toBe(202);
            await f.pump();
            expect(f.action().status).toBe('resolved');
        }
    },
);

test('a journal handoff refuses ordinary admissions atomically and accepts exact restoration', async () => {
    const f = fixture(), previous = admissionJournalMarker(f.store.db)!;
    const work = { projectId: f.project.id, kind: 'delivery' as const, id: 'unrelated-work' };
    const retainedClaim = f.store.claimWork(work, 'fixture', 'before-handoff')!;
    f.store.finishClaim(retainedClaim.id, 'completed');
    const [prior] = admissionsSince(f.store.db, 0);
    const claimState = f.store.db.prepare('SELECT id,work_key,status,body FROM work_claims').all();
    f.store.db.exec('DELETE FROM admission_journal_marker');
    expect(admissionJournalMarker(f.store.db)).toBeUndefined();
    expect(() => recordAdmission(f.store.db, 'request', 'untracked-in-gap', f.clock.now().toISOString()))
        .toThrow('admission journal handoff is in progress');
    expect(() => f.store.claimWork(work, 'fixture', 'during-handoff'))
        .toThrow('admission journal handoff is in progress');
    expect(f.store.db.prepare('SELECT id,work_key,status,body FROM work_claims').all()).toEqual(claimState);
    expect(admissionsSince(f.store.db, 0)).toEqual([prior]);
    expect(admissionCursor(f.store.db)).toBe(1);

    f.store.db.exec("DELETE FROM admissions; DELETE FROM sqlite_sequence WHERE name='admissions'");
    const insert = f.store.db.prepare('INSERT INTO admissions(seq,kind,ref,at) VALUES(?,?,?,?)');
    expect(() => insert.run(prior.seq, prior.kind, 'not-the-saved-claim', prior.at)).toThrow('Only exact saved admissions can be restored');
    expect(() => recordAdmission(f.store.db, prior.kind, prior.ref, prior.at)).toThrow('admission journal handoff is in progress');
    expect(admissionsSince(f.store.db, 0)).toEqual([]);
    insert.run(prior.seq, prior.kind, prior.ref, prior.at);
    expect(admissionsSince(f.store.db, 0)).toEqual([prior]);
    expect(admissionJournalMarker(f.store.db)).toBeUndefined();
    f.reopen();
    const successor = admissionJournalMarker(f.store.db)!;
    expect(admissionJournalHandoff(f.store.db, previous.generation)).toEqual({
        successor: successor.generation, sequence: prior.seq, admissions: [prior],
    });
    importSource(f, 'admissions');
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(admissionJournalMarker(f.store.db)).toEqual({ ...successor, sequence: prior.seq + 2 });
    expect(f.action().status).toBe('resolved');
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['mark_admission_append', 'guard_admission_identity'] as const)(
    'retiring the journal after losing %s cannot certify its otherwise exact handoff',
    async missing => {
        const f = fixture(), initial = admissionJournalMarker(f.store.db)!;
        const work = { projectId: f.project.id, kind: 'delivery' as const, id: 'unrelated-work' };
        const claim = f.store.claimWork(work, 'fixture', 'before-handoff')!;
        f.store.finishClaim(claim.id, 'completed');
        const retained = admissionsSince(f.store.db, 0);
        f.store.db.exec('DROP TRIGGER mark_unguarded_admission_handoff');
        f.reopen();
        expect(f.store.db.prepare("SELECT 1 FROM sqlite_schema WHERE name='mark_unguarded_admission_handoff'").get()).toBeDefined();
        f.store.db.exec(`DROP TRIGGER ${missing}; DELETE FROM admission_journal_marker`);
        expect(f.store.db.prepare('SELECT discontinuous FROM admission_journal_handoffs WHERE generation=?').get(initial.generation))
            .toMatchObject({ discontinuous: 1 });
        f.reopen();
        expect(admissionJournalMarker(f.store.db)).toMatchObject({ sequence: 1, discontinuous: false });
        expect(admissionsSince(f.store.db, 0)).toEqual(retained);
        expect(admissionJournalHandoff(f.store.db, initial.generation)).toBeUndefined();

        importSource(f, 'admissions', { sequence: 1, admissions: retained });
        await expect(f.post()).rejects.toThrow('previous admission journal handoff cannot be verified');
        expect(f.requests()).toEqual([]);
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
    },
);

test.each([
    ['approval', 'version'], ['approval', 'evidenceRef'], ['custody', 'version'], ['custody', 'evidenceRef'],
] as const)('whitespace in the %s %s cannot authorize a disposition', async (record, field) => {
    const f = fixture();
    f[record][field] = ' \t\n ';
    f.authorize();
    await expect(f.post()).rejects.toThrow('must contain a non-whitespace character');
    expect(f.requests()).toEqual([]);
    expect(admissionsSince(f.store.db, 0)).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('nonblank authority versions and evidence references preserve the exact accepted bytes', async () => {
    const f = fixture();
    f.approval.version = '  operator approval  ';
    f.approval.evidenceRef = '  operator evidence  ';
    f.custody.version = '  custody version  ';
    f.custody.evidenceRef = '  custody evidence  ';
    f.authorize();
    expect((await f.post())?.status).toBe(202);
    f.reopen();
    expect(f.requests()[0].checkpointDisposition).toMatchObject({
        approvalVersion: f.approval.version, custodyVersion: f.custody.version,
        evidenceSha256: canonicalDigest({ approval: f.approval, custody: f.custody, evidence: f.evidence }),
    });
    await f.pump();
    expect(f.action().status).toBe('resolved');
});

test.each([
    ['missing case', 'approval, custody and retained evidence', (f: ReturnType<typeof fixture>) =>
        f.store.db.prepare('DELETE FROM checkpoint_disposition_cases').run()],
    ['expired approval', 'stale or revoked', (f: ReturnType<typeof fixture>) => {
        f.approval.expiresAt = f.clock.now().toISOString();
        f.authorize();
    }],
    ['revoked custody', 'stale or revoked', (f: ReturnType<typeof fixture>) => {
        Object.assign(f.custody, { revokedAt: f.clock.now().toISOString() });
        f.authorize();
    }],
    ['unreadable guard trace', 'changed or is missing', (f: ReturnType<typeof fixture>) =>
        f.store.db.prepare("UPDATE checkpoint_disposition_evidence SET body='{}' WHERE id=?").run(f.evidence.provenance.id)],
    ['trace naming a different original', 'does not prove this checkpoint', (f: ReturnType<typeof fixture>) => {
        const { body } = f.store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?')
            .get(f.evidence.provenance.id) as { body: string };
        f.evidence.provenance = f.archive('foreign-trace', { ...JSON.parse(body), checkpointId: 'other-original' });
        f.authorize();
    }],
    ['missing Effect coverage', 'changed or is missing', (f: ReturnType<typeof fixture>) =>
        f.store.db.prepare('DELETE FROM checkpoint_disposition_evidence WHERE id=?').run(f.evidence.coverage.effects.id)],
    ['coverage with a late source boundary', 'effects evidence does not cover', (f: ReturnType<typeof fixture>) => {
        const { body } = f.store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?')
            .get(f.evidence.coverage.effects.id) as { body: string };
        f.evidence.coverage.effects = f.archive('late-origin', { ...JSON.parse(body), openedAt: f.clock.now().toISOString() });
        f.authorize();
    }],
    ['an unreadable import', 'changed or is missing', (f: ReturnType<typeof fixture>) => {
        const { body } = f.store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?')
            .get(f.evidence.coverage.effects.id) as { body: string };
        f.evidence.coverage.effects = f.archive('unbound-import', {
            ...JSON.parse(body), continuity: { kind: 'import', receipt: { id: 'absent-import', sha256: 'b'.repeat(64) } },
        });
        f.authorize();
    }],
])('refuses %s with the same original and saved alert', async (_label, reason, arrange) => {
    const f = fixture(), original = structuredClone(f.checkpoint()), action = structuredClone(f.action());
    arrange(f);
    await expect(f.post()).rejects.toThrow(reason);
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint()).toEqual(original);
    expect(f.action()).toEqual(action);
});

test('current enrollment prevents admission with otherwise matching case evidence', async () => {
    const f = fixture('brain');
    await expect(f.post()).rejects.toThrow('ineligible for daily checkpoints');
    expect(f.requests()).toEqual([]);
    expect(f.action().status).toBe('open');
});

test('changed enrollment prevents application after the claim', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0];
    f.store.listeners.add(event => {
        if (event.kind === 'work-claimed' && event.ticket === request.id)
            vi.spyOn(checkpointRoute, 'dailyCheckpointRoute').mockReturnValue('cms');
    });
    await f.pump();
    expect(f.requests()[0].detail).toContain('ineligible for daily checkpoints');
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('a changed source witness after enqueue and reopen prevents claim, even with current approval', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    f.store.db.prepare("UPDATE checkpoint_disposition_evidence SET body='{}' WHERE id=?").run(f.evidence.coverage.claims.id);
    f.reopen();
    await expect(f.post()).rejects.toThrow('changed or is missing');
    expect(f.items().find(item => item.stage === dispositionAction)?.eligibility.state).toBe('blocked');
    await f.pump();
    expect(f.store.db.prepare('SELECT 1 FROM work_claims').all()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each(['assignment poll', 'startup', 'blocked repeat', 'interrupted repeat'])(
    'the %s path persists the alert refusal before normalization',
    async path => {
        const f = fixture();
        if (path.endsWith('repeat')) {
            f.approval.allowRepeat = true;
            f.authorize();
        }
        expect((await f.post())?.status).toBe(202);
        const request = f.requests()[0];
        if (path === 'blocked repeat') request.status = 'blocked';
        if (path === 'interrupted repeat') request.status = 'interrupted';
        f.action().maintenanceReadback = 'original-vendor';
        expect(request.checkpointDispositionRefusal).toBeUndefined();
        if (path === 'assignment poll') {
            const { coordinator } = f.entry();
            coordinator.state.enabled = true;
            vi.spyOn(coordinator, 'readAssignments').mockResolvedValue([]);
            vi.spyOn(GitHubDelivery.prototype, 'discover').mockResolvedValue(undefined);
            vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockResolvedValue(undefined);
            vi.spyOn(GitHubDelivery.prototype, 'observe').mockResolvedValue(undefined);
            const revision = f.store.state.revision;
            await coordinator.poll(f.clock.now());
            expect(coordinator.state.listener.error).toBe('');
            expect(f.store.state.revision).toBe(revision);
        } else if (path === 'startup') f.reopen();
        else f.store.emit('fixture-refresh', 'Persist a refresh for the stopped request.');
        expect(f.action().maintenanceReadback).toBeUndefined();
        expect(f.requests()[0].checkpointDispositionRefusal).toContain('alert changed');
        f.reopen();
        await expect(f.post()).rejects.toThrow('alert changed');
        await f.pump();
        expect(f.store.db.prepare('SELECT 1 FROM work_claims').all()).toEqual([]);
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
        expect(f.execute).not.toHaveBeenCalled();
    },
);
