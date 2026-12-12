import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { keychainKeySource } from '../github/identity/app-key';
import { fetchTransport, InstallationTokens } from '../github/identity/installation-token';
import { canonicalDigest } from '../github/identity/route-entry';
import type { command } from '../workers/process';
import { appTrial } from './app-trial';
import { withTrialCheckpoint } from './trial-checkpoint';
import { trialProvider } from './trial-provider';
import { requireTrial } from './trial-proof';
import { checkTrialCheckout, trialRequest } from './trial-request';

const verbs = z.enum(['preview', 'qualify', 'inspect', 'reconcile', 'promote', 'revoke']);
const lifetime = 300000;

/** An explicit, time-limited confirmation of the exact preview. The manual command is never exposed to a model. */
export async function trialCommand(args: string[], cwd: string, execute: typeof command, now = Date.now) {
    const [verb, data, file, confirmation] = args;
    const mode = verbs.parse(verb);
    const confirming = mode === 'qualify' || mode === 'promote' || mode === 'revoke';
    requireTrial(args.length === (confirming ? 4 : 3));
    const { input, bot, config } = trialRequest(data, file);
    const { id, action } = input;
    return withTrialCheckpoint(data, mode, id, async session => {
        const { store } = session;
        let expires = 0;
        const current = () => now() <= expires && isDeepStrictEqual(trialRequest(data, file), { input, bot, config });
        const issuer = new InstallationTokens(config.appId, keychainKeySource(execute, config.keySource), fetchTransport);
        const provider = trialProvider(store, bot, cwd, execute);
        const checkout = mode === 'preview' || mode === 'qualify' ? await checkTrialCheckout(input, cwd, execute) : null;
        const trial = appTrial({ ...session, bot, issuer, config, enabled: () => session.enabled() && current() }, {
            ...provider,
            async preState(payload) {
                const observed = await provider.preState(payload) as { branch?: string; base?: string };
                if (payload.kind !== 'issue')
                    requireTrial(checkout && observed.base === checkout.base &&
                        (payload.kind === 'push' || payload.kind === 'draft' || observed.branch === checkout.branch));
                return observed;
            },
            async credentialCheck(payload) {
                requireTrial(isDeepStrictEqual(checkout, await checkTrialCheckout(input, cwd, execute)));
                await provider.credentialCheck(payload);
            },
        });
        const confirm = (operation: string, evidence: unknown) => {
            const at = confirming ? Number(confirmation.split('.')[0]) : now();
            const digest = canonicalDigest({ operation, at, input, bot, data, evidence });
            const value = at + '.' + digest;
            if (confirming) {
                expires = at + lifetime;
                requireTrial(Number.isSafeInteger(at) && at <= now() && current() && confirmation === value);
            }
            return value;
        };
        if (mode === 'preview' || mode === 'qualify') {
            const observation = await trial.preview(id, action);
            const approval = confirm('qualify', { checkout, observation });
            if (mode === 'preview') return { id, bot, ...observation, checkout, approval };
            return trial.qualify(id, action, observation.beforeDigest, observation.revokes);
        }
        const original = store.getEffect(id);
        requireTrial(original && isDeepStrictEqual(action, original.payload));
        if (mode === 'reconcile') return trial.reconcile(id);
        const result = trial.inspect(id);
        if (mode === 'inspect') return { ...result, promote: confirm('promote', original), revoke: confirm('revoke', original) };
        confirm(mode, original);
        return mode === 'promote' ? trial.promote(id) : trial.revoke(id);
    });
}
