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

/** A failed requalification cannot undo an earlier admission. A refusal alone proves no admission. */
export function admittedMajor(record: DependabotAdoption, jobs: TicketJob[]) {
    return !!record.majorAdmission || record.status === 'adopted' ||
        !!record.issue && jobs.some(job => job.existingPR && job.pr === record.pr && job.key === `GH-${record.issue}` &&
            job.prUrl === record.url && (!job.branch || job.branch === record.majorBranch));
}

export function holdsMajor(record: DependabotAdoption, jobs: TicketJob[]) {
    return record.bot === 'pin-courier' && !!record.majorBranch && !record.majorSettlement && record.status !== 'withdrawn' &&
        (record.status !== 'refused' || admittedMajor(record, jobs)) && !majorClosed(record, jobs);
}

/** Preserve original array order for historical admissions. A requalifying refusal acquires a new place. */
export function admitMajor(records: DependabotAdoption[], record: DependabotAdoption, head?: string, historical = record.status === 'adopted') {
    if (record.majorAdmission || !record.majorBranch || record.bot !== 'pin-courier') return;
    const courier = records.filter(r => r.bot === 'pin-courier');
    const order = historical ? courier.indexOf(record) + 1 :
        1 + Math.max(courier.length, ...courier.map(r => r.majorAdmission?.order ?? 0));
    record.majorAdmission = { order, ...(head && { head }) };
}

export function majorTurn(records: DependabotAdoption[], jobs: TicketJob[], pr: number) {
    const courier = records.filter(r => r.bot === 'pin-courier');
    const active = courier.filter(r => holdsMajor(r, jobs));
    const order = (r: DependabotAdoption) => r.majorAdmission?.order ?? courier.indexOf(r) + 1;
    const first = active.sort((a, b) => order(a) - order(b))[0];
    return !first || first.pr === pr && active.filter(r => r.pr === pr).length === 1;
}
