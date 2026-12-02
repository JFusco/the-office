import { lstatSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { isAbsolute, join } from 'node:path';
import { parse } from 'yaml';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

export const logArchiveLimit = 1024 * 1024;
export const supportedGh = '2.100.0';
export const auditGhOptions = {
    readOnly: true, probeGitHubQuota: false,
    env: { GH_NO_UPDATE_NOTIFIER: '1', GH_NO_EXTENSION_UPDATE_NOTIFIER: '1', GH_TELEMETRY: '0', GH_PROMPT_DISABLED: '1' },
    envRemove: ['GH_FORCE_TTY'],
};
export type ReadGap = 'provider-read-unavailable' | 'budget-exhausted' | 'provider-transport-unavailable';
export type ProviderRead<T> = { value: T } | { reason: ReadGap };

export function ghConfigIsCurrent(root = process.env.GH_CONFIG_DIR || join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'gh')) {
    try {
        if (!isAbsolute(root) || !lstatSync(root).isDirectory() || realpathSync(root) !== root) return false;
        const config = readBoundedBytesNoFollowSync(join(root, 'config.yml'), 128 * 1024);
        return 'bytes' in config && String(parse(config.bytes.toString('utf8'), { maxAliasCount: 0 })?.version) === '1';
    } catch { return false; }
}

export async function readWorkflowBinary(execute: GitHubDelivery['execute'], args: string[], options: Parameters<GitHubDelivery['execute']>[2], limit: number) {
    const scratch = mkdtempSync(join(realpathSync(tmpdir()), 'office-workflow-audit-'));
    try {
        const stdoutPath = join(scratch, 'response');
        await execute('gh', [...args, '--allow-escape-sequences'], { ...options, stdoutPath, stdoutLimit: limit });
        const read = readBoundedBytesNoFollowSync(stdoutPath, limit);
        if (!('bytes' in read)) throw new Error('Bounded binary response unavailable');
        return { bytes: read.bytes, sha256: read.sha256 };
    } finally { rmSync(scratch, { recursive: true, force: true }); }
}

export function workflowAuditTransport(delivery: GitHubDelivery, now = () => performance.now(), configIsCurrent = ghConfigIsCurrent) {
    const deadline = now() + 90_000, { execute, store } = delivery;
    const args = (path: string) => ['api', '--hostname', 'github.com', '--method', 'GET', 'repos/' + store.project.repository + '/' + path];
    const opts = { ...auditGhOptions, cwd: store.project.repo };
    const budgetExhausted = new Error('Workflow audit read budget exhausted');
    const dispatch: GitHubDelivery['execute'] = (program, argv, options) => {
        const remaining = deadline - now();
        if (remaining <= 0) throw budgetExhausted;
        return execute(program, argv, { ...options, timeout: Math.min(15_000, remaining) });
    };
    let ready = false;
    async function request<T>(read: () => Promise<T>): Promise<ProviderRead<T>> {
        if (now() >= deadline) return { reason: 'budget-exhausted' };
        if (!ready || !configIsCurrent()) return { reason: 'provider-transport-unavailable' };
        try {
            const value = await read();
            return now() > deadline ? { reason: 'budget-exhausted' } : { value };
        } catch (error) {
            return { reason: error === budgetExhausted || now() >= deadline ? 'budget-exhausted' : 'provider-read-unavailable' };
        }
    }
    return {
        async establish() {
            if (!configIsCurrent()) return;
            try {
                const output = await dispatch('gh', ['--version'], opts);
                ready = output.split('\n', 1)[0].split(/\s+/)[2] === supportedGh && configIsCurrent();
            } catch { /* Provider access remains unavailable. */ }
        },
        json(path: string): Promise<ProviderRead<unknown>> {
            return request(async () => JSON.parse(await dispatch('gh', args(path), opts)));
        },
        binary(path: string, limit: number) {
            return request(() => readWorkflowBinary(dispatch, args(path), opts, limit));
        },
    };
}
export type WorkflowAuditTransport = ReturnType<typeof workflowAuditTransport>;
