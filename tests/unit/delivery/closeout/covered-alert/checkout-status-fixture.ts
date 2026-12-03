import { isDeepStrictEqual } from 'node:util';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import { candidateStatusGit, candidateStatusProfile, candidateStatusSandbox } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';

export const shortStatus = ['status', '--porcelain'];
export const branchStatus = ['--no-optional-locks', 'status', '--porcelain=v2', '-z', '--branch', '--untracked-files=all', '--ignore-submodules=none'];

export function assertProtectedStatus(program: string, args: string[]) {
    const [flag, profile, git, monitorFlag, monitor, adviceFlag, advice, ...status] = args;
    if (program !== candidateStatusSandbox || flag !== '-p' || profile !== candidateStatusProfile ||
        git !== candidateStatusGit || monitorFlag !== '-c' || monitor !== 'core.fsmonitor=false' ||
        adviceFlag !== '-c' || advice !== 'advice.graftFileDeprecated=false' ||
        (!isDeepStrictEqual(status, shortStatus) && !isDeepStrictEqual(status, branchStatus)))
        throw new Error('Unexpected fixture status command.');
    return status;
}

export function traceStatus(args: string[], options: Parameters<Execute>[2], body: Record<string, unknown>[] = []) {
    const events = [
        { event: 'version', evt: '2' },
        { event: 'start', argv: args.slice(2) },
        { event: 'cmd_name', name: 'status' },
        ...body,
        { event: 'exit', code: 0 },
        { event: 'atexit', code: 0 },
    ];
    const trace = events.map(row => JSON.stringify({ ...row, sid: 'fixture-session' }) + '\n').join('');
    options?.onOutput?.('stderr', trace.slice(0, 43));
    options?.onOutput?.('stderr', trace.slice(43));
}
