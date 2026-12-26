import { z } from 'zod';
import { redactEvidence } from '../incidents/redact-evidence';
import { learningDigest } from './digest';
import type { PendingRetrospective, StageResult } from '../../src/shared';
import type { Store } from '../store/store';
import type { PreviewStore } from './preview-store';
import type { RetrospectivePacket } from './retrospective-facts';
import { RetrospectiveResultSchema } from './retrospective-result';

export const suggestionInstruction = (evidenceId: string) =>
    `For brainSuggestion, use only the accepted validation summary at catalog reference ${JSON.stringify(evidenceId)}. Copy that reference into evidenceId. Return null for routine completion, unrelated checks, insufficient evidence, local workflow or private decisions. Otherwise propose one transferable engineering practice with its technical condition, rationale and a reproducible check. Use the validation terms. Exclude identifiers, private details and success claims. Keep this separate from lessons and improvements.\n`;

const restricted = /[\\/@\x00-\x1f]|https?:|www\.|\w+\.\w{2,}\b|\b(?:localhost|github|jira|office|harper|overlord|brain|project memory|outbox|project-specific|repository|repo|pm queue|board lane|slack|team policy|employee|captured activity|recall result|client|customer|internal|private|confidential|transcript|inbox|curation|catalog refresh|pull request|ticket|our|we|my|redacted|[a-f0-9]{7,}|[a-z]+-\d+)\b|#\d+|\d{3}[- .]\d{3}/iu;
const success = /\b(?:passed|verified|proved|confirmed|worked|fixed|always|guaranteed|eliminated|reduced by|improved by|succeeded|tested successfully)\b|\d+\s*%/i;
const safe = (value: string) => !restricted.test(value) && redactEvidence(value) === value;
const text = z.string().trim().min(12).max(360).refine(value => safe(value) && !success.test(value));
const suggestion = z.object({ evidenceId: z.string(), practice: text, when: text, why: text, check: text }).strict();

type Origin = { project: string; repository: string; jobId: string; review: string; revision: string; evidenceId: string };
// Codex requires a nullable field. Isolate malformed proposals from the ordinary review.
export const previewResult = RetrospectiveResultSchema.extend({
    brainSuggestion: suggestion.nullable().catch({ evidenceId: '', practice: '', when: '', why: '', check: '' }).default(null),
});

export interface PrivatePreview {
    store: PreviewStore;
    offer?: ReturnType<typeof import('./brain/harper-requests').harperOffer>;
    current?: (entry: PendingRetrospective, closeout: StageResult) => boolean;
    source: Origin & {
        kind: 'engineering' | 'curation' | 'private';
        candidate: string;
        proof?: Origin & { independent: boolean; claimDigest: string; expected: string; observed: string };
    };
}

export function prepareSuggestion(store: Store, packet: RetrospectivePacket, preview: PrivatePreview) {
    const { source, store: records } = preview, { job, trigger } = packet;
    const eligible = () => {
        const current = store.state.coordination?.jobs?.find(item => item.id === job.id);
        const closeout = current?.steps.at(-1);
        const pending = store.state.knowledge?.pending.find(item => item.id === trigger.id);
        const event = pending?.opportunities?.find(item => item.id === source.evidenceId);
        const validation = current?.steps.filter(step => step.stage === 'validate').at(-1)?.result;
        if (source.kind !== 'engineering' || !records.enabled() || !records.owns(store) ||
            store.project.id !== source.project || store.project.repository !== source.repository ||
            store.state.paused || store.state.draining || !store.state.knowledge?.enabled ||
            job.kind !== 'job' || job.id !== source.jobId || trigger.kind !== 'completed' ||
            pending?.packetDigest !== learningDigest(packet) || current?.status !== 'completed' || current.detail !== source.review || current.ciFollowupKey || !job.pr || current.pr !== job.pr ||
            current.mergeCommit !== job.head || job.head !== source.revision || !/^[a-f0-9]{40}$/.test(job.head) ||
            current.head !== source.candidate || !/^[a-f0-9]{40}$/.test(current.head) ||
            closeout?.stage !== 'closeout' || closeout.result.outcome !== 'passed' || closeout.result.commit !== job.head ||
            (preview.current && !preview.current(pending, closeout.result)) ||
            event?.subject.kind !== 'job' || event.subject.id !== job.id || event.origin !== 'work' ||
            event.disposition !== 'accepted' || event.stage !== 'validate' || packet.catalog[event.id]?.kind !== 'learning' ||
            validation?.outcome !== 'passed' || validation.commit !== current.head || learningDigest(validation) !== event.digest ||
            packet.omitted.learningEvents || packet.omitted.conversation || packet.omitted.notes || packet.omitted.learningEvidence ||
            packet.conversation.length || packet.notes.length || packet.priorReviews?.length || packet.elsewhere?.length ||
            !safe(validation.summary) || !safe(job.detail)) return;
        return validation.summary;
    };
    const summary = eligible();
    if (!summary) return;

    return (candidate: unknown) => {
        if (eligible() !== summary) return;
        const row = { key: learningDigest([source.project, trigger.id]), pr: job.pr, date: store.clock.now().toISOString(),
            revision: job.head, candidate: source.candidate, evidenceId: source.evidenceId };
        if (candidate == null) return records.save({ ...row, label: 'none' });
        const parsed = suggestion.safeParse(candidate);
        const exclude = () => records.save({ ...row, label: 'excluded' });
        if (!parsed.success || parsed.data.evidenceId !== source.evidenceId) return exclude();
        const { practice, when, why, check } = parsed.data;
        const terms = summary.toLowerCase().match(/[a-z]{4,}/g)?.filter(word => !/^(?:with|from|when|then|this|that|have|into|test|check|should|after|before)$/.test(word));
        // Compare whole terms, allowing inflections such as paginated and pagination.
        const related = (value: string) => value.toLowerCase().match(/[a-z]{4,}/g)?.some(token =>
            terms?.some(word => word === token || (word.length >= 8 && word.slice(0, 7) === token.slice(0, 7))));
        if (!related(practice) || !related(when) || !related(check)) return exclude();
        // A candidate check can motivate advice. Only a separate observation on the merge can verify the exact claim.
        const { proof } = source;
        if (proof && (!proof.independent || !proof.expected.trim() || proof.expected !== proof.observed ||
            proof.observed.length > 360 || !safe(proof.observed) || proof.claimDigest !== learningDigest({ practice, when, why, check }) ||
            proof.project !== source.project || proof.repository !== source.repository || proof.jobId !== source.jobId ||
            proof.review !== source.review || proof.evidenceId !== source.evidenceId || proof.revision !== source.revision)) return exclude();
        if (!packet.brain || packet.omitted.brain) return records.save({ ...row, label: 'held' });
        if (packet.brain.notes.length) {
            const covered = packet.brain.notes.some(note => note.summary === practice);
            return records.save({ ...row, label: covered ? 'covered' : 'held' });
        }
        const entry = { ...row, practice, when, why, check };
        const inserted = records.save({ ...entry, label: proof ? 'Verified outcome' : 'Proposed practice', observed: proof?.observed });
        if (inserted && !proof) preview.offer?.record(entry);
    };
}
