import { fakeGitHub, HEAD, BASE } from '../../support/fake-github';
import { legacyMismatch } from '../../../../../server/delivery/readiness/major-upgrades/candidate-proof';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';

export function stopped() {
    const f = fakeGitHub(5, { onDisk: true }), { store } = f, branch = 'renovate/office-major-vite-10.x';
    const job = f.candidate({ existingPR: true, pr: 200, stage: 'merge', status: 'blocked', branch, detail: legacyMismatch,
        stop: { kind: 'unclassified', at: '2026-12-27T18:10:00Z' } });
    job.stoppedCard = { id: 'previous', phase: 'released', reason: job.detail, stage: job.stage,
        repository: store.project.repository, stop: stoppedAt(job) };
    job.stop!.at = '2026-12-27T18:13:00Z';
    store.state.coordination!.merges = { enabled: true, authorizedAt: store.clock.now().toISOString() };
    store.state.coordination!.adoptions = [{ id: 'adopt', bot: 'pin-courier', issue: 5, pr: job.pr,
        status: 'adopted', majorBranch: branch, title: '', url: '', detail: '', at: '' }];
    const user = { id: 351979519, login: 'pin-courier[bot]' }, repo = { full_name: store.project.repository };
    const pr = { number: job.pr, state: 'open', draft: false, mergeable: true, merge_commit_sha: 'c'.repeat(40),
        user, head: { sha: HEAD, ref: branch, repo }, base: { ref: 'main', sha: BASE, repo } };
    const live = { first: BASE, tip: 'd'.repeat(40), reads: 0, unavailable: false, pending: false };
    function inject(delivery: GitHubDelivery) {
        delivery.execute = async (program, args, options) => {
            if (program === 'gh' && args[0] === 'api' && args[1] === `repos/${store.project.repository}/issues/5`)
                return f.execute(program, args, options);
            if (program !== 'gh' || !args[1].includes('/pulls/200/commits')) throw Error('unexpected command');
            return JSON.stringify([[{ sha: pr.head.sha, author: user, committer: { login: 'web-flow' },
                commit: { message: 'upgrade\n\nOffice-Update-Type: major', verification: { verified: true } } }]]);
        };
        delivery.api = async path => {
            if (path.includes('/check-runs')) return { total_count: 1, check_runs: [
                { id: 1, head_sha: pr.head.sha, status: live.pending ? 'in_progress' : 'completed', conclusion: live.pending ? null : 'success' }] };
            if (path.endsWith('/status')) return { sha: pr.head.sha, state: 'pending', total_count: 0, statuses: [] };
            if (path === 'issues/5') return f.state.issue;
            if (path === 'commits/main') { live.reads++; if (live.unavailable) throw Error('offline'); return { sha: live.tip }; }
            if (path === 'git/commits/' + pr.merge_commit_sha)
                return { sha: pr.merge_commit_sha, parents: [{ sha: live.first }, { sha: pr.head.sha }] };
            throw Error(path);
        };
        delivery.verifyPR = async () => pr;
    }
    inject(f.delivery);
    return { ...f, job, pr, live, inject };
}
