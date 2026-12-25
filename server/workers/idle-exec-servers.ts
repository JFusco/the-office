import type { ProcessTable } from './process-table';

// Consume only known pairs before the subcommand. Never search through a prompt or a flag terminator.
function isExecServer(command: string[]): boolean {
    for (let at = 1; at < command.length; at += 2) {
        const flag = command[at], value = command[at + 1] || '';
        if (flag === 'exec-server') return /^--[a-z]/.test(value);
        if (flag === '--enable' && /^[a-z][a-z0-9_]*$/.test(value)) continue;
        if ((flag === '-c' || flag === '--config') && /^[a-zA-Z0-9_.-]+=/.test(value)) continue;
        return false;
    }
    return false;
}

/**
 * Codex `exec-server` processes that are running nothing. An exec-server registers this machine as a remote
 * environment and holds no session transcript; it can act only by starting child processes, so one with no
 * child is idle. This is the single place a command line is read, and only to name this one subcommand.
 */
export function idleExecServers({ parents, commands }: Pick<ProcessTable, 'parents' | 'commands'>): number[] {
    const busy = new Set(parents.values());
    return [...commands].filter(([pid, command]) => isExecServer(command) && !busy.has(pid)).map(([pid]) => pid);
}
