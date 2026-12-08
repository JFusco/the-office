import type { Execute } from '../../publication/original-git';
import { boundedOutput } from '../../closeout/covered-alert/bounded-output';
import { auditGhOptions, ghConfigIsCurrent, supportedGh, type ProviderRead } from '../workflow-audit/transport';

/** Fixed observation calls use the raw executor, outside the service's metered request runner. */
export async function inspectionReads(execute: Execute, cwd: string, configIsCurrent = ghConfigIsCurrent) {
    const deadline = performance.now() + 90_000;
    async function invoke(args: string[]) {
        const remaining = deadline - performance.now();
        if (remaining <= 0) throw new Error('Inspection deadline elapsed');
        return boundedOutput(execute, 'gh', args, {
            ...auditGhOptions, cwd, timeout: Math.min(remaining, 15_000),
            env: { ...auditGhOptions.env, GH_HOST: 'github.com', GH_PAGER: 'cat' },
            envRemove: [...auditGhOptions.envRemove, 'GH_DEBUG'],
        }, 2 * 1024 * 1024);
    }
    let ready = false;
    try {
        ready = configIsCurrent() && (await invoke(['--version'])).split('\n', 1)[0].split(/\s+/)[2] === supportedGh;
    } catch { /* The report retains local evidence when provider reads are unavailable. */ }
    return async (args: string[]): Promise<ProviderRead<unknown>> => {
        if (performance.now() >= deadline) return { reason: 'budget-exhausted' };
        if (!ready || !configIsCurrent()) return { reason: 'provider-transport-unavailable' };
        try {
            const value: unknown = JSON.parse(await invoke(args));
            return performance.now() >= deadline ? { reason: 'budget-exhausted' } : { value };
        } catch {
            return { reason: performance.now() >= deadline ? 'budget-exhausted' : 'provider-read-unavailable' };
        }
    };
}
