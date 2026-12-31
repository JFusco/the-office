import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readArtifact } from '../../../store/readback-evidence';
import { stoppedAt } from '../../stopped-card/eligible';
import { pinnedPnpm } from './pinned-pnpm';
import { supplementalEnabled } from './supplemental-assignment';
import { qaProof, supplementalRuns, verifiedAttempts } from './supplemental-evidence';
import { proposalEvidence, requiredProposal } from './supplemental-files';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

/** One return per head for a verified failure before the first install could start.
 * Keep the original refusal, proposal and the existing queued reservation. */
export function installerReturn(store: Store, job: TicketJob) {
    const stop = job.stop, failure = stop?.localQA, entry = job.steps.at(-1), saved = entry?.supplementalEnvironment;
    if (!supplementalEnabled() || job.status !== 'blocked' || job.stage !== 'validate' ||
        job.stoppedCard?.stop !== stoppedAt(job) || stop?.kind !== 'local-qa' || stop.botRedo || stop.majorCheck ||
        failure?.side !== 'before' || failure.step !== 'install' || failure.outcome !== 'unavailable' ||
        failure.exit !== null || failure.signal !== null || !/^major-checks-[\w-]+\/diagnostics\/before-install\.json$/.test(failure.diagnostic) ||
        entry?.stage !== 'major-checks-refused' || !saved || saved.diagnostic !== failure.diagnostic ||
        job.steps.some(s => s.stage === 'major-installer-return' && s.result.commit === job.head)) return;
    try {
        const parent = resolve(store.dataRoot, 'ticket-work', job.id);
        const read = (name: string) => readArtifact({ dataRoot: parent }, resolve(parent, name));
        const pointer = JSON.parse(read('last-major-qa-failure.json').bytes.toString());
        const { bytes, file } = read(failure.diagnostic), log = JSON.parse(bytes.toString());
        if (pointer.diagnostic !== failure.diagnostic || pointer.digest !== file.sha256 || pointer.candidate !== log.candidate ||
            log.side !== failure.side || log.step !== failure.step || log.outcome !== failure.outcome ||
            log.head !== job.head || log.sha !== log.base || !log.terminated || log.group !== null ||
            log.exit !== null || log.signal !== null || log.stderr !== 'Pinned pnpm executable unavailable') return;
        const input = { head: job.head, base: log.base, after: log.after, candidate: log.candidate };
        const attempt = verifiedAttempts(store, job, input).at(-1);
        const worker = store.state.workLog?.filter(w => w.requestId === job.id).at(-1);
        if (!attempt || attempt.number !== saved.attempt || attempt.state !== 'queued' || attempt.claim || attempt.execution ||
            !worker || worker.id !== entry.workerId || worker.status !== 'completed' || !worker.claimId ||
            supplementalRuns(store, job, worker.claimId).state !== 'unused') return;
        const root = resolve(parent, failure.diagnostic.split('/')[0]);
        qaProof(store, job, worker, root, entry.result);
        const proposal = requiredProposal(entry.result, job.head);
        proposalEvidence(root, proposal);
        if (!isDeepStrictEqual(proposal.selection.cases, log.cases)) return;
        pinnedPnpm(log.packageManager);
        return { input, step: { stage: 'major-installer-return', workerId: worker.id, result: entry.result } };
    } catch { return; }
}
