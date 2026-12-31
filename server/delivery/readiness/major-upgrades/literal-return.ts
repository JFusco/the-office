import { readdirSync } from 'node:fs';
import { stoppedAt } from '../../stopped-card/eligible';
import { literalProposal } from './literal-proposal';
import { requiredProposal } from './supplemental-files';
import { qaProof, supplementalRuns, verifiedAttempts } from './supplemental-evidence';
import { exhaustionDetail, supplementalEnabled } from './supplemental-assignment';
import type { Candidate } from './candidate';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

type Entry = TicketJob['steps'][number];

/** Only the last exhausted, never-executed proposal may use its own completed worker again. */
export function literalReturn(store: Store, job: TicketJob): Entry | undefined {
    const entry = job.steps.at(-1), attempt = job.steps.at(-2)?.supplementalQA;
    if (!supplementalEnabled() || job.stage !== 'validate' || job.status !== 'blocked' || job.stop ||
        job.stoppedCard?.stop !== stoppedAt(job) || entry?.stage !== 'major-coverage-gap' || entry.supplementalQA ||
        entry.result.commit !== job.head || attempt?.state !== 'failed' || !attempt.worker || !attempt.claim ||
        job.detail !== exhaustionDetail(attempt.number) || attempt.worker !== entry.workerId || !attempt.root || !attempt.execution || attempt.artifacts ||
        job.steps.some(s => s.stage === 'major-literal-return' && s.workerId === attempt.worker)) return;
    const raw = entry.result.evidence.find(e => e.id === 'supplemental')?.summary;
    if (!raw || !literalProposal(raw)) return;
    try {
        const worker = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-major-checks').at(-1);
        if (worker?.id !== attempt.worker || worker.status !== 'completed' || worker.claimId !== attempt.claim ||
            supplementalRuns(store, job, attempt.claim).state !== 'unused' ||
            supplementalRuns(store, job, attempt.execution).state !== 'unused') return;
        qaProof(store, job, worker, attempt.root, entry.result);
        if (readdirSync(attempt.root).some(file => file !== worker.id + '-analysis.md')) return;
        requiredProposal(entry.result, job.head);
        return { stage: 'major-literal-return', workerId: worker.id, result: entry.result };
    } catch { return; }
}

/** Keep the original claim, worker, and attempt number. Ordinary interrupted-run
 * recovery will bind the new execution claim and reopen the saved response. */
export function literalReservation(store: Store, job: TicketJob, input: Candidate) {
    const attempt = job.steps.at(-2)?.supplementalQA;
    if (!attempt || attempt.state !== 'failed' || attempt.candidate !== input.candidate ||
        verifiedAttempts(store, job, input).at(-1) !== attempt || !literalReturn(store, job))
        throw Error('The unused supplemental proposal changed');
    return attempt;
}
