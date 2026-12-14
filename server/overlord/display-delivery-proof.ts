import { isDeepStrictEqual as same } from 'node:util';
import { changeDigest } from '../github/identity/write-boundary';
import { displayPins } from '../incidents/display-release';
import type { DisplaySpec } from '../incidents/display-spec';
import { sha } from '../store/readback-evidence';
import type { Store } from '../store/store';
import type { Follow } from './follow-repair';
import { RepairAction, repairAction } from './repair-action';
import { digest } from './repair-case';
import { reviewedRepair } from './reviewed-repair';
import { positive, repo, web } from './trial-github';
import { trialBefore, trialReadback } from './trial-proof';

const hash = (value: unknown) => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);

/** Read historical decisions and App receipts only. No live credentials or activation
 * are needed, and none of these checks returns a capability to publish again. */
export function verifiedDisplayDelivery(row: Follow, spec: DisplaySpec, store: Store, repositoryId: number) {
    const { key, source, issue, pr, candidate, review, verified } = row;
    const { preflight, approve } = row.reviews ?? {};
    if (!spec.control || !positive(issue) || !positive(pr) || issue === pr || !candidate || !review ||
        !preflight || !approve || !hash(preflight.comparison) || preflight.comparison !== approve.comparison ||
        candidate.test !== spec.test || candidate.testDigest !== displayPins(spec).regression ||
        !same(candidate.files, [{ path: spec.file, mode: '100644', change: 'modify' },
            { path: spec.test, mode: '100644', change: 'add' }])) return false;
    const branch = 'codex/' + issue + '-repair-' + key.slice(0, 12), { head } = candidate;
    const reviewed = reviewedRepair(candidate, review, key, source, branch);
    if (!reviewed || approve.fingerprint !== review.fingerprint || approve.sessionHash !== sha(review.reviewer) ||
        new Set([sha(candidate.writer), preflight.sessionHash, approve.sessionHash]).size !== 3) return false;
    for (const [step, record, target] of [['preflight', preflight, source], ['approve', approve, head]] as const)
        if (record.outcome !== 'approved' || record.decisionId !== digest([key, step, target]) || record.head !== target ||
            !hash(record.fingerprint) || !hash(record.result) || !hash(record.sessionHash)) return false;

    const inputs = { issue: { claim: key, labels: ['area:ui', 'bug'] }, push: { branch, head },
        draft: { issue, branch, head }, ready: { pr, head }, merge: { pr, ...reviewed } };
    const pull = web + '/pull/' + pr;
    const records = { issue: web + '/issues/' + issue, push: repo + ':' + branch + '@' + head, draft: pull, ready: pull, merge: pull };
    let actor: string | undefined;
    for (const kind of ['issue', 'push', 'draft', 'ready', 'merge'] as const) {
        const id = digest([key, kind, inputs[kind]]);
        if (verified[kind] !== id) return false;
        const effect = store.getEffect(id), writer = effect?.writer;
        if (!effect || effect.id !== id || effect.status !== 'verified' || effect.authorization !== 'office-repair' ||
            !same(effect.work, { projectId: store.project.id, kind: 'reconciliation', id: key }) ||
            writer?.principal !== 'app' || writer.repository !== repo || writer.projectId !== store.project.id ||
            writer.repositoryId !== repositoryId || !positive(writer.botId) || !positive(writer.appId) ||
            !positive(writer.installationId) || writer.grant.kind !== 'activation' || !writer.grant.activationEffectId) return false;
        const bot = { botLogin: writer.login, botId: writer.botId, appId: writer.appId, installationId: writer.installationId, repositoryId };
        actor ??= digest(bot);
        const action = RepairAction.parse(effect.payload), { operation, target, route } = repairAction(action);
        const expected = effect.expectedState as { source?: string; before?: unknown };
        if (actor !== digest(bot) || action.kind !== kind || operation !== effect.operation || target !== effect.target ||
            writer.operation !== route.operation || expected?.source !== source ||
            !same(writer.binding, { adapter: operation, target, expectedDigest: changeDigest(effect) }) ||
            'head' in action && action.head !== head || 'branch' in action && action.branch !== branch ||
            'pr' in action && action.pr !== pr || action.kind === 'issue' && !action.body.includes(key) ||
            action.kind === 'draft' && !action.body.includes(review.receipt)) return false;
        const before = trialBefore(bot, action, expected.before);
        if ('base' in before && before.base !== source || 'branch' in before && before.branch !== branch ||
            before.kind === 'merge' && before.testedTree !== reviewed.tree) return false;
        const saved = trialReadback(bot, effect, action, { verified: true, receipt: effect.receipt,
            qualification: effect.qualification }, new Date(effect.verifiedAt));
        if (saved.receipt.record !== records[kind] || !(Date.parse(effect.verifiedAt) <= store.clock.now().getTime())) return false;
    }
    return true;
}
