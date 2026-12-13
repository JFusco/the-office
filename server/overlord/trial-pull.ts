import { z } from 'zod';
import { RepairAction } from './repair-action';
import { positive, repo, requireProof, sha, type TrialGitHub, web } from './trial-github';
import { beforeMerge } from './trial-merge';

type Draft = Extract<RepairAction, { kind: 'draft' }>;
type Pull = Extract<RepairAction, { kind: 'ready' | 'merge' }>;
const url = (number: number) => web + '/pull/' + number;
const timestamp = z.iso.datetime({ offset: true });
const byBranch = (github: TrialGitHub, branch: string) =>
    github.pages('pulls?state=all&head=' + encodeURIComponent(repo.split('/')[0] + ':' + branch) + '&per_page=100');

async function pull(github: TrialGitHub, pr: number, head: string) {
    requireProof(positive(pr));
    const row = await github.get('pulls/' + pr);
    requireProof(row.number === pr && row.html_url === url(pr) && row.head?.sha === head &&
        row.head.repo?.id === github.bot.repositoryId && row.head.repo.full_name === repo &&
        row.base?.repo?.id === github.bot.repositoryId && row.base.repo.full_name === repo &&
        row.base.ref === 'main' && sha(row.base.sha) &&
        RepairAction.safeParse({ kind: 'push', branch: row.head.ref, head, force: false }).success);
    return row;
}

export async function beforePull(github: TrialGitHub, action: Draft | Pull) {
    if (action.kind === 'draft') {
        requireProof(!(await byBranch(github, action.branch)).length && await github.branchHead(action.branch) === action.head);
        return { absent: true, head: action.head, base: await github.branchHead('main') };
    }
    const row = await pull(github, action.pr, action.head);
    const draft = action.kind === 'ready';
    requireProof(row.state === 'open' && row.draft === draft && row.merged === false && row.auto_merge === null);
    const state = { pr: action.pr, head: action.head, branch: row.head.ref as string, base: row.base.sha as string, draft };
    if (draft) return state;
    requireProof(row.mergeable === true && row.mergeable_state === 'clean');
    return { ...state, ...await beforeMerge(github, { ...state, botAuthor: row.user?.type === 'Bot' }) };
}

export async function sendPull(github: TrialGitHub, action: Draft | Pull) {
    if (action.kind === 'draft') {
        const { title, body, branch: head, base, draft } = action;
        const row = JSON.parse(await github.write('gh', ['api', 'repos/' + repo + '/pulls', '--method', 'POST', '--input', '-'],
            JSON.stringify({ title, body, head, base, draft })));
        requireProof(positive(row.number) && row.html_url === url(row.number));
        return url(row.number);
    }
    await github.write('gh', ['pr', action.kind, String(action.pr), '--repo', repo,
        ...(action.kind === 'merge' ? ['--merge', '--match-head-commit', action.head] : [])]);
    return url(action.pr);
}

export async function readPull(github: TrialGitHub, action: Draft | Pull, before: any, sent: string) {
    requireProof(before.head === action.head && sha(before.base));
    if (action.kind === 'draft') {
        const rows = await byBranch(github, action.branch);
        requireProof(before.absent === true && rows.length === 1);
        const row = await pull(github, rows[0].number, action.head);
        requireProof(row.head.ref === action.branch && row.base.sha === before.base && row.state === 'open' &&
            row.draft === true && row.title === action.title && row.body === action.body);
        github.observed(row.user, row.created_at, sent);
        return url(row.number);
    }
    const row = await pull(github, action.pr, action.head);
    requireProof(before.pr === action.pr && before.branch === row.head.ref && row.draft === false);
    if (action.kind === 'ready') {
        requireProof(before.draft === true && row.state === 'open' && row.base.sha === before.base);
        const timeline = await github.pages('issues/' + action.pr + '/timeline?per_page=100');
        const since = Math.floor(Date.parse(sent) / 1000) * 1000;
        const changes = timeline.filter(event => {
            if (!['ready_for_review', 'convert_to_draft'].includes(event.event)) return false;
            const time = timestamp.safeParse(event.created_at);
            requireProof(time.success);
            const at = Date.parse(time.data);
            requireProof(Number.isFinite(at));
            return at >= since;
        });
        requireProof(changes.length === 1 && changes[0].event === 'ready_for_review' && positive(changes[0].id));
        github.observed(changes[0].actor, changes[0].created_at, sent);
    } else {
        requireProof(before.draft === false && row.state === 'closed' && row.merged === true && sha(row.merge_commit_sha));
        github.observed(row.merged_by, row.merged_at, sent);
        const commit = await github.get('commits/' + row.merge_commit_sha);
        requireProof(commit.sha === row.merge_commit_sha && Array.isArray(commit.parents) && commit.parents.length === 2 &&
            commit.parents[0].sha === before.base && commit.parents[1].sha === action.head &&
            (!('testedTree' in before) || sha(before.testedTree) && commit.commit?.tree?.sha === before.testedTree));
    }
    return url(action.pr);
}
