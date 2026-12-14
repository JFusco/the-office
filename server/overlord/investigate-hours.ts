import { isDeepStrictEqual } from 'node:util';
import { withGitHubSource } from '../github/call-scope';
import type { Store } from '../store/store';
import { assessHours, type HoursHold } from '../time/hours-proof';
import { hoursCorrectionId } from '../time/hours-correction-readback';
import { correctHours } from '../time/hours-correction';
import { hoursApproval, hoursReports, type HoursReport } from './hours-approval';

export type HoursActions = { assess: typeof assessHours; correct: typeof correctHours };

/** Read each subject independently. Neither an incident target nor a proposal authorizes a provider write. */
export async function investigateHours(store: Store, dir: string, commit: string, read: () => string[],
    grant: ReturnType<typeof hoursApproval>, actions: HoursActions = { assess: assessHours, correct: correctHours }) {
    const projectId = store.project.id;
    const results: HoursReport[] = [];
    for (const entryId of read()) {
        const current = () => read().includes(entryId);
        const subject = { projectId, entryId };
        try {
            if (!current()) continue;
            const result = await withGitHubSource('time', async (): Promise<HoursReport> => {
                let reason: HoursHold = 'ledger-conflict';
                const proof = await actions.assess(store, entryId, undefined, code => { reason = code; });
                if (!proof || !current() || proof.projectId !== projectId || proof.entryId !== entryId)
                    return { ...subject, state: reason };
                const { publicationId, fingerprint, previousValue, attemptedValue, intendedValue, seconds, fieldUpdatedAt } = proof;
                const existing = store.getEffect(hoursCorrectionId(store, publicationId));
                if (existing?.dispatchedAt) return { ...subject, state: 'uncertain' };
                if (existing && (existing.status !== 'prepared' || !isDeepStrictEqual(existing.payload, proof)))
                    return { ...subject, state: 'held' };
                const match = grant?.value;
                if (!match || match.projectId !== projectId || match.entryId !== entryId)
                    return { ...subject, state: 'proposed', commit, publicationId, fingerprint, previousValue,
                        attemptedValue, intendedValue, seconds, fieldUpdatedAt };
                const authorized = () => current() && hoursApproval(dir, commit, store.clock.now())?.token === grant.token;
                if (match.publicationId !== publicationId || match.fingerprint !== fingerprint || !authorized())
                    return { ...subject, state: 'approval-mismatch' };
                const outcome = await actions.correct(store, { ...subject, publicationId, fingerprint }, authorized);
                return { ...subject, state: outcome.status };
            }, { project: projectId });
            results.push(...hoursReports.parse([result]));
        } catch {
            results.push(...(hoursReports.safeParse([{ ...subject, state: 'unavailable' }]).data ?? []));
        }
    }
    return results;
}
