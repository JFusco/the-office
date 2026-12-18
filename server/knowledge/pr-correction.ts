import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob } from '../../src/shared';
import type { Store } from '../store/store';
import { digest } from '../store/readback-evidence';
import { savedMetadataReview } from '../delivery/publication/metadata-review-proof';
import { dispatchedMetadataEffect } from '../delivery/publication/metadata-effect';
import { redactEvidence } from '../incidents/redact-evidence';
import { captureLearning } from './learning-events';

type Published = { number?: number; title?: string; body?: string; head?: { sha?: string }; merged_at?: string | null; merge_commit_sha?: string };

export function reviewedDescription(store: Store, job: TicketJob, result: StageResult, pr: Published, before: Set<string>) {
    if (result.outcome !== 'passed' || pr.number !== job.pr || typeof pr.title !== 'string' || typeof pr.body !== 'string') return;
    const workers = store.state.workLog?.filter(w => !before.has(w.id) && w.requestId === job.id && w.stage === 'github-lead-pr');
    if (workers?.length !== 1) return;
    return { metadataSha256: digest({ title: pr.title, body: pr.body }), metadataWorkerId: workers[0].id };
}

/** A recovery read alone cannot prove what the independent reviewer saw. */
export function reconciledDescription(job: TicketJob, result: StageResult, pr: Published, workerId: string) {
    const context = job.reviewContext, step = context && job.steps[context.step];
    if (!context?.metadataSha256 || !context.metadataWorkerId || context.metadataWorkerId !== workerId || context.head !== job.head ||
        context.step !== job.steps.length - 1 || step?.stage !== 'lead-pr' ||
        (step.workerId !== undefined && step.workerId !== workerId) ||
        pr.number !== job.pr || pr.head?.sha !== job.head || digest({ title: pr.title, body: pr.body }) !== context.metadataSha256 ||
        !isDeepStrictEqual({ prerequisites: null, ...step.result }, result)) return;
    return { metadataSha256: context.metadataSha256, metadataWorkerId: workerId };
}

function correction(store: Store, job: TicketJob, after: string, step: number) {
    const repair = job.prMetadataRepair;
    if (repair?.binding.head === job.head) {
        const b = repair.binding;
        if (b.key !== job.key || b.jobId !== job.id || b.projectId !== store.project.id || b.repository !== store.project.repository ||
            b.pr !== job.pr || b.branch !== job.branch || b.url !== job.prUrl || digest(b) !== repair.bindingSha256 ||
            digest(b.before) !== b.beforeSha256 || !savedMetadataReview(job, repair) || repair.reviewedAfterStep !== step) return;
        const first = repair.refreshHistory?.[0] ?? repair.refresh;
        if (first && digest(first.previous) !== first.previousSha256) return;
        const head = first?.previous.head ?? b.head;
        const symptom = job.steps.slice(0, repair.publishedAfterStep).reverse().find(s => s.stage === 'lead-pr' &&
            ['blocked', 'failed'].includes(s.result.outcome) && s.result.commit === head && s.result.prId === job.pr &&
            s.result.findings.some(f => f.id === 'pr-metadata' && f.status === 'open'));
        if (!symptom) return;
        const selection = repair.correction;
        if (selection) {
            if (selection.jobId !== job.id || selection.repairId !== repair.id || selection.contentSha256 !== after) return;
            return { symptom, route: 'operator-selected', before: b.beforeSha256, reference: repair.id };
        }
        const effect = dispatchedMetadataEffect(store, job, repair);
        const selected = repair.assessment?.selected;
        if (effect?.status === 'verified' && selected && digest({ title: selected.title, body: selected.body }) === after)
            return { symptom, route: 'Office publication', before: b.beforeSha256, reference: effect.id };
        return;
    }
    // Pickup proves that the card returned. Only a different reviewed and merged description proves a correction.
    const park = job.releasedParks?.slice().reverse().find(p => p.pickupReturn && p.published && p.metadata?.pr.head === job.head);
    const saved = park?.metadata, prior = saved && job.steps[saved.step];
    if (!saved?.verified || saved.step >= step || saved.pr.number !== job.pr || saved.pr.url !== job.prUrl ||
        saved.pr.branch !== job.branch || prior?.stage !== 'lead-pr' || prior.result.commit !== job.head ||
        prior.result.prId !== job.pr || digest(prior.result) !== saved.resultSha256 ||
        !prior.result.findings.some(f => f.id === 'pr-metadata' && f.status === 'open')) return;
    return { symptom: prior, route: 'changed after park, editor unknown', before: saved.pr.contentSha256, reference: saved.resultSha256 };
}

/** Called only at verified closeout. Preserve correction evidence even between two observer wakes. */
export function learnPRCorrection(store: Store, job: TicketJob, pr: Published) {
    const context = job.reviewContext;
    if (job.stage !== 'closeout' || !context?.metadataSha256 || !context.metadataWorkerId || !job.pr || !job.mergeCommit || !pr.merged_at || pr.merge_commit_sha !== job.mergeCommit ||
        pr.number !== job.pr || context.head !== job.head || pr.head?.sha !== job.head ||
        typeof pr.title !== 'string' || typeof pr.body !== 'string') return;
    const after = digest({ title: pr.title, body: pr.body }), step = job.steps[context.step];
    if (after !== context.metadataSha256 || step?.stage !== 'lead-pr' || step.result.outcome !== 'passed' ||
        (step.workerId !== undefined && step.workerId !== context.metadataWorkerId) ||
        step.result.commit !== job.head || step.result.prId !== job.pr) return;
    const findings = step.result.findings.filter(f => f.id === 'pr-metadata');
    if (findings.length !== 1 || findings[0].status !== 'verified') return;
    const change = correction(store, job, after, context.step);
    if (!change || !/^[a-f0-9]{64}$/.test(change.before) || change.before === after) return;
    const { symptom, ...provenance } = change;
    const original = symptom?.result.findings.find(f => f.id === 'pr-metadata' && f.status === 'open');
    const check = 'Compare PR claims with the final diff and current check results after every base update.';
    const proof = { ...provenance, after, pr: job.pr, merge: job.mergeCommit };
    const identity = digest(proof);
    const result = { verified: true, commit: job.head, proof: { ...proof, digest: identity }, check,
        symptom: redactEvidence(original?.actual || original?.summary || 'PR metadata correction').slice(0, 200),
        review: redactEvidence(findings[0].actual || findings[0].summary).slice(0, 200),
        outcome: 'Independent review verified the changed description and the Office confirmed closeout.' };
    captureLearning(store, { kind: 'job', id: job.id }, job.key, 'pr-correction', identity, result,
        'Verified PR correction (' + change.route + '). ' + check);
}
