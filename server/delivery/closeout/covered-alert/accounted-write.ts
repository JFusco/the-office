import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue, EffectIntent, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { admittedOwners } from '../../intake/admitted-assignees';

const sha = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{40}$/.test(v);

/** Account for each verified historical write on its own subject. Unrecognized mutations stay pending. */
export function accountedWrite(
    store: Store,
    record: DependabotAlertIssue,
    job: TicketJob,
    owner: TicketJob,
    e: EffectIntent,
    adoptionIds: string[]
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
    if (!p || !r || !e.dispatchedAt || (e.writer && (e.writer.projectId !== store.project.id || e.writer.repository !== repo)))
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
    switch (e.operation) {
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
        case 'github-pr-body':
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
        case 'git-push':
            return (
                covering &&
                p.branch === owner.branch &&
                p.head === owner.head &&
                r.head === owner.head &&
                e.target === repo + ':' + owner.branch
            );
        case 'github-pr-create':
            return (
                covering &&
                p.branch === owner.branch &&
                p.head === owner.head &&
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
