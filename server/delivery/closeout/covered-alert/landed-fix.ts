import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { readRepo } from '../../intake/dependabot/qualify';
import { isSha } from '../../publication/original-git';
import { fixingDelta, NoSurvivingFix, resolvedVersions, vulnerableVersion } from './lockfile';
import { HistoryRefusal } from './history-budget';
import { compareFixedAlert, historyOid, type HistoryPin } from './history-pin';
import type { HistorySource } from './history-source';
import { landingBoundary } from './landing-boundary';

export class MergeAfterAlertFix extends Error {}

type CoveringPull = Pick<TicketJob, 'pr' | 'prUrl' | 'branch' | 'head' | 'mergeCommit' | 'status'>;

export async function landedFix(
    delivery: GitHubDelivery, record: DependabotAlertIssue, owner: CoveringPull,
    cited: string, observedOpen: boolean, history: HistorySource, pin: HistoryPin,
) {
    try {
        return await verifyLanding(delivery, record, owner, cited, observedOpen, history, pin);
    } catch (error) {
        if (error instanceof HistoryRefusal || error instanceof MergeAfterAlertFix || error instanceof NoSurvivingFix) throw error;
        throw new HistoryRefusal('The covering pull, Git traversal or lockfile could not be read completely.');
    }
}

async function verifyLanding(
    delivery: GitHubDelivery, record: DependabotAlertIssue, owner: CoveringPull,
    cited: string, observedOpen: boolean, history: HistorySource, pin: HistoryPin,
) {
    const { store } = delivery, { execute } = history.budget, { episode, oid, project } = pin;
    const { manifest, advisory, range, fixedAt, requirement } = episode, { package: name } = pin.tracking;
    const read = (path: string, paginate = false) => readRepo(store, execute, path, paginate);
    await compareFixedAlert(store, execute, record, pin);
    const number = owner.pr;
    if (!Number.isSafeInteger(number) || number <= 0) throw new HistoryRefusal('Invalid covering pull number.');
    const p = await read('pulls/' + number);
    const merge = p?.merge_commit_sha, head = p?.head?.sha, mergedAt = p?.merged_at;
    if (
        p?.number !== number || p.html_url !== owner.prUrl ||
        owner.prUrl !== 'https://github.com/' + project.repository + '/pull/' + number ||
        p.state !== 'closed' || p.merged !== true || typeof mergedAt !== 'string' ||
        !Number.isFinite(Date.parse(mergedAt)) || Date.parse(mergedAt) > store.clock.now().getTime() ||
        !historyOid(merge) || !historyOid(head) || p.base?.repo?.full_name !== project.repository ||
        p.base.ref !== project.target || p.head?.repo?.full_name !== project.repository ||
        p.head.ref !== owner.branch || owner.head !== head || owner.mergeCommit !== merge || owner.status !== 'completed'
    ) throw new HistoryRefusal('The covering delivery has no confirmed merge on the configured target.');
    const pull = { number, merge, head, mergedAt, actor: p.merged_by?.login, count: p.commits };
    history.remember('pull:' + number, pull);
    if (Date.parse(mergedAt) > Date.parse(fixedAt))
        throw new MergeAfterAlertFix('The covering delivery merged after the alert was fixed.');
    if (cited && cited !== merge && cited !== head && !observedOpen)
        throw new HistoryRefusal('Unexplained worker-cited fixing commit.');

    const git = await history.git(pin, pull);
    await git(['merge-base', '--is-ancestor', merge, oid]);
    const span = merge + '..' + oid;
    if (oid !== merge) {
        const count = (await git(['rev-list', '--first-parent', '--count', span])).trim();
        if (!/^[1-9]\d*$/.test(count) || !Number.isSafeInteger(Number(count)) ||
            (await git(['rev-parse', oid + '~' + count])).trim() !== merge)
            throw new HistoryRefusal('Incomplete first-parent history after the covering merge.');
    }
    const previous = await landingBoundary(history, git, read, pin, pull, store.clock.now().getTime());
    const lockfile = async (rev: string) => {
        const path = rev + ':' + manifest, limit = history.budget.limits.lockfile;
        const size = (await git(['cat-file', '-s', path])).trim();
        if (!/^[1-9]\d*$/.test(size) || Number(size) > limit) throw new HistoryRefusal('Unsupported lockfile size.');
        const blob = await git(['cat-file', 'blob', path], { stdoutLimit: Number(size) });
        if (Buffer.byteLength(blob) !== Number(size) || blob.includes('\uFFFD'))
            throw new HistoryRefusal('Incomplete dependency lockfile read.');
        return blob;
    };
    const versions = fixingDelta(name, requirement, range, [
        await lockfile(previous), await lockfile(merge), await lockfile(oid),
    ]);
    if (oid !== merge) {
        const changes = (await git(['log', '--first-parent', '--full-history', '--diff-merges=first-parent',
            '--no-patch', '--no-show-signature', '--format=%H', span, '--', manifest])).trimEnd();
        const affected = vulnerableVersion(range);
        for (const rev of changes ? changes.split('\n') : []) {
            if (!isSha(rev)) throw new HistoryRefusal('Incomplete dependency manifest history.');
            if (rev !== oid && resolvedVersions(await lockfile(rev), name).some(affected)) throw new NoSurvivingFix();
        }
    }
    history.budget.remaining();
    return { merge, previous, target: oid, manifest, advisory, range, fixedAt, versions };
}
