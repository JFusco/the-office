import type { DependabotAdoption, TicketJob } from '../../../../src/shared';

export const majorBranch = (ref?: string) => !!ref?.startsWith('renovate/office-major-');

/** Renovate marks the verified commit independently of the branch. Neither title nor body can change the tier. */
export function majorIdentityRefusal(pull: any, commits: any[]): string {
    const marked = commits.filter(c => /^Office-Update-Type: major$/m.test(c.commit?.message ?? ''));
    if (!majorBranch(pull.head?.ref) && !marked.length) return '';
    if (!majorBranch(pull.head?.ref) || marked.length !== commits.length || commits.at(-1)?.sha !== pull.head.sha)
        return 'the Pin Courier major branch, signed marker and exact head must agree';
    return '';
}

export function majorClosed(record: DependabotAdoption, jobs: TicketJob[]) {
    return jobs.some(job => job.pr === record.pr && job.key === `GH-${record.issue}` &&
        job.status === 'completed' && job.mergeCommit && job.steps.some(step => step.stage === 'closeout' &&
            step.result.outcome === 'passed' && step.result.commit === job.mergeCommit));
}

/** Admission order is durable. An absent job, a failed repair or an unverified merge keeps the slot. */
export function majorTurn(records: DependabotAdoption[], jobs: TicketJob[], pr: number) {
    for (const record of records) {
        if (!record.majorBranch || record.bot !== 'pin-courier') continue;
        if (record.pr === pr) return true;
        if (record.status === 'refused' || record.status === 'withdrawn') continue;
        if (!majorClosed(record, jobs)) return false;
    }
    return true;
}
