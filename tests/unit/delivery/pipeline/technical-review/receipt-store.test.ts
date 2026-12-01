import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import type { TicketJob } from '../../../../../src/shared';
import { coordination } from '../../../../../server/scheduling/coordination';
import { requeueCandidateReview } from '../../../../../server/scheduling/review-transitions';
import { byteDigest, storeReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import { Store } from '../../../../../server/store/store';
import { projectById } from '../../../../../server/office/projects';
import { inspectTechnicalReviews } from '../../../../../server/delivery/pipeline/technical-review/inspect-review';
import { readReviewAttempt, recordReviewCompletion, recordReviewDecision, recordReviewManifest, startReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';

test('attempt decision rolls back with the store and reopens with exactly one original disposition', () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-technical-review-'));
    const path = resolve(root, 'office.sqlite'), project = projectById('brain');
    const store = new Store(path, project, root);
    try {
        const identity = { project: project.id, id: 'attempt', job: 'job', claim: 'claim', created_at: '2026-12-01T13:00:01Z' };
        startReviewAttempt(store.db, identity);
        const attempt = readReviewAttempt(store.db, identity.project, identity.id)!;
        const decision = { version: 1, at: identity.created_at, disposition: 'superseded', reason: 'claim-superseded',
            verdict: null, citedInputIds: [], lookupSha256: null, unresolvedWrite: false, transition: null } as const;
        const value = { ...decision, citedInputIds: [] };
        expect(() => store.transaction(() => {
            recordReviewDecision(store.db, attempt, value);
            store.state.paused = true;
            throw new Error('interruption');
        })).toThrow('interruption');
        expect(store.state.paused).toBe(false);
        expect(readReviewAttempt(store.db, identity.project, identity.id)?.decision).toBeNull();
        store.transaction(() => recordReviewDecision(store.db, attempt, value));
        expect(() => store.transaction(() => recordReviewDecision(store.db, attempt, value))).toThrow('already recorded');
        const reader = new DatabaseSync(path, { readOnly: true });
        expect(readReviewAttempt(reader, identity.project, identity.id)?.decision).toEqual(value);
        reader.close();
        expect(inspectTechnicalReviews(root, project.id, 'job')).toMatchObject({ attempts: [{
            status: 'decided', integrity: { manifest: 'unavailable' },
            decision: { disposition: 'superseded', reason: 'claim-superseded' },
        }] });
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['committed', 'result.json', 'execution-completion.json'])('reopening an original unresolved review (%s) keeps candidate recheck inactive', evidence => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-recheck-'));
    const path = resolve(root, 'office.sqlite'), project = projectById('brain');
    const original = new Store(path, project, root);
    let reopened: Store | undefined;
    try {
        original.state.coordination = coordination();
        const head = 'b'.repeat(40);
        const job = { id: 'job', stage: 'review', status: 'interrupted', head, steps: [],
            technicalReviewWriter: { candidate: { head } } } as unknown as TicketJob;
        original.state.coordination.jobs = [job];
        const dir = resolve(root, 'sessions', 'attempt');
        mkdirSync(dir, { recursive: true });
        startReviewAttempt(original.db, { project: project.id, id: 'attempt', job: job.id, claim: 'retired', created_at: '2026-12-01T13:00:01Z' });
        recordReviewManifest(original.db, project.id, 'attempt', storeReviewBytes(root, resolve(dir, 'manifest.json'), '{}'));
        const result = {
            outcome: 'passed', summary: 'Synthetic review', blocker: '', commit: head, branch: 'fixture', worktree: root, prId: 0,
            prerequisites: null, approach: null, resolution: null, paidRuns: null, previewUrl: '', qaRunDir: '', findings: [],
            evidence: [], knowledgeCitations: [], citedInputIds: [], receipts: [
                { id: 'uncertain', target: 'synthetic', action: 'write', verified: false, uncertain: true, detail: '' },
            ],
        };
        const file = resolve(dir, evidence === 'committed' ? 'result.json' : evidence);
        const envelope = JSON.stringify({ provider: 'codex', session: 'session', result });
        const bytes = evidence === 'execution-completion.json' ? JSON.stringify({
            workerId: 'attempt', session: 'session', provider: 'codex', resultSha256: byteDigest(envelope), checkpointSha256: null,
        }) : envelope;
        const proof = storeReviewBytes(root, file, bytes);
        if (evidence === 'committed')
            recordReviewCompletion(original.db, project.id, 'attempt', { provider: 'codex', session: 'session', resultSha256: proof.sha256 });
        original.save();
        reopened = new Store(path, project, root);
        const current = reopened.state.coordination!.jobs![0];
        const recheck = () => requeueCandidateReview(current, reopened);
        expect(recheck).toThrow(evidence === 'committed' ? 'undecided technical review reported an unresolved write' : 'staged completion evidence');
        if (evidence !== 'committed') {
            const attempt = readReviewAttempt(reopened.db, project.id, 'attempt')!;
            expect(attempt.completion).toBeNull();
            reopened.transaction(() => recordReviewDecision(reopened!.db, attempt, {
                version: 1, at: attempt.created_at, disposition: 'declined', reason: 'worker-completion-unavailable',
                verdict: null, citedInputIds: [], lookupSha256: null, unresolvedWrite: false, transition: null,
            }));
            expect(recheck).toThrow('staged completion evidence');
        }
        expect(readFileSync(file, 'utf8')).toBe(bytes);
        expect(current.status).toBe('interrupted');
        expect(current.steps).toHaveLength(0);
    } finally {
        reopened?.close();
        original.close();
        rmSync(root, { recursive: true, force: true });
    }
});
