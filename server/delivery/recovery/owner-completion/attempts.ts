import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { workKey, type TicketJob } from '../../../../src/shared';
import { ownedPath, terminationObservation } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { historicalRefusal } from './historical-refusal';
import { readWriterReceipts, requireAssignedCandidate } from '../../attempts/quota/original-receipts';
import { verifiedAlertAdmissionOnlyClaim } from '../../intake/dependabot/admission-only-claim';
import { retiredStageClaim } from '../published-target/retired-claim';

const results = ['result.json', 'unaccepted-result.json', 'completed-output.json', 'execution-completion.json', 'output-error.json'];

export function originalClaims(store: Store, job: TicketJob) {
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    return store.db.prepare('SELECT id,body FROM work_claims WHERE work_key=? ORDER BY rowid').all(key) as {id: string; body: string}[];
}

/** A restart proves what happened to the checkout. Each dispatched writer must also account for its own native session. */
export function settledAttempts(store: Store, job: TicketJob, original = originalClaims(store, job)) {
    const claims: typeof original = [];
    for (const claim of original) {
        if (!verifiedAlertAdmissionOnlyClaim(store, job, claim.id)) claims.push(claim);
        else if (claims.length) throw new Error('An alert admission-only claim follows a possible writer.');
    }
    const workers = (store.state.workLog ?? []).filter(w => w.requestId === job.id || original.some(c => c.id === w.claimId));
    const restarts = job.writerRestarts ?? [];
    if (!claims.length) throw new Error('Missing original implementation claims.');
    if (workers.some(w => !claims.some(c => c.id === w.claimId)) || new Set(workers.map(w => w.id)).size !== workers.length)
        throw new Error('A worker lacks a unique original claim and session.');
    if (restarts.some(r => !workers.some(w => w.id === r.workId)))
        throw new Error('A restarted attempt lacks its original worker.');
    const missing: string[] = [];
    const attempts = claims.flatMap(({id}, index) => {
        const matched = workers.filter(w => w.claimId === id);
        const work = matched[0];
        try {
            const claim = retiredStageClaim(store, job, 'implement', id);
            if (matched.length !== 1 || work.requestId !== job.id || work.ticket !== job.key || work.stage !== 'github-implement' ||
                work.role !== 'developer' || work.lane !== 'delivery' || !['failed','interrupted'].includes(work.status) ||
                !work.endedAt || work.executionStatus || work.failure?.dispatched !== true)
                throw new Error('missing one ended original implementation worker');
            if (work.provider !== 'claude' || work.sessionId !== work.id)
                throw new Error('missing saved proof that the writer refused before using tools');
            const termination = terminationObservation(store, work);
            const dir = resolve(store.dataRoot, 'sessions', work.id);
            ownedPath(store, dir);
            const output = readdirSync(dir).find(file => results.includes(file));
            if (output) throw new Error('unaccepted writer output ' + output);
            const packet = readWriterReceipts(store, job, work, claim);
            const modern = Object.hasOwn(work, 'quotaRefusal') || Object.hasOwn(packet.assignment, 'candidate');
            let proof;
            if (modern) {
                if (work.quotaRefusal?.replaySafe !== true || work.quotaRefusal.worker !== work.id || work.quotaRefusal.project !== store.project.id)
                    throw new Error('missing saved proof that the writer refused before using tools');
                requireAssignedCandidate(job, packet.assignment.candidate);
                proof = {refusal:work.quotaRefusal, receipts:packet.hashes};
            } else {
                if (packet.assignment.scope.artifacts !== dir || packet.assignment.attempt !== index)
                    throw new Error('Historical assignment directory or attempt ordinal differs from the original worker.');
                proof = historicalRefusal(store, job, work, packet);
            }
            const saved = restarts.filter(r => r.workId === work.id);
            if (saved.length !== Number(index < claims.length - 1) || saved.some(r => r.stage !== 'implement' ||
                r.accepted !== job.candidateBase || r.abandoned !== r.accepted || r.ref))
                throw new Error('missing unchanged-base restart proof or retained abandoned work');
            return [{ worker: work.id, claim: id, session: work.sessionId, processGroup: termination.processGroupId,
                termination: termination.result, ...proof, restart: saved[0] }];
        } catch (error) {
            missing.push(`Attempt ${index + 1} of ${claims.length}: ${error instanceof Error ? error.message : String(error)} (worker ${work?.id ?? 'missing'}, claim ${id}).`);
            return [];
        }
    });
    if (missing.length) throw new Error(missing.join(' '));
    return attempts;
}
