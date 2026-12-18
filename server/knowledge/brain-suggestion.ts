import { z } from 'zod';
import { learningDigest } from './digest';
import type { Store } from '../store/store';
import type { RetrospectivePacket } from './retrospective-facts';
import { RetrospectiveResultSchema } from './retrospective-result';

// Only the isolated runner supplies this capability. The ordinary response stays strict.
export const previewResult = RetrospectiveResultSchema.extend({ brainSuggestion: z.unknown().optional() });
const text = z.string().trim().min(1).max(360);
const suggestion = z.object({ evidenceId: text, practice: text, why: text, check: text }).strict();

type Origin = { project: string; repository: string; jobId: string; review: string; revision: string; evidenceId: string };
export type SuggestionSource = Origin & {
    claim: Pick<z.infer<typeof suggestion>, 'practice' | 'why' | 'check'>;
    kind: 'engineering' | 'curation' | 'private';
    proof?: Origin & { independent: boolean; expected: string; observed: string };
};
export type Suggestion = {
    key: string; project: string; review: string; date: string; revision: string;
} & ({ label: 'held' | 'covered' } | {
    label: 'Proposed practice' | 'Verified outcome'; practice: string; why: string; check: string; observed?: string;
});
export interface PrivatePreview {
    source: SuggestionSource;
    save: (row: Suggestion) => void;
}

export function prepareSuggestion(store: Store, packet: RetrospectivePacket, preview: PrivatePreview) {
    const { source } = preview, { job, trigger } = packet;
    const eligible = () => {
        const current = store.state.coordination?.jobs?.find(item => item.id === job.id);
        const closeout = current?.steps.at(-1);
        const pending = store.state.knowledge?.pending.find(item => item.id === trigger.id);
        const event = pending?.opportunities?.find(item => item.id === source.evidenceId);
        return event?.subject.kind === 'job' && event.subject.id === job.id && event.origin === 'work' &&
            event.disposition === 'accepted' && event.stage === 'validate' &&
            current?.steps.some(step => step.stage === event.stage && step.result.outcome === 'passed' &&
                step.result.commit === job.head && learningDigest(step.result) === event.digest) &&
            source.kind === 'engineering' && store.project.provider === 'github' &&
            store.project.id === source.project && store.project.repository === source.repository &&
            !store.state.paused && !store.state.draining && store.state.knowledge?.enabled &&
            job.kind === 'job' && job.id === source.jobId && trigger.kind === 'completed' &&
            current.status === 'completed' && current.detail === source.review && !!job.pr && current.pr === job.pr &&
            current.mergeCommit === job.head && job.head === source.revision && /^[a-f0-9]{40}$/.test(job.head) &&
            closeout?.stage === 'closeout' && closeout.result.outcome === 'passed' && closeout.result.commit === job.head &&
            packet.catalog[source.evidenceId]?.kind === 'learning' &&
            !packet.conversation.length && !packet.notes.length && !packet.priorReviews?.length && !packet.elsewhere?.length;
    };
    if (!eligible()) return;
    const { proof } = source;
    if (proof && (!proof.independent || !proof.expected.trim() || proof.expected !== proof.observed ||
        proof.project !== source.project || proof.repository !== source.repository || proof.jobId !== source.jobId || proof.review !== source.review ||
        proof.evidenceId !== source.evidenceId || proof.revision !== source.revision)) return;

    return (candidate: unknown) => {
        const parsed = suggestion.safeParse(candidate);
        if (!eligible() || !parsed.success || parsed.data.evidenceId !== source.evidenceId) return;
        const { practice, why, check } = parsed.data;
        // An evidence reference alone cannot authorize different wording or transfer a verified outcome.
        if (practice !== source.claim.practice || why !== source.claim.why || check !== source.claim.check) return;
        const row = { key: store.project.id + '/' + trigger.id, project: store.project.name,
            review: source.review, date: store.clock.now().toISOString().slice(0, 10), revision: job.head.slice(0, 7) };
        // A search hit alone is not a decision. Only exact coverage suppresses the sample.
        if (!packet.brain || packet.omitted.brain) return preview.save({ ...row, label: 'held' });
        if (packet.brain.notes.length) {
            const covered = packet.brain.notes.some(note => note.summary === practice);
            return preview.save({ ...row, label: covered ? 'covered' : 'held' });
        }
        preview.save({ ...row, practice, why, check, label: proof ? 'Verified outcome' : 'Proposed practice', observed: proof?.observed });
    };
}
