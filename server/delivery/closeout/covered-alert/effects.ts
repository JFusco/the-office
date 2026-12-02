import { originalClaimIds } from './original-claims';
import { accountedWrite, type OwnerCloseoutBoard } from './accounted-write';
import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue, EffectIntent, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { activeEffectId } from '../../harness/effect';
import { subjectEffects } from '../../recovery/dashboard/subject-effects';

export function matchesCoveredCloseIntent(store: Pick<Store, 'project'>, record: DependabotAlertIssue, e: EffectIntent, key: 'close' | 'close-comment') {
    return e.work.kind === 'delivery' && e.work.projectId === store.project.id && e.work.id === record.id &&
        e.attemptId === record.id && e.target === store.project.repository + '#' + record.issue &&
        e.authorization === 'office-harness' && e.operation === (key === 'close' ? 'github-issue-close' : 'github-issue-comment') &&
        isDeepStrictEqual(e.payload, { alert: record.alert }) && isDeepStrictEqual(e.expectedState, { key });
}

export function coveredEffects(store: Store, record: DependabotAlertIssue, job: TicketJob, owner: TicketJob, active = '', closeoutBoard?: OwnerCloseoutBoard) {
    const binding = record.covered!;
    const src = store.project.repository + '#' + record.issue,
        url = 'https://github.com/' + store.project.repository;
    const adoptions = store.state.coordination?.adoptions?.filter((a) => a.pr === owner.pr || a.url === owner.prUrl) ?? [];
    if (
        adoptions.some((a) => a.pr !== owner.pr || a.url !== owner.prUrl || 'GH-' + a.issue !== owner.key || a.status !== 'adopted')
    )
        throw new Error('Conflicting covering delivery adoption.');
    const identities = [
        record.id,
        binding.card,
        binding.board + ':' + binding.card,
        src,
        store.project.repository + ':' + job.branch,
        binding.claim,
        ...originalClaimIds(store, job),
        binding.worker,
        binding.session
    ].filter(Boolean);
    const original = subjectEffects(store, job, identities, { populatedOnly: true });
    const ownerAttempts = (store.state.workLog ?? [])
        .filter((w) => w.requestId === owner.id)
        .flatMap((w) => [w.id, w.claimId || '', w.sessionId]);
    const related = subjectEffects(store, owner, [
        owner.prUrl,
        binding.ownerCard,
        binding.board + ':' + binding.ownerCard,
        ...(closeoutBoard?.ownerPrCard ? [closeoutBoard.ownerPrCard, binding.board + ':' + closeoutBoard.ownerPrCard] : []),
        store.project.repository + ':' + owner.branch,
        ...adoptions.map((a) => a.id),
        ...ownerAttempts
    ], { populatedOnly: true });
    const effects = [...new Map([...original, ...related].map((e) => [e.id, e])).values()];
    const close = activeEffectId(store, 'harness:' + record.id + ':close'),
        note = activeEffectId(store, 'harness:' + record.id + ':close-comment');
    for (const e of effects) {
        if (e.work.id === record.id && (e.id === close || e.id === note)) {
            const key = e.id === close ? 'close' : 'close-comment';
            if (!matchesCoveredCloseIntent(store, record, e, key))
                throw new Error('Alert close intent belongs to another operation.');
            if (e.status === 'verified' && e.receipt != null) continue;
            if (
                e.id === active ||
                ((!active || (active === note && e.id === close && store.getEffect(note)?.status === 'verified')) &&
                    ['dispatching', 'uncertain', 'prepared'].includes(e.status))
            )
                continue;
        }
        if (e.status === 'rejected' && (!e.dispatchedAt || e.notLandedAt)) continue;
        if (e.status !== 'verified' || e.receipt == null) throw new Error('Unsettled subject Effect ' + e.id);
        if (
            !accountedWrite(
                store,
                record,
                job,
                owner,
                e,
                adoptions.map((a) => a.id),
                closeoutBoard
            )
        )
            throw new Error('Unaccounted historical Effect ' + e.id);
    }
    const mergeEffects = related.filter((e) => e.operation === 'github-merge' && e.status === 'verified');
    if (owner.mergeIntentId || mergeEffects.length) {
        const merged = mergeEffects[0],
            receipt = merged?.receipt as { sha?: string; merged?: boolean } | undefined;
        if (
            mergeEffects.length !== 1 ||
            merged.id !== owner.mergeIntentId ||
            merged.attemptId !== owner.id ||
            (merged.payload as { sha?: string }).sha !== owner.head ||
            receipt?.merged !== true ||
            receipt.sha !== owner.mergeCommit
        )
            throw new Error('Missing exact verified covering merge Effect.');
    }
    const issue = effects.find((e) => e.work.id === record.id && e.operation === 'github-issue-create' && e.status === 'verified');
    if (
        issue &&
        ((issue.receipt as { number?: number }).number !== record.issue ||
            (issue.receipt as { url?: string }).url !== url + '/issues/' + record.issue ||
            issue.target !== store.project.repository + '#' + record.id)
    )
        throw new Error('Tracking issue creation receipt changed.');
    return effects;
}
