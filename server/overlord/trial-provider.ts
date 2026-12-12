import { isDeepStrictEqual } from 'node:util';
import { operatorRollbackCredential, type WriteCredential } from '../github/identity/child-credentials';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import type { TrialProvider } from './app-trial';
import type { RepairAction } from './repair-action';
import type { Bot } from './repair-activation';
import { requireProof, TrialGitHub } from './trial-github';
import { beforeIssue, createIssue, readIssue } from './trial-issue';
import { trialAction, trialBefore, trialReceipt } from './trial-proof';
import { beforePull, readPull, sendPull } from './trial-pull';
import { beforePush, checkPush, pushBranch, readPush } from './trial-push';

// Provider diagnostics can contain request data. Only return fixed errors to Effects.
async function guarded<T>(stage: string, work: () => Promise<T>) {
    try { return await work(); }
    catch { throw Error('Office App trial ' + stage + ' failed'); }
}

/** One operator preflight, one installation-scoped dispatch, independent read-back under the original writer. */
export function trialProvider(store: Store, bot: Bot, cwd: string, execute: typeof command): TrialProvider {
    const github = new TrialGitHub(store, structuredClone(bot), cwd, execute);
    let previewed: RepairAction | undefined;
    const checked = new WeakMap<WriteCredential, RepairAction>();
    return {
        preState: input => guarded('preflight', () => withWriteCredential(operatorRollbackCredential(), async () => {
            previewed = undefined;
            const { payload: action } = trialAction('provider', input);
            requireProof((await github.read('user')).login === OPERATOR_LOGIN);
            await github.checkRepository();
            const fields = action.kind === 'issue' ? await beforeIssue(github, action) :
                action.kind === 'push' ? await beforePush(github, action) : await beforePull(github, action);
            const before = trialBefore(github.bot, action, { kind: action.kind, repositoryId: github.bot.repositoryId, ...fields });
            previewed = action;
            return before;
        })),
        credentialCheck: input => guarded('credential check', async () => {
            const credential = github.app();
            checked.delete(credential);
            const action = previewed;
            previewed = undefined;
            requireProof(action && isDeepStrictEqual(input, action));
            await github.checkRepository();
            if (action.kind === 'push') await checkPush(github);
            checked.set(credential, action);
        }),
        dispatch: input => guarded('dispatch', async () => {
            const credential = github.app(), action = checked.get(credential);
            checked.delete(credential);
            requireProof(action && isDeepStrictEqual(input, action));
            const record = action.kind === 'issue' ? await createIssue(github, action) :
                action.kind === 'push' ? await pushBranch(github, action) : await sendPull(github, action);
            return trialReceipt(action, { record });
        }),
        readBack: (input, original) => guarded('read-back', async () => {
            github.app();
            const { payload: action, operation, target } = trialAction(original.id, input);
            const { writer, dispatchedAt } = original;
            const { botId, botLogin, repositoryId, installationId, appId } = github.bot;
            requireProof(original.operation === operation && original.target === target && isDeepStrictEqual(original.payload, action) &&
                writer?.principal === 'app' && writer.installationId === installationId && writer.repositoryId === repositoryId &&
                writer.appId === appId && writer.login === botLogin && writer.botId === botId &&
                Date.parse(dispatchedAt) <= store.clock.now().getTime());
            const before = trialBefore(github.bot, action, (original.expectedState as { before: unknown }).before);
            await github.checkRepository();
            const record = action.kind === 'issue' ? await readIssue(github, action, dispatchedAt) :
                action.kind === 'push' ? await readPush(github, action, dispatchedAt) :
                    await readPull(github, action, before, dispatchedAt);
            const receipt = trialReceipt(action, { record });
            requireProof(original.receipt === null || isDeepStrictEqual(original.receipt, receipt));
            const transition = action.kind === 'push' || action.kind === 'merge' ? action.kind + ':' + action.head : action.kind;
            return { verified: true, receipt, requireUnchangedIntent: true, qualification: {
                record, target, transition, actor: { login: botLogin, id: botId }, observedAt: store.clock.now().toISOString(),
            } };
        }),
    };
}
