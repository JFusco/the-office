/** Supervisor callbacks for the one maintenance editor command. The PID remains in memory. */
export interface EditorNativeObserver {
    spawned(workerId: string, pid: number): void;
    exited(workerId: string, pid: number, code: number | null, signal: NodeJS.Signals | null): void;
    drained(workerId: string, pid: number, clean: boolean): void;
}

export interface EditorNativeCommandBinding {
    workerId: string;
    observer: EditorNativeObserver;
}

/** Retain exact child events while separating observer faults from the command's own result. */
export function monitorEditorNativeCommand(binding: EditorNativeCommandBinding | undefined, pid: number | undefined) {
    if (!binding || !pid) return undefined;
    const { workerId, observer } = binding;
    let spawned = false, callbackFailed = false;
    let exit: { code: number | null; signal: NodeJS.Signals | null } | undefined;

    function notify(callback: () => unknown): void {
        try {
            const result = callback();
            if (result instanceof Promise) {
                callbackFailed = true;
                void result.catch(() => {});
            }
        } catch { callbackFailed = true; }
    }

    return {
        spawned() {
            spawned = true;
            notify(() => observer.spawned(workerId, pid));
        },
        exited(code: number | null, signal: NodeJS.Signals | null) {
            exit = { code, signal };
            notify(() => observer.exited(workerId, pid, code, signal));
        },
        drained(clean: boolean): boolean {
            notify(() => observer.drained(workerId, pid, clean && spawned && exit?.code === 0 && exit.signal === null && !callbackFailed));
            return !callbackFailed;
        },
    };
}
