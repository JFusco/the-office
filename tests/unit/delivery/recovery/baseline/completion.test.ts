import { readFileSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { storeReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import { completedReviewResult } from '../../../../../server/delivery/pipeline/technical-review/completion';
import { decideTechnicalReview } from '../../../../../server/delivery/pipeline/technical-review/decide-review';
import { listReviewAttempts, readReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { TechnicalReviewResultSchema } from '../../../../../server/workers/stage-result-schema';
import { completedOutputWithProof } from '../../../../../server/workers/structured-output';
import { completedExecution } from '../../../../../server/workers/worker-completion';
import { reviewFixture } from '../technical-review/fixture';
import { checkOutcome } from './outcome';

test.each([
    ['11', 'partial result at interruption'],
    ['12', 'complete result without proof'],
    ['13', 'different bytes with identical JSON'],
    ['14', 'proof for a different native session'],
    ['15', 'valid completion with a blocked verdict'],
])('%s technical review holds for %s', async id => {
    const f = await reviewFixture({ live: true, change: result => { result.resolution = null; } });
    try {
        const { store, job, reviewClaim, attempt, completion, negative } = f;
        const issued = readReviewAttempt(store.db, store.project.id, attempt)!;
        const worker = store.state.workLog!.find(row => row.id === attempt)!;
        const dir = resolve(f.root, 'sessions', attempt);
        const proof = resolve(dir, 'execution-completion.json'), output = resolve(dir, 'result.json');
        function replace(path: string, content: string) {
            unlinkSync(path);
            storeReviewBytes(f.root, path, content);
        }
        const before = readFileSync(output, 'utf8');
        expect(completedReviewResult(store, issued, negative).result).toEqual(negative);
        const accepted = 'f'.repeat(40);
        expect(f.manifest.writer?.candidate.head).toBe(accepted);
        const steps = structuredClone(job.steps);
        if (id === '11') {
            const path = resolve(dir, 'completed-output.json');
            const read = () => completedOutputWithProof(dir, new Error('max_output_tokens'), TechnicalReviewResultSchema);
            const text = JSON.stringify(negative);
            storeReviewBytes(f.root, path, text);
            expect(read()?.result).toEqual(negative);
            replace(path, text.slice(0, -8));
            expect(read()).toBeUndefined();
            replace(output, before.slice(0, -8));
            unlinkSync(proof);
            delete worker.executionStatus;
            worker.status = 'interrupted';
        }
        if (id === '12') unlinkSync(proof);
        if (id === '13') {
            replace(output, before + '\n');
            expect(JSON.parse(readFileSync(output, 'utf8'))).toEqual(JSON.parse(before));
        }
        if (id === '14') {
            const signed = JSON.parse(readFileSync(proof, 'utf8'));
            replace(proof, JSON.stringify({ ...signed, session: 'another-session' }));
        }
        const valid = id === '15';
        const proven = completedExecution(store, worker);
        const decision = await withAssignment(reviewClaim, 'delivery', () => decideTechnicalReview(f.delivery, job, {
            attempt, claim: reviewClaim, completion, result: negative, previousWorkers: new Set(),
        }));
        const attempts = listReviewAttempts(store.db, store.project.id, job.id);
        expect(attempts[0].decision).toEqual(decision);
        expect(job.steps).toEqual(steps);
        expect(job.technicalReviewCredit).toBeUndefined();
        expect(decision.transition).toEqual({ from: 'review', to: 'review', status: 'blocked' });
        const outcome = { proven, verdict: decision.verdict, disposition: decision.disposition, reason: decision.reason,
            status: job.status, head: job.head, claims: attempts.map(row => row.claim), writes: f.remote.writes, pr: job.pr };
        const expected: typeof outcome = { proven: valid, verdict: valid ? 'blocked' : null, disposition: 'declined',
            reason: valid ? 'review-verdict-declined' : 'invalid-worker-completion', status: 'blocked', head: accepted,
            claims: [reviewClaim.id], writes: 0, pr: 0 };
        if (valid) checkOutcome(outcome, expected, 'pr', 42);
        else checkOutcome(outcome, expected, 'disposition', 'accepted');
    } finally { f.close(); }
});
