import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { onlyMetadataAdvisories } from '../publication/metadata-advisories';
import { publishedStep } from '../publication/published-step';
import type { TicketJob, Finding } from '../../../src/shared';

/**
 * A supervised draft may preserve an advisory across multiple integrations. It may never
 * settle one. Require positive provenance for each note and preserve it in fresh readiness.
 */
export function reviewedDescription(job: TicketJob, companions: Finding[], authoredHead?: string) {
    const review = job.steps.at(-1)?.result;
    if (!job.parked?.published || !review || review.commit !== job.head || review.prId !== job.pr ||
        review.branch !== job.branch || review.worktree !== job.worktree || review.resolution ||
        !['blocked', 'failed'].includes(review.outcome) || !onlyMetadataAdvisories(job, companions)) return false;
    const before = job.steps.slice(0, -1);
    const latest = before.map(step => publishedStep(job, step, job.head)).lastIndexOf(true);
    if (latest < 0 || !before.slice(latest + 1).some(({ stage, result }) =>
        stage === 'prepare-pr' && result.commit === job.head && result.prId === job.pr && result.outcome === 'passed')) return false;
    if (authoredHead && !before.slice(0, latest).some(step => publishedStep(job, step, authoredHead))) return false;
    return companions.every(({ id }) => {
        let sourced = false;
        for (const { stage, result } of before) {
            const matches = result.findings.filter(f => f.id === id);
            if (!matches.length) continue;
            if (matches.length !== 1 || matches[0].status !== 'open' || matches[0].advisory !== true) return false;
            if (result.outcome === 'passed' && result.branch === job.branch && result.worktree === job.worktree &&
                !hasUncertainEffects(stage, result) && (stage === 'review' || stage === 'validate' ||
                stage === 'update-base' && result.prId === job.pr &&
                result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit))) sourced = true;
        }
        return sourced;
    });
}

/** Preserve notification scope before returning cards. Native link read-back is still required after publication. */
export function assertDescriptionScope(before: string, draft: string, issue: number) {
    const mentions = (text: string) => text.toLowerCase().match(/@[a-z0-9-]+(?:\/[a-z0-9_-]+)?/g) ?? [];
    const previous = new Set<string>(mentions(before));
    if (mentions(draft).some(target => !previous.has(target)))
        throw Error('A proposed description cannot introduce new mention targets');
    const links = draft.matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\b\s*:?\s*(?:(?:https?:\/\/github\.com\/[^\s/]+\/[^\s/]+\/issues\/|[\w.-]+\/[\w.-]+#)|#)\d+/gi);
    for (const [link] of links) {
        if (!new RegExp('\\s#' + issue + '$').test(link))
            throw Error('A proposed description cannot close another issue');
    }
}
