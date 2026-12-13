import { isDeepStrictEqual } from 'node:util';
import { readDescriptionHistory, uneditedDescription } from '../delivery/publication/description-history';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import type { RepairAdmission } from './authorize-repair';
import { branchQuality, observedCreation } from './branch-quality';
import { followAction } from './follow-action';
import type { Follow } from './follow-repair';
import { repairAction, type RepairAction } from './repair-action';
import { digest } from './repair-case';
import { repo, type TrialGitHub, web } from './trial-github';
import { trialBefore, trialReadback } from './trial-proof';

type Gate = NonNullable<RepairAdmission['branchGate']>;
type PullDescription = { title?: unknown; body?: unknown; created_at?: unknown };

function originalEffect(github: TrialGitHub, row: Follow, action: Extract<RepairAction, { kind: 'push' | 'draft' }>,
    input: object, record: string) {
    const { store, bot } = github;
    const id = digest([row.key, action.kind, input]);
    const effect = row.verified[action.kind] === id && store.getEffect(id);
    if (!effect || effect.status !== 'verified' || effect.id !== id ||
        effect.authorization !== 'office-repair' || !isDeepStrictEqual(effect.work, {
            projectId: store.project.id, kind: 'reconciliation', id: row.key,
        })) return;
    const { operation, target, payload, route } = repairAction(action), writer = effect.writer;
    const expected = effect.expectedState as { source?: string; before?: unknown } | null;
    if (!(effect.operation === operation && effect.target === target && isDeepStrictEqual(effect.payload, payload) &&
        expected?.source === row.source &&
        writer?.principal === 'app' && writer.login === bot.botLogin && writer.operation === route.operation &&
        writer.repository === repo && writer.projectId === store.project.id && writer.botId === bot.botId &&
        writer.appId === bot.appId && writer.installationId === bot.installationId && writer.repositoryId === bot.repositoryId)) return;
    const { dispatchedAt, verifiedAt } = effect;
    const sent = new Date(dispatchedAt), verified = new Date(verifiedAt);
    if (!Number.isFinite(sent.getTime()) || !Number.isFinite(verified.getTime()) ||
        sent.toISOString() !== dispatchedAt || verified.toISOString() !== verifiedAt || verified > store.clock.now()) return;
    try {
        const before = trialBefore(bot, action, expected.before);
        if (!('base' in before) || before.base !== row.source) return;
        const saved = trialReadback(bot, effect, action, { verified: true, receipt: effect.receipt,
            qualification: effect.qualification }, verified);
        if (saved.receipt.record === record) return { dispatchedAt, verifiedAt, observedAt: saved.qualification.observedAt };
    } catch { return; }
}

/** The draft itself is the only checklist write. Rebuild the exact original draft from fresh branch
 * evidence before promotion and merge. An edit (even one later undone) or another attempt stops it. */
export async function branchChecklist(github: TrialGitHub, row: Follow, main: string, pull?: PullDescription): Promise<Gate> {
    const { candidate, review, issue, source, pr } = row;
    if (!candidate || !review || !issue || source !== main || candidate.base !== source) return {};
    const { branch, head, tree } = candidate;
    const push = originalEffect(github, row, { kind: 'push', branch, head, force: false }, { branch, head }, repo + ':' + branch + '@' + head);
    if (!push) return { refused: 'Verify the original App push receipt for repair branch Quality.' };
    const quality = await branchQuality(github, { branch, head, tree, source }, push);
    if (quality.state === 'pending') return {};
    if (quality.state === 'refused') return { refused: quality.reason };
    const { proof, pushedAt } = quality;
    if (!pr) return { proof };
    const action = followAction(row, 'draft', { issueLabels: [], branchGate: { proof } });
    if (action.kind !== 'draft' || pull?.title !== action.title || pull.body !== action.body) return { proof };
    const draft = originalEffect(github, row, action, { issue, branch, head }, web + '/pull/' + pr);
    if (!draft || Date.parse(draft.dispatchedAt) < Date.parse(push.verifiedAt)) return { proof };
    const createdAt = observedCreation(pull.created_at, draft);
    if (createdAt === undefined || createdAt < pushedAt) return { proof };
    try {
        const history = await withWriteCredential(operatorRollbackCredential(), () =>
            readDescriptionHistory(github.store, (program, args, options) => github.execute(program, args, {
                ...options, cwd: github.cwd, readOnly: true, env: { GH_HOST: 'github.com' },
            }), pr, true));
        return { proof, original: history.state === 'OPEN' && history.head === head && history.base === 'main' &&
            history.branch === branch && history.title === action.title && history.body === action.body &&
            Date.parse(history.createdAt) === createdAt && uneditedDescription(history) };
    } catch { return { proof }; }
}
