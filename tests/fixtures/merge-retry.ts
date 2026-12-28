import { createHash } from 'node:crypto';
import { newHead, type ciFixture } from './ci-repair';

export function mergeRetry(f: ReturnType<typeof ciFixture>) {
    const repo = { full_name: f.store.project.repository };
    const path = '.github/workflows/quality.yml';
    const current = { id: 123, run_attempt: 2, workflow_id: 90, check_suite_id: 45, head_sha: newHead,
        event: 'push', head_branch: 'main', repository: repo, head_repository: repo, status: 'completed', conclusion: 'success',
        path, run_started_at: '2026-11-09T04:00:00Z', updated_at: '2026-11-09T05:00:00Z' };
    const failure = { ...current, run_attempt: 1, conclusion: 'failure',
        run_started_at: '2026-11-09T02:00:00Z', updated_at: '2026-11-09T03:00:00Z' };
    const page = { total_count: 1, workflow_runs: [current] };
    const source = Buffer.from('permissions: {contents: read}\njobs: {quality: {runs-on: ubuntu-latest, steps: [{run: test}]}}');
    const file = { path, type: 'file', size: source.length,
        sha: createHash('sha1').update('blob ' + source.length + '\0').update(source).digest('hex'),
        encoding: 'base64', content: source.toString('base64') };
    const pr = { ...f.pr, state: 'closed', merged: true, merged_at: '2026-11-09T01:00:00Z', merge_commit_sha: newHead };
    f.delivery.verifyPR = async () => pr;
    const calls: string[] = [];
    f.delivery.api = async url => {
        calls.push(url);
        if (url === 'actions/runs?head_sha=' + newHead + '&per_page=100') return page;
        if (url === 'actions/runs/123/attempts/1') return failure;
        if (url === 'actions/runs/123/attempts/2') return current;
        if (url === 'contents/' + path + '?ref=' + newHead) return file;
        throw Error('Unexpected read ' + url);
    };
    return { pr, failure, current, file, page, calls };
}
