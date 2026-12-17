import { closeSync, fsyncSync, lstatSync, mkdirSync, openSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { Ajv } from 'ajv';
import { sanitize } from '../office/security';
import { digest, sha } from '../store/readback-evidence';
import type { RepairPolicy, RepairRoute, RepairTask } from '../telemetry/repair-routes';
import { command } from '../workers/process';
import { firstQualifiedRepairRoute, repairReviewMatches, selectRepairWorker } from '../workers/quota/repair-selection';
import { repairAvailability, type RepairQualification } from './repair-session-qualification';
import { priorSessions, sessionReceipt } from './repair-session-receipt';
import { proposalArgs, sessionRoot, sessionSandbox } from './repair-session-sandbox';

export type { RepairQualification };
export interface RepairSessionInput {
    dir: string; head: string; id: string; task: RepairTask; policy: RepairPolicy;
    qualification: RepairQualification; schema: object; prompt: string; current: () => boolean;
    reviewFor?: (writer: RepairRoute) => Extract<RepairTask, { stage: 'review' }>;
}
export const sessionLimits = { timeout: 300_000, inactivityTimeout: 120_000 } as const;
const exclusive = { flag: 'wx', mode: 0o600, flush: true };
const held = () => Error('Repair session held. Check qualification, current ownership and any reserved attempt before proceeding.');

function persist(dir: string, name: string, data: object) {
    writeFileSync(join(dir, name), JSON.stringify(data), exclusive);
    const parent = openSync(dir, 'r');
    try { fsyncSync(parent); } finally { closeSync(parent); }
}

/** The supplied durable case directory survives scratch cleanup. A partial or uncertain reservation is never retried. */
export async function repairSession(input: RepairSessionInput, execute = command):
    Promise<{ session: string; provider: 'claude' | 'codex'; model: string; effort: string | null; result: unknown }> {
    const { dir, id, head, prompt, current, reviewFor } = input;
    let scratch: string | undefined;
    try {
        const { task, policy, schema } = structuredClone({ task: input.task, policy: input.policy, schema: input.schema });
        const q = { ...input.qualification, executables: { ...input.qualification.executables } };
        const serial = JSON.stringify(schema), stat = lstatSync(dir);
        if (process.env.VITEST && execute === command || !/^[a-f0-9]{64}$/.test(id) || !/^[a-f0-9]{40}$/.test(head) || !stat.isDirectory() ||
            realpathSync(dir) !== dir || stat.uid !== process.getuid?.() || (stat.mode & 0o077) ||
            !prompt.trim() || Buffer.byteLength(prompt) > 192 * 1024 || Buffer.byteLength(serial) > 64 * 1024 ||
            [dir, homedir(), process.env.OFFICE_DATA_ROOT].some(root => root && (prompt.includes(root) || serial.includes(root))) ||
            sanitize(prompt) !== prompt || sanitize(serial) !== serial || !('type' in schema) || schema.type !== 'object' ||
            !('additionalProperties' in schema) || schema.additionalProperties !== false) throw held();
        const validate = new Ajv().compile(schema);
        const reserved = id + '.attempts.json', receipt = id + '.receipt.json';
        const owned = () => {
            const live = lstatSync(dir);
            return current() === true && live.dev === stat.dev && live.ino === stat.ino && live.uid === stat.uid &&
                live.mode === stat.mode && realpathSync(dir) === dir;
        };
        const inspect = () => owned() && [reserved, receipt].every(name => !lstatSync(join(dir, name), { throwIfNoEntry: false }))
            ? { decisionId: id, head, state: 'unstarted' as const } : undefined;
        scratch = sessionRoot(execute);
        const root = scratch, cwd = join(root, 'work'), schemaPath = join(root, 'schema.json');
        mkdirSync(cwd, { mode: 0o700 });
        writeFileSync(schemaPath, serial, exclusive);
        const runner = (provider: 'claude' | 'codex') => sessionSandbox(root, provider, execute);
        let ready = () => false;
        const chosen = await selectRepairWorker(task, policy, {
            inputs: { schema, cwd, schemaPath }, now: () => new Date(), inspect,
            async availability(route) {
                const seen = await repairAvailability(q, task.stage, route, cwd, owned, runner(route.provider));
                if (seen.state !== 'available') return seen;
                ready = seen.current;
                if (task.stage === 'repair' && reviewFor) {
                    const reviewer = await firstQualifiedRepairRoute(reviewFor(route), policy, seen.current, candidate =>
                        repairAvailability(q, 'review', candidate, cwd, owned, runner(candidate.provider)));
                    if (!reviewer) return { state: 'unknown' };
                    ready = () => seen.current() && reviewer.current();
                }
                return { ...seen, current: ready };
            },
            reserve(claim, attempts) {
                if (!inspect() || claim.decisionId !== id || claim.head !== head) return false;
                persist(dir, reserved, { attempts, qualification: q.sha256, schema: sha(serial), prompt: sha(prompt) });
                return true;
            },
            async start(attempt, invocation) {
                const { provider } = attempt.route, previousSessions = priorSessions(attempt);
                if (!ready()) throw held();
                const raw = await runner(provider)(invocation.program, proposalArgs(attempt.route, invocation.args), {
                    cwd, input: prompt, readOnly: true, ...sessionLimits,
                    checkLaunch() { if (!ready()) throw held(); },
                });
                if (!ready() || Buffer.byteLength(raw) > 8 * 1024 * 1024) throw held();
                const { session, result, ...observed } = sessionReceipt(attempt, cwd, raw, previousSessions, join(root, 'codex'));
                if (validate(result) !== true) throw held();
                const started = { attemptId: attempt.id, session, decisionId: id, cliIdentity: attempt.cliIdentity!, mode: 'new' as const };
                if (task.stage === 'review' && !repairReviewMatches(task, policy, attempt,
                    { attemptId: attempt.id, provider, session, head, readOnly: true }, head, { previousSessions, started })) throw held();
                persist(dir, receipt, { started, observed, provider, head, response: sha(raw), result: digest(result) });
                return { session, provider, model: observed.model, effort: observed.effort, result };
            },
        });
        if (chosen.state !== 'launched' || !owned()) throw held();
        return chosen.result;
    } catch {
        // Neither raw model output nor provider diagnostics belong in a public incident.
        throw held();
    } finally {
        if (scratch) rmSync(scratch, { recursive: true, force: true });
    }
}
