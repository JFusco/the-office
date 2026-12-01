import { resolve } from 'node:path';
import type { TicketJob } from '../../../../src/shared';
import { ownedPath } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { TechnicalReviewResultSchema } from '../../../workers/stage-result-schema';
import { hasUncertainEffects } from '../uncertain-effects';
import { readReviewResultBytes } from './completion';
import { listReviewAttempts } from './receipt-store';

/** A retired claim leaves its original action evidence, including files staged before SQLite committed. */
export function assertTechnicalReviewRecheckSafe(store: Store, job: TicketJob) {
    if (!job.technicalReviewWriter) return;
    for (const attempt of listReviewAttempts(store.db, store.project.id, job.id)) {
        if (attempt.decision?.unresolvedWrite)
            throw new Error('The original technical review reported an unresolved write; reconcile it before further delivery');
        if (!attempt.completion) {
            const dir = resolve(store.dataRoot, 'sessions', attempt.id);
            for (const name of ['result.json', 'execution-completion.json']) {
                try { ownedPath(store, resolve(dir, name)); }
                catch (error) {
                    if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue;
                    throw error;
                }
                throw new Error('The original technical review has staged completion evidence; reconcile it before further delivery');
            }
            continue;
        }
        if (attempt.decision) continue;
        let result;
        try {
            const bytes = readReviewResultBytes(store.dataRoot, attempt.id, attempt.completion.resultSha256);
            const envelope = JSON.parse(bytes.toString('utf8'));
            if (envelope.session !== attempt.completion.session ||
                envelope.provider !== attempt.completion.provider) throw new Error('Original completion does not match');
            result = TechnicalReviewResultSchema.parse(envelope.result);
        } catch {
            throw new Error('The undecided technical review has an unverified completion; reconcile it before further delivery');
        }
        if (hasUncertainEffects('review', result))
            throw new Error('The undecided technical review reported an unresolved write; reconcile it before further delivery');
    }
}
