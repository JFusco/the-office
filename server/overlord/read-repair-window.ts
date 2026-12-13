import { isDeepStrictEqual } from 'node:util';

interface Health {
    serviceInstanceId: string; release: unknown;
    fence: { status: string }; busy: boolean;
    repairResumes: { enabled: boolean; invalid?: boolean };
}

const clock = { now: () => performance.now(), sleep: (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms)) };
const idleBudget = 120000;

/** Only a bound repair can wait for routine Office work. Restart the local incident
 * read from scratch after any busy sample. Never repeat an Effect, build or launch. */
export async function readRepairWindow<H extends Health, R extends { incidents: { id: string }[] }>(
    initial: (next: () => Promise<H | null>) => Promise<H | null>,
    health: (signal?: AbortSignal) => Promise<H>, load: (signal?: AbortSignal) => Promise<R>, id: string, idle: boolean,
    current?: () => boolean, time = clock,
) {
    const waiting = idle && current !== undefined;
    const controller = waiting ? new AbortController() : undefined;
    const signal = controller?.signal;
    const deadline = time.now() + idleBudget;
    const valid = () => !waiting || !signal?.aborted && time.now() < deadline && current();
    const next = async () => {
        if (!valid()) return null;
        const info = await health(signal);
        return valid() ? info : null;
    };
    const read = async () => {
        const first = await initial(next);
        if (!first) return null;
        const same = (h: H) => h.fence.status === 'open' && h.repairResumes.enabled && !h.repairResumes.invalid &&
            h.serviceInstanceId === first.serviceInstanceId && isDeepStrictEqual(h.release, first.release) &&
            isDeepStrictEqual(h.repairResumes, first.repairResumes);
        let info = first, previous: unknown;
        for (let attempt = 0; attempt < 25 && valid() && same(info); attempt++) {
            if (!idle || !info.busy) {
                const raw = await load(signal);
                const latest = await next();
                if (!latest || !same(latest)) return null;
                if (waiting) {
                    const matches = raw.incidents.filter(item => item.id === id);
                    if (matches.length !== 1 || previous && !isDeepStrictEqual(previous, matches[0])) return null;
                    previous = structuredClone(matches[0]);
                }
                if (!idle || !latest.busy) return valid() ? { info, raw, latest } : null;
            }
            if (!waiting || attempt === 24 || !valid()) return null;
            await time.sleep(Math.min(5000, Math.max(0, deadline - time.now())));
            const retry = await next();
            if (!retry) return null;
            info = retry;
        }
        return null;
    };
    if (!controller) return read();

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        const expired = new Promise<null>(resolve => {
            timer = setTimeout(() => {
                resolve(null);
                controller.abort();
            }, idleBudget);
        });
        return await Promise.race([expired, read()]);
    } finally {
        clearTimeout(timer);
    }
}
