import { command } from '../../workers/process';
import type { Store } from '../../store/store';
import { sourceFacts, type Lead } from './sources';

/** A URL, a shell flag and a repository from model output never reach a provider.
 * History and live reads are scoped by the current job. */
export async function readEvidence(store: Store, lead: Lead, query: string, execute = command) {
    const { job, candidateCommit } = sourceFacts(store, lead.work, lead);
    const { repo, provider, repository } = store.project;
    const read = { cwd: repo, readOnly: true, timeout: 30_000 };
    const sha = job?.mergeCommit || job?.head || candidateCommit || 'HEAD';
    if (!/^(?:[a-f0-9]{40}|HEAD)$/.test(sha)) throw Error('Missing revision');
    if (query === 'history') return execute('git', ['--no-pager','log','-20','--format=%h %s',sha,'--'], read);
    if (query === 'changes') return execute('git', ['--no-pager','show','--no-textconv','--no-ext-diff','--stat',sha,'--'], read);
    if (provider !== 'github' || !/^[\w.-]+\/[\w.-]+$/.test(repository) || !job) throw Error('No GitHub job');
    const issue = /^GH-(\d+)$/.exec(job.key)?.[1];
    const path = query === 'issue' && issue ? 'issues/' + issue :
        query === 'pr' && job.pr > 0 ? 'pulls/' + job.pr :
        query === 'checks' && sha !== 'HEAD' ? 'commits/' + sha + '/check-runs' :
        query === 'runs' && sha !== 'HEAD' ? 'actions/runs?head_sha=' + sha :
        query === 'releases' ? 'releases?per_page=5' : '';
    if (!path) throw Error('No matching source');
    return execute('gh', ['api', '--method', 'GET', 'repos/' + repository + '/' + path], read);
}
