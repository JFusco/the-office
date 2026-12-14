import { parentPort, Worker, workerData } from 'node:worker_threads';
import { postedProjects } from './session-context-client';
import { scanSessions, type InventoryScan } from './session-bridge';

type Result = Awaited<ReturnType<InventoryScan>>;
type Request = { projects: Parameters<InventoryScan>[0]; workers: ReadonlySet<number> };
const role = 'office-session-inventory';
const port = parentPort;

// Keep native calls, serial context reads and Git lookups together. A busy Office
// loop now delays only the final reply. The existing context reader retains its
// own thread, deadlines and per-file checkpoints across scans.
if (port && workerData === role) {
    port.on('message', async ({ projects, workers }: Request) => {
        try { port.postMessage(await scanSessions(projects, workers)); }
        catch { port.postMessage(null); }
    });
}

function unavailable(reason: string): Result {
    return { sessions: new Map(), commons: new Map(), coverageComplete: false,
        sources: [{ name: 'Session inventory', ok: false, detail: `The inventory worker could not complete (${reason}). Ownership remains unverified.` }] };
}

/** One client per Office. SessionBridge coalesces simultaneous refresh requests. */
export function inventoryWorker(start = () => new Worker(new URL('./session-inventory-worker.ts', import.meta.url), { workerData: role }),
    timeout = 120_000): InventoryScan {
    let current: Worker | undefined;
    let pending: ((result: Result | null, reason?: string) => void) | undefined;

    function running() {
        if (current) return current;
        const worker = start();
        const stopped = (reason: string) => {
            if (current !== worker) return;
            current = undefined;
            pending?.(null, reason);
        };
        // Source details are public diagnostics. Worker errors can contain private input.
        worker.on('error', () => stopped('worker error'));
        worker.on('exit', code => stopped(`exit ${code}`));
        worker.on('message', (result: Result | null) => {
            if (current === worker) pending?.(result);
        });
        return current = worker;
    }

    return (projects, workers) => new Promise<Result>(resolve => {
        if (pending) { resolve(unavailable('a scan is already in progress')); return; }
        let worker: Worker;
        try { worker = running(); }
        catch { resolve(unavailable('the worker could not start')); return; }
        worker.ref();
        // This is a liveness watchdog only. It cannot grant freshness to a late reply.
        const timer = setTimeout(() => finish(null, `no answer within ${timeout} ms`), timeout);
        const finish = (result: Result | null, reason = 'the scan failed or its result could not be posted') => {
            clearTimeout(timer);
            pending = undefined;
            if (!result && worker === current) {
                current = undefined;
                void worker.terminate();
            }
            worker.unref();
            resolve(result ?? unavailable(reason));
        };
        pending = finish;
        try { worker.postMessage({ projects: postedProjects(projects), workers } satisfies Request); }
        catch { finish(null, 'the scan request could not be posted'); }
    });
}
