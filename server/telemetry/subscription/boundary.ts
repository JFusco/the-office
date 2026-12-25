import type { CommandOptions } from '../../workers/spawn-command';
import { isDeepStrictEqual } from 'node:util';
import { join, isAbsolute } from 'node:path';
import { claudeDiscussionArguments, DEVELOPER_MODEL } from '../../workers/claude';
import { codexDiscussionArguments } from '../../workers/codex';
import { codexNotifyArguments } from '../../workers/codex-notify';
import { CODEX_EFFORTS } from '../model-routes';
import { codexPricedModels } from '../price-table';

export type Provider = 'claude' | 'codex';
export interface Invocation {
    executable: string;
    args: readonly string[];
    cwd: string;
    env: Readonly<Record<string, string | undefined>>;
}
export interface Selection {
    provider: Provider;
    model: string;
    effort: string;
    root: string;
    args: readonly string[];
}

// An allowlist protects reports even when a model override or a native field contains private text.
// Membership says nothing about the account, entitlement, price or actual charge.
export const knownModel = (value: unknown) => typeof value === 'string' &&
    (value === DEVELOPER_MODEL || codexPricedModels().includes(value)) ? value : null;
export const knownEffort = (value: unknown) => typeof value === 'string' && CODEX_EFFORTS.some(x => x === value) ? value : null;

export function rehearsalEnvironment(root: string) {
    return { HOME: join(root, 'home'), BRAIN_DATA_ROOT: join(root, 'brain'), PATH: root, TMPDIR: root,
        OFFICE_DATA_ROOT: join(root, 'office'), CODEX_HOME: join(root, 'home'), CLAUDE_CONFIG_DIR: join(root, 'home') };
}

// The only tool-free reference commands in this rehearsal. Keep the adapters authoritative.
export function discussion(provider: Provider, model: string, effort: string) {
    return provider === 'claude' ? claudeDiscussionArguments({}, 'id')
        : [...codexDiscussionArguments('schema', '.', { model, effort }), ...codexNotifyArguments(provider), '-'];
}

/** Compare before discarding the synthetic invocation. Return only closed facts, never a command or digest. */
export function compareBoundary(selected: Selection, child: Invocation) {
    const { provider, model, effort, root } = selected;
    const args = child.args;
    const option = (flag: string) => {
        const index = args.indexOf(flag);
        return index >= 0 && args.lastIndexOf(flag) === index ? args[index + 1] : undefined;
    };
    const efforts = args.filter((value, i) => args[i - 1] === '-c' && value.startsWith('model_reasoning_effort='));
    const pinned = option('--model') === model && (provider === 'claude' ? option('--effort') === effort :
        efforts.length === 1 && efforts[0] === 'model_reasoning_effort=' + JSON.stringify(effort));
    const values: Record<string, string> = {};
    for (const key in child.env) {
        const value = child.env[key];
        if (value !== undefined) Object.defineProperty(values, key, { value, enumerable: true });
    }
    const matches = isAbsolute(root) && child.executable === join(root, provider) &&
        child.cwd === join(root, 'fixture') && isDeepStrictEqual(values, rehearsalEnvironment(root)) &&
        isDeepStrictEqual(selected.args, args) && pinned;
    return { provider, requestedModel: model === 'fixture' ? 'fixture' : knownModel(model), requestedEffort: knownEffort(effort), matches,
        toolFreeReference: matches && isDeepStrictEqual(args, discussion(provider, model, effort)) };
}
export type Boundary = ReturnType<typeof compareBoundary>;

// For injected command runners only. Preserve any existing refusal, snapshot selection before
// handoff and contain diagnostic failures. The observer receives only the redacted comparison.
export function observeLaunch(selected: Selection, record: (facts: Boundary) => void,
    prior?: CommandOptions['checkLaunch']): NonNullable<CommandOptions['checkLaunch']> {
    const original = { ...selected, args: [...selected.args] };
    return (...parameters) => {
        prior?.(...parameters);
        const [executable, args, cwd, env] = parameters;
        try { record(compareBoundary(original, { executable, args, cwd: cwd ?? '', env })); }
        catch { /* Unavailable diagnostics cannot change dispatch. */ }
    };
}
