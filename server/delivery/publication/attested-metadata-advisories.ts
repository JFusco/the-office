import { acceptedConflictUpdate } from './accepted-conflict-update';
import { onlyMetadataAdvisories } from './metadata-advisories';
import { publishedStep } from './published-step';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import type { Store } from '../../store/store';
import type { Finding, StageResult, TicketJob } from '../../../src/shared';
import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';

const metadataId = 'pr-metadata';
function openAdvisory(findings: Finding[], id: string): boolean {
    const entries = findings.filter(finding => finding.id === id);
    return entries.length === 1 && entries[0].status === 'open' && entries[0].advisory === true;
}

/** Reserved metadata repair never disposes of a source advisory. Require the exact open set in each Lead verdict. */
export function retainsMetadataAdvisories(findings: Finding[], required: readonly string[]): boolean {
    return new Set(findings.map(finding => finding.id)).size === findings.length &&
        required.every(id => openAdvisory(findings, id)) &&
        findings.every(finding => finding.status !== 'open' || finding.id === metadataId || required.includes(finding.id));
}

/** The preliminary verdict and original stop must show an actual metadata blocker with no other blocking disposition. */
export function isAttestedMetadataFinding(job: TicketJob, result: StageResult, head = job.head): boolean {
    const open = result.findings.filter(finding => finding.status === 'open');
    return ['blocked', 'failed'].includes(result.outcome) && !result.resolution && result.commit === head && result.prId === job.pr &&
        result.branch === job.branch && result.worktree === job.worktree && result.evidence.some(item => item.commit === head) && !hasUncertainEffects('lead-pr', result) &&
        new Set(result.findings.map(finding => finding.id)).size === result.findings.length &&
        open.some(finding => finding.id === metadataId && finding.advisory !== true) &&
        onlyMetadataAdvisories(job, open.filter(finding => finding.id !== metadataId));
}

/** Recover only typed advisories present on the original stop and positively carried by the source and conflict writers. */
export function attestedMetadataAdvisories(store: Store, job: TicketJob, prior: PRMetadataRepair, stop: number): string[] | undefined {
    const original = job.steps[stop];
    if (original?.stage !== 'lead-pr' || !isAttestedMetadataFinding(job, original.result, original.result.commit)) return;
    const sourceIndex = job.steps.slice(0, stop).map(step => step.stage).lastIndexOf('review');
    const source = job.steps[sourceIndex];
    if (source?.result.outcome !== 'passed' || source.result.branch !== job.branch || source.result.worktree !== job.worktree ||
        hasUncertainEffects(source.stage, source.result)) return;
    const priorLeadIndex = job.steps.slice(sourceIndex + 1, prior.publishedAfterStep).map(step => step.stage === 'lead-pr' &&
        isAttestedMetadataFinding(job, step.result, prior.binding.head)).lastIndexOf(true);
    const priorLead = job.steps[sourceIndex + 1 + priorLeadIndex];
    if (priorLeadIndex < 0) return;

    const updates = job.steps.slice(sourceIndex + 1, stop).flatMap((step, offset) =>
        step.stage === 'update-base' ? [{ step, index: sourceIndex + 1 + offset }] : []);
    if (!updates.some(({ step }) => step.result.commit === prior.binding.head) || updates.at(-1)?.step.result.commit !== original.result.commit ||
        new Set(updates.map(({ step }) => step.result.commit)).size !== updates.length) return;
    for (const { step, index } of updates) {
        const checked = step.result.outcome === 'passed' && step.result.prId === job.pr && step.result.branch === job.branch &&
            step.result.worktree === job.worktree && step.result.evidence.some(item => item.kind === 'checks' && item.commit === step.result.commit) &&
            !hasUncertainEffects(step.stage, step.result) && job.decisions?.filter(decision => decision.stage === 'update-base' && decision.role === 'pm' &&
                decision.approach.plan === 'none' && decision.approach.review === 'none' && decision.approach.validation === 'developer-checks' &&
                acceptedConflictUpdate(store, job, index, decision.at)).length === 1;
        if (!checked || !job.steps.slice(index + 1, stop).some(candidate => publishedStep(job, candidate, step.result.commit))) return;
    }
    const carried = source.result.findings.map(finding => finding.id).filter(id => id !== metadataId &&
        openAdvisory(source.result.findings, id) && updates.every(({ step }) => openAdvisory(step.result.findings, id)));
    if (!retainsMetadataAdvisories(priorLead.result.findings, carried)) return;
    const ids = priorLead.result.findings.filter(finding => finding.status === 'open' && finding.id !== metadataId).map(finding => finding.id);
    if (!retainsMetadataAdvisories(original.result.findings, ids)) return;
    const chain = job.steps.slice(sourceIndex + 1, stop);
    if (chain.some(step => ['implement', 'scope-repair', 'validate'].includes(step.stage) ||
        ids.some(id => step.result.findings.some(item => item.id === id) && !openAdvisory(step.result.findings, id)))) return;
    return ids;
}
