import { accessSync, constants, realpathSync, statSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';
import { claudeRepairArguments } from './claude';
import { codexRepairArguments } from './codex';
import type { RepairRoute } from '../telemetry/repair-routes';

export type RepairCli = { provider: RepairRoute['provider']; path: string; identity: string };
export interface RepairInputs { schema: object; schemaPath: string; cwd: string }

/** Bind the physical executable used for a service qualification. Never consult PATH on dispatch. */
export function repairCli(provider: RepairCli['provider'], path: string): RepairCli | undefined {
    try {
        if (!isAbsolute(path)) return;
        const physical = realpathSync(path);
        accessSync(physical, constants.X_OK);
        const file = statSync(physical, { bigint: true });
        if (!file.isFile()) return;
        const identity = createHash('sha256').update([provider,physical,file.dev,file.ino,file.size,file.ctimeNs].join('\0')).digest('hex');
        return Object.freeze({ provider, path: physical, identity });
    } catch { return; }
}

export function qualifiedCli(cli: RepairCli, route: RepairRoute) {
    const current = repairCli(route.provider, cli.path);
    return cli.provider === route.provider && !!current && current.identity === cli.identity && current.path === cli.path;
}

/** The worker owner supplies the same validated schema and checkout used by the contract check. */
export function repairInvocation(cli: RepairCli, route: RepairRoute, id: string, input: RepairInputs) {
    if (!qualifiedCli(cli, route) || !isAbsolute(input.cwd) || !isAbsolute(input.schemaPath)) return;
    const args = route.provider === 'claude' ? claudeRepairArguments(route, input.schema, id)
        : codexRepairArguments(route, input.schemaPath, input.cwd);
    return { program: cli.path, cwd: input.cwd, args };
}
