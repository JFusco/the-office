import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Incident } from '../../src/contracts/incidents';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import type { RepairAdmission } from './authorize-repair';
import { branchChecklist } from './branch-checklist';
import { publicationEvidence } from './automated-publication';
import type { FollowPolicy } from './follow-policy';
import { scopedBindings, type Follow } from './follow-repair';
import { publicationRoutes } from './publication-identity';
import { currentCase, repairCase } from './repair-case';
import type { Bot } from './repair-activation';
import { positive, repo, requireProof, sha, TrialGitHub } from './trial-github';

type Input = {
    data: string; dir: string; row: Follow; policy: FollowPolicy; store: Store; bot: Bot;
    current(): boolean; incident(): Promise<Incident | null>; caseDrift?(reason: string): void;
};

/** Search by incident and case across open work, and by exact ref across all matching branches and PRs.
 * The only owner exempted is this case's verified App operation. */
export async function inspectRepair(input: Input, execute = command): Promise<RepairAdmission | null> {
    const { row, bot, data, dir, policy, store } = input;
    const unassigned = () => {
        const owner = readBoundedNoFollowSync(join(data, 'overlord/owners.json'), 65536, { singleLink: true });
        if (!('text' in owner)) return owner.reason === 'missing';
        const record = z.record(z.string().regex(/^inc-[a-f0-9]{16}$/), z.string().regex(/^[a-zA-Z0-9._-]{1,64}$/)).parse(JSON.parse(owner.text));
        return !Object.hasOwn(record, row.id);
    };
    if (!input.current() || !unassigned()) return null;
    const cwd = row.candidate ? join(dir, 'candidate') : policy.repo;
    const github = new TrialGitHub(store, bot, cwd, execute);
    const incident = await input.incident();
    if (!incident || incident.id !== row.id || repairCase(incident).key !== row.key) return null;
    const latestEpisode = async () => {
        const latest = await input.incident();
        return latest && latest.id === incident.id && latest.revision === incident.revision &&
            repairCase(latest).key === row.key && unassigned() && input.current() ? latest : null;
    };
    if (!currentCase(incident, row.key, row.issue ?? null, store.clock.now()) && !row.verified.merge) {
        const latest = await latestEpisode();
        if (latest && !currentCase(latest, row.key, row.issue ?? null, store.clock.now()))
            input.caseDrift?.('changed or expired repair');
        return null;
    }
    await github.checkRepository();
    const main = await github.branchHead('main');
    const labels = await github.pages('labels?per_page=100');
    requireProof(labels.every(l => typeof l.name === 'string'));
    const open = await github.pages('issues?state=open&per_page=100');
    for (const item of open) {
        requireProof(typeof item.title === 'string' && (typeof item.body === 'string' || item.body === null));
        if (![row.id, row.key, incident.fingerprint].some(id => (item.title + '\n' + (item.body ?? '')).includes(id))) continue;
        if (!positive(item.number) || item.number !== (item.pull_request ? row.pr : row.issue) || item.user?.id !== bot.botId || item.user.login !== bot.botLogin)
            return null;
    }
    const refs = (await github.pages('branches?per_page=100')).filter(b => b.name.endsWith('-repair-' + row.key.slice(0,12)));
    if (refs.length > 1 || refs.length && !row.verified.push) return null;
    const name = 'codex/' + row.issue + '-repair-' + row.key.slice(0,12);
    const search: RepairAdmission['search'] = {
        claim: row.key, repository: repo, complete: true, competingOwner: null, main, issue: null, pull: null,
        branch: refs.length ? { name: refs[0].name, head: refs[0].commit.sha } : null,
    };
    let checks: RepairAdmission['checks'], merge: RepairAdmission['merge'];
    const branchQualityRequired = policy.checklist === 'branch-quality' && !row.verified.merge && row.verified.push;
    let description: Parameters<typeof branchChecklist>[3];
    if (row.pr && (!row.issue || !row.verified.draft || !row.candidate)) return null;
    if (row.issue) {
        const issue = await github.get('issues/' + row.issue);
        requireProof(row.verified.issue && issue.user?.id === bot.botId && issue.user.login === bot.botLogin &&
            issue.number === row.issue && !issue.pull_request && issue.body.includes(row.key) && (issue.state === 'open' || row.verified.merge));
        search.issue = { number: row.issue, labels: issue.labels.map((l: { name: string }) => l.name) };
        if (!await github.ownsClosingPull(row.issue, row.pr && row.candidate ? {
            pr: row.pr, branch: name, head: row.candidate.head, merged: !!row.verified.merge,
        } : undefined)) return null;
        const pulls = await github.pages('pulls?state=all&per_page=100&head=' + encodeURIComponent(repo.split('/')[0] + ':' + name));
        if (pulls.length !== (row.pr ? 1 : 0) || row.pr && pulls[0].number !== row.pr) return null;
    }
    if (row.pr) {
        const pull = await github.get('pulls/' + row.pr), candidate = row.candidate;
        requireProof(candidate && row.verified.draft && pull.head?.ref === name && pull.head?.sha === candidate.head &&
            pull.user?.id === bot.botId && pull.user.login === bot.botLogin && pull.base?.ref === 'main' &&
            pull.base.repo?.id === bot.repositoryId && pull.head.repo?.id === bot.repositoryId && pull.number === row.pr &&
            (pull.state === 'open' || pull.merged === true));
        description = pull;
        const head = candidate.head, tree = candidate.tree, base = row.source;
        search.pull = { number: row.pr, branch: name, head, base: 'main', state: pull.merged ? 'merged' : pull.draft ? 'draft' : 'ready' };
        if (pull.merged) {
            requireProof(row.verified.merge && sha(pull.merge_commit_sha) && pull.merged_by?.id === bot.botId);
            const commit = await github.get('commits/' + pull.merge_commit_sha);
            requireProof(commit.sha === pull.merge_commit_sha && commit.commit.tree.sha === tree &&
                isDeepStrictEqual(commit.parents.map((p: { sha: string }) => p.sha), [base, head]));
            const onMain = main === commit.sha || (await github.get('compare/' + commit.sha + '...' + main)).status === 'ahead';
            merge = { pr: row.pr, base, head, tree, commit: commit.sha, onMain };
        } else if (row.verified.ready && !pull.draft && main === base && pull.mergeable_state === 'clean') {
            const action = { kind: 'merge' as const, pr: row.pr, head, method: 'merge' as const };
            const proof = await publicationEvidence({ store, data, cwd, repositoryId: bot.repositoryId, hook: policy.hook, action }, execute);
            if (proof.base === base && proof.branch === name && sha(proof.testedCommit) && proof.testedCommit !== head &&
                proof.testedCommit !== base && sha(proof.testedTree) && proof.testedTree === tree)
                checks = { pr: row.pr, base, head, tree: proof.testedTree, green: true, mergeable: true,
                    checklistPending: !confirmedQuality(pull.body) ||
                        (!branchQualityRequired && !await github.operatorConfirmedBody(row.pr, name, head, pull.body)) };
        }
    }
    const branchGate = branchQualityRequired ? await branchChecklist(github, row, main, description) : undefined;
    // The final Office read invalidates a preflight that crossed a change in ownership or revision.
    if (branchGate && await github.branchHead('main') !== main || !await latestEpisode()) return null;
    return { incident, claim: row.key, revision: incident.revision, source: row.source, search, ...(branchGate && { branchGate }), issueLabels: ['bug','area:ui'],
        availableLabels: new Set(labels.map(l => l.name)), candidate: row.candidate, review: row.review, checks, merge,
        publication: publicationRoutes(store, data, bot, policy), verified: new Map(Object.entries(row.verified) as [keyof Follow['verified'], string][]),
        now: store.clock.now(), fresh: true, owns: true, paused: false, held: false, unsettled: false,
        bindings: scopedBindings(incident, policy.grant?.bindings ?? []) };
}

/** The five App approvals exclude body edits. Require operator confirmation in addition to the actual hosted proof. */
function confirmedQuality(body: unknown): body is string {
    if (typeof body !== 'string') return false;
    const parts = body.split(/^## Checklist\s*$/m);
    if (parts.length !== 2 || body.includes('Pending hosted PR Quality')) return false;
    const items = parts[1].split(/\r?\n/).filter(line => line.includes('`pnpm run verify:ci`'));
    return items.length === 1 && items[0].trim() === '- [x] `pnpm run verify:ci` passes.';
}
