import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { readRepo } from '../../intake/dependabot/qualify';
import { fixingDelta, resolvedVersions, vulnerableVersion } from './lockfile';

const sha = (s: unknown): s is string => typeof s === 'string' && /^[a-f0-9]{40}$/.test(s);
export class MergeAfterAlertFix extends Error {}

export async function landedFix(
    delivery: GitHubDelivery,
    record: DependabotAlertIssue,
    owner: TicketJob,
    cited: string,
    observedOpen: boolean,
    expectedFixedAt?: string
) {
    const { store, execute } = delivery,
        { repository, target, repo } = store.project;
    const read = (path: string) => readRepo(store, execute, path);
    const git = (args: string[]) => execute('git', args, { cwd: repo, timeout: 30000, readOnly: true });
    const a = await read('dependabot/alerts/' + record.alert),
        p = await read('pulls/' + owner.pr);
    const url = 'https://github.com/' + repository;
    if (
        a.number !== record.alert ||
        a.html_url !== url + '/security/dependabot/' + record.alert ||
        a.state !== 'fixed' ||
        !Number.isFinite(Date.parse(a.fixed_at)) ||
        Date.parse(a.fixed_at) > store.clock.now().getTime() ||
        a.dismissed_at ||
        a.auto_dismissed_at ||
        a.dependency?.package?.name !== record.package ||
        a.dependency.package.ecosystem !== 'npm' ||
        a.security_vulnerability?.package?.name !== record.package ||
        a.security_vulnerability.package.ecosystem !== 'npm' ||
        !a.security_advisory?.ghsa_id ||
        a.security_advisory.withdrawn_at
    )
        throw new Error('The exact dependency alert has no current fixed reading.');
    if (expectedFixedAt !== undefined && a.fixed_at !== expectedFixedAt)
        throw new Error('The fixed alert changed during owner discovery.');
    const manifest = a.dependency.manifest_path;
    if (
        typeof manifest !== 'string' ||
        !/^(?:[a-zA-Z0-9_.-]+\/)*pnpm-lock\.yaml$/.test(manifest) ||
        manifest.split('/').some((part) => part === '.' || part === '..')
    )
        throw new Error('Unsupported dependency manifest.');
    const merge = p.merge_commit_sha,
        head = p.head?.sha;
    if (
        p.number !== owner.pr ||
        p.html_url !== owner.prUrl ||
        owner.prUrl !== url + '/pull/' + owner.pr ||
        p.state !== 'closed' ||
        p.merged !== true ||
        !Number.isFinite(Date.parse(p.merged_at)) ||
        !sha(merge) ||
        !sha(head) ||
        p.base?.repo?.full_name !== repository ||
        p.base.ref !== target ||
        p.head?.repo?.full_name !== repository ||
        p.head.ref !== owner.branch ||
        owner.head !== head ||
        owner.mergeCommit !== merge ||
        owner.status !== 'completed'
    )
        throw new Error('The covering delivery has no confirmed merge on the configured target.');
    if (Date.parse(p.merged_at) > Date.parse(a.fixed_at))
        throw new MergeAfterAlertFix('The covering delivery merged after the alert was fixed.');
    const current = (await read('git/ref/heads/' + encodeURIComponent(target))).object;
    if (current?.type !== 'commit' || !sha(current.sha)) throw new Error('Missing current target commit.');
    await git(['merge-base', '--is-ancestor', merge, current.sha]);
    const parents = (await git(['show', '-s', '--format=%P', merge])).trim().split(' ');
    if (!parents.every(sha) || parents.length > 2) throw new Error('Ambiguous landing boundary.');
    let previous = parents[0];
    if (parents.length === 2) {
        if (parents[1] !== head) throw new Error('The merge parents do not identify the covering PR head.');
    } else {
        // GitHub reports the last landed commit for a rebase. Compare the full PR series with its landed sequence.
        const commits = await readRepo(store, execute, 'pulls/' + owner.pr + '/commits?per_page=100', true);
        if (
            !commits.length ||
            commits.length > 250 ||
            commits.length !== p.commits ||
            commits.at(-1)?.sha !== head ||
            !commits.every((c: any) => sha(c.sha) && c.parents?.length === 1 && sha(c.parents[0].sha))
        )
            throw new Error('Incomplete attributable single-parent landing.');
        const first = commits[0].parents[0].sha;
        const diff = (from: string, to: string) => git(['diff', '--no-ext-diff', '--no-textconv', '--binary', from, to]);
        const original = await diff(first, head);
        if (original !== (await diff(previous, merge))) {
            previous = (await git(['rev-parse', merge + '~' + commits.length])).trim();
            if (!sha(previous) || original !== (await diff(previous, merge)))
                throw new Error('Unverified rebased fixing sequence.');
        }
    }
    if (cited && cited !== merge && cited !== head && !observedOpen) throw new Error('Unexplained worker-cited fixing commit.');
    const readLockfile = async (rev: string) => {
        const path = rev + ':' + manifest;
        const size = Number((await git(['cat-file', '-s', path])).trim());
        if (!Number.isSafeInteger(size) || size <= 0 || size > 8 * 1024 * 1024) throw new Error('Unsupported lockfile size.');
        const blob = await git(['cat-file', 'blob', path]);
        if (Buffer.byteLength(blob) !== size) throw new Error('Incomplete dependency lockfile read.');
        return blob;
    };
    const blobs = await Promise.all([previous, merge, current.sha].map(readLockfile));
    const range = a.security_vulnerability.vulnerable_version_range;
    const versions = fixingDelta(record.package, a.dependency.version_requirement, range, [blobs[0], blobs[1], blobs[2]]);
    if (current.sha !== merge) {
        const span = merge + '..' + current.sha;
        const count = (await git(['rev-list', '--first-parent', '--count', span])).trim();
        // Ordinary ancestry can reach a side branch. The landing must start the target's own history.
        if (!/^[1-9]\d*$/.test(count) || (await git(['rev-parse', current.sha + '~' + count])).trim() !== merge)
            throw new Error('Incomplete first-parent history after the covering merge.');
        const history = (await git(['log', '--first-parent', '--full-history', '--diff-merges=first-parent',
            '--no-patch', '--format=%H', span, '--', manifest])).trim();
        const affected = vulnerableVersion(range);
        for (const rev of history ? history.split('\n') : []) {
            if (!sha(rev)) throw new Error('Incomplete dependency manifest history.');
            if (rev !== current.sha && resolvedVersions(await readLockfile(rev), record.package).some(affected))
                throw new Error('This pull has no surviving fix for the exact alert.');
        }
    }
    return {
        merge,
        previous,
        target: current.sha as string,
        manifest,
        advisory: String(a.security_advisory.ghsa_id),
        range: String(range),
        fixedAt: String(a.fixed_at),
        versions
    };
}
