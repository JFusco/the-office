import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue, EffectIntent, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { notOwned } from '../../candidate/remove-candidate';
import { maintenanceCandidate } from '../../candidate/maintenance-candidate';
import { admittedOwners } from '../../intake/admitted-assignees';
import { laneEffectKey } from '../../board/lane-effect';
import { activeEffectId } from '../../harness/effect';
import { adoptionFor, matchesRedo, type RedoPayload } from '../../repairs/bot-redo/ledger';
import { checkboxArgs, renovateControl } from '../../repairs/bot-redo/pin-courier-rebase';
import type { coveredSubjects } from './owner';

export type OwnerCloseoutBoard = Pick<Awaited<ReturnType<typeof coveredSubjects>>, 'ownerPrCard' | 'doneOption' | 'inReviewOption'>;

const sha = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{40}$/.test(v);

// A merged branch may advance after publication. Only the same PR's completed harness result
// establishes a superseded publication head for an earlier verified Effect.
function publishedHead(owner: TicketJob, head: unknown): head is string {
    if (!sha(head)) return false;
    if (head === owner.head) return true;
    return owner.steps.some(({ stage, result }) => stage === 'draft' && result.outcome === 'passed' &&
        result.commit === head && result.prId === owner.pr && result.branch === owner.branch &&
        result.receipts?.some(receipt => receipt.id === 'draft-pr' && receipt.action === 'github-pr-publish' &&
            receipt.target === owner.prUrl && receipt.verified && !receipt.uncertain &&
            receipt.detail === 'PR #' + owner.pr + ' head ' + head + ' read back'));
}

/** Account for each verified historical write on its own subject. Unrecognized mutations stay pending. */
export function accountedWrite(
    store: Store,
    record: DependabotAlertIssue,
    job: TicketJob,
    owner: TicketJob,
    e: EffectIntent,
    adoptionIds: string[],
    closeoutBoard?: OwnerCloseoutBoard
) {
    const b = record.covered!,
        repo = store.project.repository,
        root = 'https://github.com/' + repo;
    const adoption = adoptionIds.includes(e.work.id),
        tracker = e.work.id === record.id;
    const original = e.work.id === job.id,
        covering = e.work.id === owner.id;
    const ownerNumber = Number(owner.key.slice(3)),
        n = original || tracker ? record.issue : ownerNumber;
    const issue = root + '/issues/' + n,
        card = original || tracker ? b.card : b.ownerCard;
    const p = e.payload as Record<string, any>,
        r = e.receipt as Record<string, any>,
        key = (e.expectedState as any)?.key;
    if (!p || !r || e.status !== 'verified' || e.work.projectId !== store.project.id || !e.dispatchedAt || (e.writer && (e.writer.projectId !== store.project.id || e.writer.repository !== repo)))
        return false;
    if (e.work.kind === 'issue') {
        const subject = e.work.id === String(record.issue) ? job : e.work.id === String(ownerNumber) ? owner : undefined;
        return (
            !!subject &&
            e.operation === 'github-issue-assign' &&
            e.target === root + '/issues/' + e.work.id &&
            e.authorization === 'office-harness' &&
            e.attemptId === e.id &&
            Array.isArray(p.assignees) &&
            p.assignees.length === 1 &&
            admittedOwners(subject).some((login) => login.toLowerCase() === String(p.assignees[0]).toLowerCase()) &&
            isDeepStrictEqual(p.assignees, r.assignees)
        );
    }
    if (e.work.kind !== 'delivery' || !(original || covering || tracker || adoption) || e.attemptId !== e.work.id) return false;
    const harnessWrite = (expectedKey: string) =>
        e.authorization === 'office-harness' && isDeepStrictEqual(e.expectedState, { key: expectedKey }) &&
        e.id === activeEffectId(store, 'harness:' + owner.id + ':' + expectedKey);
    switch (e.operation) {
        case 'github-issue-close':
            return covering && harnessWrite('issue-close') && e.target === issue &&
                isDeepStrictEqual(p, { issue: n }) && isDeepStrictEqual(r, { closed: true });
        case 'github-issue-create':
            return (
                (tracker
                    ? p.alert === record.alert && e.target === repo + '#' + record.id
                    : adoption &&
                      p.pr === owner.pr &&
                      e.target ===
                          repo +
                              '#' +
                              (store.state.coordination?.adoptions?.find((a) => a.id === e.work.id)?.bot || 'dependabot') +
                              '-' +
                              owner.pr &&
                      key === 'issue:' + owner.pr) &&
                r.number === n &&
                r.url === issue &&
                r.nodeId === (tracker ? b.issueNode : b.ownerNode)
            );
        case 'github-project-add':
            return (
                (tracker || adoption) &&
                p.issue === n &&
                e.target === b.board + ':issue-' + n &&
                r.id === card &&
                r.number === n &&
                r.kind === 'Issue'
            );
        case 'github-project-status':
            if (tracker || adoption) return e.target === card && key === 'card-status:' + card && !!p.lane && r.lane === p.lane;
            if (covering && typeof key === 'string' && (key.startsWith('closeout:') || key.startsWith('draft:'))) {
                const draft = key.startsWith('draft:');
                const option = draft ? closeoutBoard?.inReviewOption : closeoutBoard?.doneOption;
                if (!option || !p.item || (!draft && !owner.mergeCommit) ||
                    (p.item !== b.ownerCard && p.item !== closeoutBoard?.ownerPrCard))
                    return false;
                const stage = draft ? 'draft' : 'closeout';
                const lane = draft ? 'in review' : 'done';
                const head = p.head;
                if (draft ? !publishedHead(owner, head) : head !== owner.head) return false;
                const operation = draft ? 'draft:' + head + ':in-review' : 'closeout:' + owner.mergeCommit;
                return harnessWrite(laneEffectKey({ id: operation }, p.item)) &&
                    e.target === b.board + ':' + p.item &&
                    isDeepStrictEqual(p, { project: b.board, item: p.item, field: b.field, option, head }) &&
                    isDeepStrictEqual(r, { item: p.item, option }) &&
                    !!owner.boardUpdates?.some((update) =>
                        update.status === 'verified' && update.stage === stage && update.head === head &&
                        update.project === b.board && update.item === p.item && update.field === b.field &&
                        update.option === option && update.target.trim().toLowerCase() === lane
                    );
            }
            return (
                p.project === b.board &&
                p.item === card &&
                p.field === b.field &&
                e.target === b.board + ':' + card &&
                !!p.option &&
                r.item === card &&
                r.option === p.option &&
                !!r.revision
            );
        case 'github-issue-comment':
            return (
                (original || covering) &&
                e.target === issue &&
                Number.isSafeInteger(r.id) &&
                r.url === issue + '#issuecomment-' + r.id &&
                (original
                    ? !!job.stoppedCard && key === 'stopped-card:' + job.stoppedCard.id + ':comment' && !!p.body
                    : (p.issue === n && !!p.marker) || (!!p.body && key === 'stopped-card:' + owner.stoppedCard?.id + ':comment'))
            );
        case 'github-pr-ready':
            return covering && publishedHead(owner, p.head) && harnessWrite('pr-ready:' + p.head) && e.target === owner.prUrl &&
                isDeepStrictEqual(p, { pr: owner.pr, head: p.head }) && isDeepStrictEqual(r, { ready: true });
        case 'github-pr-body':
            if (p.route === 'renovate-checkbox') {
                const adopted = adoptionFor(store, owner);
                const redo = adopted?.redos?.filter((entry) => entry.effectId === e.id);
                const bodyArg = Array.isArray(p.args) && p.args.at(-1);
                const body = typeof bodyArg === 'string' && bodyArg.startsWith('body=') ? bodyArg.slice(5) : '';
                return covering && e.authorization === 'office-harness' && e.target === owner.prUrl &&
                    !!adopted && adopted.url === owner.prUrl && redo?.length === 1 &&
                    redo[0].route === p.route && p.bot === 'pin-courier' && p.branch === owner.branch && p.target === store.project.target &&
                    redo[0].issueUrl === issue && matchesRedo(store, adopted, redo[0], e as EffectIntent<RedoPayload>) &&
                    isDeepStrictEqual(e.expectedState, { head: p.sha, base: p.target, branch: p.branch }) &&
                    renovateControl(body).route === 'renovate-requested' &&
                    isDeepStrictEqual(p.args, checkboxArgs(repo, owner.pr, body)) &&
                    (isDeepStrictEqual(r, { head: p.sha }) ||
                        (r.number === owner.pr && r.html_url === owner.prUrl && r.head?.sha === p.sha));
            }
            return (
                e.target === owner.prUrl &&
                ((adoption && p.issue === n && sha(r.head) && String(key).includes(r.head)) ||
                    (covering &&
                        p.repository === repo &&
                        p.pr === owner.pr &&
                        p.issue === n &&
                        p.branch === owner.branch &&
                        r.number === owner.pr &&
                        r.html_url === owner.prUrl &&
                        r.head?.sha === p.sha))
            );
        case 'git-remote-branch-delete':
            return covering && sha(owner.mergeCommit) && !!owner.branch &&
                harnessWrite('remove-remote:' + owner.branch) && e.target === 'refs/heads/' + owner.branch &&
                isDeepStrictEqual(p, { branch: owner.branch }) && isDeepStrictEqual(r, { deleted: true }) &&
                ((!owner.adoptedRepairCheckout && !notOwned(store, owner)) || !!maintenanceCandidate(store, owner));
        case 'git-push':
            return (
                covering &&
                p.branch === owner.branch &&
                publishedHead(owner, p.head) && harnessWrite('push:' + p.head) &&
                r.head === p.head &&
                e.target === repo + ':' + owner.branch
            );
        case 'github-pr-create':
            return (
                covering &&
                p.branch === owner.branch &&
                publishedHead(owner, p.head) && harnessWrite('pr-create:' + p.head) &&
                p.base === store.project.target &&
                e.target === repo + ':' + owner.branch &&
                r.number === owner.pr &&
                r.url === owner.prUrl
            );
        case 'github-merge':
            return (
                covering &&
                e.id === owner.mergeIntentId &&
                e.target === owner.prUrl &&
                p.sha === owner.head &&
                r.merged === true &&
                r.sha === owner.mergeCommit
            );
        default:
            return false;
    }
}
