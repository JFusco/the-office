import { afterEach, expect, test, vi } from 'vitest';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import * as checkpointRoute from '../../../../server/office/daily-checkpoint-route';
import { dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
import { admissionJournalMarker } from '../../../../server/store/admission-journal';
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

test.each(['effects', 'admissions'] as const)('imported %s use the exact export and retained import receipt', async name => {
    const f = fixture();
    const sourceRef = f.evidence.coverage[name];
    const { body } = f.store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?').get(sourceRef.id) as { body: string };
    const source = JSON.parse(body);
    if (name === 'admissions') {
        f.store.db.exec('DELETE FROM admission_journal_marker');
        f.reopen();
        await expect(f.post()).rejects.toThrow('coverage does not match the verified generation and sequence');
    }
    const event = f.store.emit('checkpoint-history-imported', source.origin, undefined, f.checkpoint().id);
    const receipt = f.archive('import-receipt', {
        kind: 'checkpoint-source-import', database: source.database, project: source.project, repository: source.repository,
        checkpointSha256: source.checkpointSha256, release: source.release,
        requestedAt: source.requestedAt, startedAt: source.startedAt, endedAt: source.endedAt,
        source: source.source, origin: source.origin, rowsSha256: source.rowsSha256,
        event: { id: event.id, sha256: canonicalDigest(event) },
        ...(name === 'admissions' && { admissionsJournal: {
            generation: admissionJournalMarker(f.store.db)!.generation, previousGeneration: source.admissionsJournal.generation,
            throughSequence: source.admissionsJournal.throughSequence,
        } }),
    });
    f.evidence.coverage[name] = f.archive('imported-source', { ...source, continuity: { kind: 'import', receipt } });
    f.authorize();
    expect((await f.post())?.status).toBe(202);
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
