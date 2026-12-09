/**
 * A command's deadline or stall limit that is decided only after Node has delivered an exit already waiting.
 * Node runs an overdue timer before the poll phase that delivers a child's exit, so after an event-loop stall
 * a command that finished in time would otherwise be stopped as timed out.
 */
export function exitAwareDeadline(milliseconds: number, leaderExited: () => boolean, stop: () => void) {
    let check: ReturnType<typeof setImmediate> | undefined, again: ReturnType<typeof setTimeout> | undefined, settled = false;
    const expire = () => {
        if (settled || check) return;
        // An immediate runs after the poll phase, so a pending exit is seen first.
        check = setImmediate(() => {
            if (!leaderExited()) return stop();
            // `close` settles the command on its exit code. Helpers holding its pipes get one more deadline, no more.
            again = setTimeout(stop, milliseconds);
        });
    };
    /** The command closed: nothing is left to decide. */
    const clear = () => { settled = true; clearImmediate(check); clearTimeout(again); };
    return { expire, clear };
}
