import { changeDigest } from '../../../server/github/identity/write-boundary';
import { displayPins } from '../../../server/incidents/display-release';
import { followAction } from '../../../server/overlord/follow-action';
import type { Follow } from '../../../server/overlord/follow-repair';
import { repairAction } from '../../../server/overlord/repair-action';
import { digest } from '../../../server/overlord/repair-case';
import { reviewedRepair, type Candidate } from '../../../server/overlord/reviewed-repair';
import { repo, web } from '../../../server/overlord/trial-github';
import { sha } from '../../../server/store/readback-evidence';
import type { Store } from '../../../server/store/store';
import { merge, source } from '../incidents/display-fixture';
import { AT } from '../incidents/incident-fixture';
import { issue, type laterDisplay } from '../incidents/later-display-fixture';
import { diagnostic } from './follow-checkpoint-fixture';
import { proof } from './repair-fixture';

export function displayDelivery(f: ReturnType<typeof laterDisplay>, store: Store): Follow {
    const { key, id, spec } = f;
    const pr = 39, head = 'd'.repeat(40), tree = 'f'.repeat(40), branch = 'codex/' + issue + '-repair-' + key.slice(0, 12);
    const testDigest = displayPins(spec).regression;
    const candidate: Candidate = { claim: key, base: source, branch, head, tree, testDigest, writer: 'writer', isolated: true, test: spec.test,
        files: [{ path: spec.file, mode: '100644', change: 'modify' }, { path: spec.test, mode: '100644', change: 'add' }],
        red: { commit: source, testDigest, cause: key, failure: 'assertion', isolated: true },
        green: { commit: head, testDigest, passed: true, isolated: true } };
    const review = { ...proof().review, fingerprint: digest(candidate) };
    const record = { outcome: 'approved' as const, result: digest('verdict'), comparison: digest('comparison') };
    const reviews = {
        preflight: { ...record, fingerprint: digest('proposal'), decisionId: digest([key, 'preflight', source]), head: source, sessionHash: sha('other') },
        approve: { ...record, fingerprint: review.fingerprint, decisionId: digest([key, 'approve', head]), head, sessionHash: sha(review.reviewer) },
    };
    const row: Follow = { id, key, source, issue, pr, candidate, review, reviews, merge, fixEvent: f.binding.eventId, reason: 'waiting',
        policy: digest('withdrawn'), stage: 'release', instance: 'previous', diagnosis: { route: 'display', summary: 'timer' }, verified: {} };
    const labels = ['bug', 'area:ui'], inputs = { issue: { claim: key, labels: [...labels].sort() }, push: { branch, head },
        draft: { issue, branch, head }, ready: { pr, head }, merge: { pr, ...reviewedRepair(candidate, review, key, source, branch)! } };
    const { repositoryId } = diagnostic, pull = { repositoryId, base: source, pr, head, branch };
    const before = { issue: { repositoryId, absent: true }, push: { repositoryId, absent: true, base: source },
        draft: { repositoryId, absent: true, base: source, head }, ready: { ...pull, draft: true },
        merge: { ...pull, draft: false, qualityRun: 2, attempt: 1, testedCommit: 'c'.repeat(40), testedTree: tree } };
    const at = AT.toISOString(), actor = { login: 'fixture[bot]', id: 37 }, projectId = store.project.id;
    for (const kind of ['issue', 'push', 'draft', 'ready', 'merge'] as const) {
        const effect = digest([key, kind, inputs[kind]]);
        row.verified[kind] = effect;
        const { operation, target, payload, route } = repairAction(followAction(row, kind, { issueLabels: labels }));
        const record = kind === 'issue' ? web + '/issues/' + issue : kind === 'push' ? repo + ':' + branch + '@' + head : web + '/pull/' + pr;
        const transition = kind === 'merge' || kind === 'push' ? kind + ':' + head : kind;
        const intent = { id: effect, operation, target, payload };
        store.putEffect({ ...intent, work: { projectId, kind: 'reconciliation', id: key }, authorization: 'office-repair',
            status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, error: '', elapsedMs: 0, attemptId: 'original',
            expectedState: { source, before: { kind, ...before[kind] } }, receipt: { record },
            qualification: { target, transition, record, actor, observedAt: at },
            writer: { principal: 'app', repository: repo, repositoryId, operation: route.operation, projectId, login: actor.login,
                appId: 17, botId: actor.id, installationId: 19, grant: { kind: 'activation', activationEffectId: kind },
                binding: { adapter: operation, target, expectedDigest: changeDigest(intent) } } });
    }
    return row;
}
