import type { Finding, StageResult, TicketJob } from '../../../../src/shared';

const ids = ['private-relative-default', 'filesystem-source-bypasses'];
const finding = (id: string, status: Finding['status']): Finding => ({ id, status, summary: id, expected: '', actual: '', attempts: 1 });

/** Brain #464's persisted stage order, with synthetic commits and the fixture's owned candidate. */
export function unpublishedSourceRepairs(job: TicketJob): TicketJob['steps'] {
    const steps: TicketJob['steps'] = [];
    const heads = ['1'.repeat(40), '2'.repeat(40), '3'.repeat(40), job.head];
    const add = (stage: string, commit: string, extra: Partial<StageResult> = {}) => {
        steps.push({ stage, result: { outcome: 'passed', summary: '', blocker: '', worktree: job.worktree, branch: job.branch,
            commit, prId: 0, paidRuns: 0, findings: [], receipts: [], evidence: [], previewUrl: '', qaRunDir: '', ...extra } });
    };
    add('implement', heads[0]);
    for (let i = 0; i < 3; i++) {
        const request: Partial<StageResult> = { outcome: 'blocked', resolution: { kind: 'source-repair', findingIds: ids, evidenceIds: ['probes'] },
            evidence: [{ id: 'probes', kind: 'review', commit: heads[i], path: '/fixture/review', environment: 'fixture', summary: '', observedAt: '', url: '' }],
            findings: [...ids.map(id => finding(id, 'open')), finding('advisory', 'open')] };
        add('review', heads[i], request);
        if (i === 2) add('repair-diagnosis', heads[i], { ...request, approach: job.approach });
        add('update-base', heads[i + 1], { paidRuns: null, findings: [...ids.map(id => finding(id, 'fixed')), finding('advisory', 'open')] });
    }
    add('review', job.head);
    add('validate', job.head);
    add('validate', job.head);
    add('draft', job.head, { prId: job.pr, evidence: [{ id: 'publish', kind: 'checks', commit: job.head, path: '/fixture/draft', environment: 'Office harness', summary: '', observedAt: '', url: '' }],
        receipts: [{ id: 'draft-pr', action: 'github-pr-publish', verified: true, uncertain: false, target: job.prUrl, detail: `PR #${job.pr} head ${job.head} read back` }] });
    add('prepare-pr', job.head, { prId: job.pr });
    return steps;
}
