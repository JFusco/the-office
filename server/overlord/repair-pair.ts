import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import type { RepairTask } from '../telemetry/repair-routes';
import { command } from '../workers/process';
import { firstQualifiedRepairRoute } from '../workers/quota/repair-selection';
import type { FollowPolicy } from './follow-policy';
import { accountHeld, reviewTask, workerPolicy } from './follow-worker';
import { repairAvailability, type RepairQualification } from './repair-session-qualification';
import { sessionRoot, sessionSandbox } from './repair-session-sandbox';

/** Probe the same preferred routes before spending a case. Only explicit unavailability permits
 * another choice. Dispatch still needs a new check, reservation and independent native receipts. */
export async function repairPairReady(config: FollowPolicy, data: string, current: () => boolean, execute = command): Promise<boolean> {
    let scratch: string | undefined;
    try {
        if (config.mode !== 'deliver' || !config.grant || !current()) return false;
        const qualification: RepairQualification = { checks: config.checks, sha256: config.sha256,
            executables: { ...config.executables }, held: provider => accountHeld(data, provider) };
        const root = scratch = sessionRoot(execute);
        const cwd = join(root, 'work');
        mkdirSync(cwd, { mode: 0o700 });
        const proofs: (() => boolean)[] = [current];
        const ready = () => proofs.every(check => check() === true);
        const first = async (task: RepairTask) => {
            const result = await firstQualifiedRepairRoute(task, workerPolicy, ready, route =>
                repairAvailability(qualification, task.stage, route, cwd, current, sessionSandbox(root, route.provider, execute)));
            if (!result) return;
            proofs.push(result.current);
            return result.qualified;
        };
        if (!await first({ stage: 'investigate' })) return false;
        const writer = await first({ stage: 'repair', risk: 'isolated' });
        if (!writer) return false;
        // No worker session exists yet. The claim identifies this route comparison only.
        return !!await first(reviewTask(config, { ...writer, session: config.grant.claim }, config.grant.source)) && ready();
    } catch { return false; }
    finally { if (scratch) rmSync(scratch, { recursive: true, force: true }); }
}
