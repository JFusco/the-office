import { PROCESS_WITNESS_MAX_HOLDERS } from './process-generation-program';
import { processWitnessUnavailable, readWitnessRecord, type ProcessWitnessTransport } from './process-witness-transport';

export { openDarwinTransport, PROCESS_WITNESS_INTERPRETER, type ProcessWitnessPins } from './process-witness-runtime';
export { attachProcessWitnessTransport, type ProcessWitnessTransport } from './process-witness-transport';

export interface ProcessWitness {
    arm(pids: readonly number[], timeoutMs: number): Promise<void>;
    observe(pids: readonly number[], timeoutMs: number): Promise<{ holders: string[]; ended: string[] }>;
    close(): Promise<void>;
}

const MAX_TIMEOUT_MS = 10_000;
const KEY = /^([1-9][0-9]{0,9})@([0-9a-f]{16})$/;

function checkTimeout(timeoutMs: number): void {
    if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > MAX_TIMEOUT_MS) throw processWitnessUnavailable();
}

function validPid(pid: number): boolean {
    return Number.isInteger(pid) && pid > 0 && pid <= 0x7fff_ffff;
}

function validPids(pids: readonly number[]): boolean {
    if (pids.length > PROCESS_WITNESS_MAX_HOLDERS || new Set(pids).size !== pids.length) return false;
    for (const pid of pids) if (!validPid(pid)) return false;
    return true;
}

function appear(value: unknown): { key: string; pid: number; generation: bigint } {
    const match = typeof value === 'string' && value.length <= 27 && KEY.exec(value);
    if (!match || match[0] !== value || !validPid(Number(match[1]))) throw processWitnessUnavailable();
    const generation = BigInt(`0x${match[2]}`);
    if (!generation) throw processWitnessUnavailable();
    return { key: match[0], pid: Number(match[1]), generation };
}

/** Each watch owns one instance. Loss of the observer never settles its existing process obligations. */
export function createProcessWitness(open: () => ProcessWitnessTransport): ProcessWitness {
    let transport: ProcessWitnessTransport | undefined;
    let sequence = 0, observed = 0n;
    let armed: Set<number> | undefined;
    let closing: Promise<void> | undefined;
    let busy = false, completed = false, failed = false, closed = false;
    const active = new Map<number, string>();

    async function attempt<T>(timeoutMs: number, work: () => Promise<T>): Promise<T> {
        if (closed || failed) throw processWitnessUnavailable();
        if (busy) {
            failed = true;
            throw processWitnessUnavailable();
        }
        busy = true;
        try {
            checkTimeout(timeoutMs);
            const result = await work();
            if (closed || failed) throw processWitnessUnavailable();
            return result;
        } catch {
            failed = true;
            throw processWitnessUnavailable();
        } finally {
            busy = false;
        }
    }

    return {
        arm(pids, timeoutMs) {
            return attempt(timeoutMs, async () => {
                if (armed || sequence >= Number.MAX_SAFE_INTEGER || !validPids(pids)) throw processWitnessUnavailable();
                transport ??= open();
                const seq = ++sequence;
                const subjects = [...pids];
                const reply = readWitnessRecord(await transport.exchange({ seq, op: 'arm', pids: subjects }, timeoutMs), ['seq']);
                if (reply.seq !== seq) throw processWitnessUnavailable();
                armed = new Set([...active.keys(), ...subjects]);
            });
        },
        observe(pids, timeoutMs) {
            return attempt(timeoutMs, async () => {
                const admitted = armed;
                if (!transport || !admitted || sequence >= Number.MAX_SAFE_INTEGER
                    || !validPids(pids) || pids.some(pid => !admitted.has(pid))) throw processWitnessUnavailable();
                const subjects = [...pids];
                const seq = ++sequence;
                const reply = readWitnessRecord(await transport.exchange({ seq, op: 'observe', pids: subjects }, timeoutMs), ['seq', 'holders', 'ended']);
                if (reply.seq !== seq || !Array.isArray(reply.holders) || reply.holders.length !== subjects.length
                    || !Array.isArray(reply.ended) || reply.ended.length > active.size) throw processWitnessUnavailable();
                const ended = reply.ended.map((value: unknown) => {
                    const { pid, key } = appear(value);
                    if (active.get(pid) !== key) throw processWitnessUnavailable();
                    active.delete(pid);
                    return key;
                });
                const generations = new Set<bigint>();
                let latest = observed;
                const holders = reply.holders.map((value: unknown, index: number) => {
                    const { pid, key, generation } = appear(value);
                    if (pid !== subjects[index]) throw processWitnessUnavailable();
                    const known = active.get(pid);
                    if (known) {
                        if (known !== key) throw processWitnessUnavailable();
                    } else {
                        // Selector-only handles can consume a generation without being reported.
                        if (generation <= observed || generations.has(generation)) throw processWitnessUnavailable();
                        active.set(pid, key);
                        generations.add(generation);
                        if (generation > latest) latest = generation;
                    }
                    return key;
                });
                if (active.size > PROCESS_WITNESS_MAX_HOLDERS) throw processWitnessUnavailable();
                observed = latest;
                armed = undefined;
                completed = true;
                return { holders, ended };
            });
        },
        close() {
            closed = true;
            const seal = completed && !busy && !failed && !armed && !active.size;
            return closing ??= Promise.resolve().then(async () => {
                await transport?.close(seal ? sequence : undefined);
                if (!seal) throw processWitnessUnavailable();
            });
        },
    };
}
