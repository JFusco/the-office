import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { pushHookChain } from '../github/identity/push-destination';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { approvedBot } from './publication-identity';
import type { RepairAction } from './repair-action';
import type { Bot } from './repair-activation';
import { requireProof, TrialGitHub } from './trial-github';
import { trialAction, trialBefore } from './trial-proof';
import { trialProvider } from './trial-provider';

export interface PublicationInput {
    store: Store; data: string; cwd: string; repositoryId: number; hook: string; action: RepairAction;
}

/** Use the fixed provider's complete pre-state checks, including full Quality and review evidence before a merge.
 * Repository inventory reads never inherit a mutation token. */
export function publicationReader(input: PublicationInput, bot: Bot, execute: typeof command) {
    const { store, cwd, hook } = input;
    const { payload: action } = trialAction('publication', input.action);
    const provider = trialProvider(store, bot, cwd, execute);
    const github = new TrialGitHub(store, bot, cwd, execute);
    const git = async (...args: string[]) => (await execute('git', args, { cwd, readOnly: true, timeout: 30000 })).trim();
    const observe = () => withWriteCredential(operatorRollbackCredential(), async () => {
        try {
            const before = trialBefore(bot, action, await provider.preState(action));
            const base = await github.branchHead('main');
            if (action.kind === 'issue') return { before, base };
            requireProof('base' in before && before.base === base && base !== action.head);
            const branch = await git('branch', '--show-current');
            requireProof(branch === ('branch' in action ? action.branch : 'branch' in before && before.branch) &&
                await git('rev-parse', 'HEAD') === action.head && await git('status', '--porcelain') === '' &&
                await git('merge-base', base, action.head) === base);
            if (before.kind === 'merge') requireProof(await git('rev-parse', 'HEAD^{tree}') === before.testedTree);
            if (action.kind === 'push') requireProof(hook === await pushHookChain(execute, cwd));
            if ('pr' in action) {
                const row = await github.get('pulls/' + action.pr);
                requireProof(row.user?.id === bot.botId && row.user.login === bot.botLogin && row.user.type === 'Bot' &&
                    row.head?.ref === branch && row.head.sha === action.head && row.base?.sha === base &&
                    row.state === 'open' && row.draft === (action.kind === 'ready') && row.auto_merge === null);
            }
            return { before, base, branch };
        } catch { throw Error('Office publication pre-state could not be verified'); }
    });
    return { provider, observe };
}

export async function publicationEvidence(input: PublicationInput, execute = command): Promise<{
    base?: string; branch?: string; testedCommit?: string; testedTree?: string;
}> {
    const bot = approvedBot(input.data, input.repositoryId, input.hook);
    const { before, ...evidence } = await publicationReader(input, bot, execute).observe();
    return before.kind === 'merge' ? { ...evidence, testedCommit: before.testedCommit, testedTree: before.testedTree } : evidence;
}
