import { setImmediate as nextTurn } from 'node:timers/promises';
import type { command } from '../../workers/process';

/** Bound the preceding inventory to a living, directly owned detached child of the pinned Node loop. */
export async function verifyEditorLeaderLifetime(execute: typeof command, pid: number, limit: () => number,
    stillPending: () => boolean) {
    if (!Number.isSafeInteger(pid) || pid < 1 || pid > 0x7fffffff || !stillPending()) return false;
    const output = await execute('/bin/ps', ['-p', String(pid), '-o', 'pid=,pgid=,state='], {
        timeout: limit(), replaceEnv: { PATH: '/bin:/usr/bin:/usr/sbin:/sbin', LC_ALL: 'C' },
    });
    // Use only ordinary running/sleeping states. In particular, E marks an exiting process
    // even before it becomes a zombie. The directly spawned editor leads its own group.
    const row = /^[ \t]*(\d+)[ \t]+(\d+)[ \t]+[RSIU][<Ns+]*[ \t]*\n?$/.exec(output);
    if (!row || row[0] !== output || row[1] !== String(pid) || row[2] !== String(pid)) return false;
    // This must cross an event-loop turn. A microtask can run between callbacks in libuv's
    // synchronous waitpid batch. If the PID was reused before ps read it, the original
    // child had already been reaped, and its owning loop delivers that exit before this turn.
    await nextTurn();
    limit();
    return stillPending();
}
