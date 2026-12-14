import { randomUUID } from 'node:crypto';
import { renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { hoursReports } from './hours-approval';
import { recoveryKey } from './drive-key';
import type { RecoveryTarget } from './check-incidents';

export type Drive = { port: number; request: typeof fetch };
type Request = { instance: string; commit: string; targets: RecoveryTarget[] };
const limit = 128 * 1024;
const summary = z.strictObject({
    hours: hoursReports.optional(), at: z.iso.datetime(), outcome: z.enum(['idle', 'deferred', 'over-limit', 'not-configured', 'unconfirmed', 'received']),
    targets: z.int().nonnegative(), verified: z.int().nonnegative(), held: z.int().nonnegative(), waiting: z.int().nonnegative(),
});
const response = z.strictObject({ hours: hoursReports.optional(), cases: z.array(z.strictObject({
    key: z.string().regex(/^[a-f0-9]{64}$/), state: z.enum(['verified', 'held', 'waiting']),
    reason: z.string().max(160).regex(/^[ -~]*$/),
})).max(100) });
const path = (dir: string) => join(dir, 'last-drive.json');

/** Local status never requests work. The server owns individual case history and reconciliation. */
export function recoveryStatus(dir: string) {
    let configured = false;
    try { recoveryKey(dir); configured = true; } catch { /* No usable opt-in. */ }
    const file = readBoundedNoFollowSync(path(dir), limit, { singleLink: true });
    let lastDrive: z.infer<typeof summary> | null = null;
    if ('text' in file) {
        try { lastDrive = summary.parse(JSON.parse(file.text)); } catch { /* Untrusted or interrupted status file. */ }
    }
    return { configured, owner: configured ? 'Overlord' : null, lastDrive };
}

async function readCases(reply: Response) {
    if (!reply.ok || reply.redirected || !reply.body || Number(reply.headers.get('content-length')) > limit)
        throw Error('Recovery response unavailable');
    const reader = reply.body.getReader(), bytes = Buffer.alloc(limit);
    let offset = 0;
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (offset + value.length > limit) {
            await reader.cancel();
            throw Error('Oversized recovery response');
        }
        bytes.set(value, offset);
        offset += value.length;
    }
    return response.parse(JSON.parse(bytes.toString('utf8', 0, offset)));
}

/** Submit one whole, fresh batch. Never retry a lost response here. Keep counts and bounded hours findings only. */
export async function driveOffice(dir: string, drive: Drive, input: Request | null, at: string, permitted: () => boolean) {
    let hours: z.infer<typeof hoursReports> | undefined;
    const counts = { verified: 0, held: 0, waiting: 0 };
    const record = (outcome: z.infer<typeof summary>['outcome']) => {
        const result = { at, outcome, targets: input?.targets.length ?? 0, ...counts, ...(hours ? { hours } : {}) };
        const temporary = path(dir) + '.' + randomUUID();
        writeFileSync(temporary, JSON.stringify(result), { flag: 'wx', mode: 0o600 });
        try { renameSync(temporary, path(dir)); } finally { rmSync(temporary, { force: true }); }
        return result;
    };
    if (!input) return record('deferred');
    const { instance, commit, targets } = input;
    if (!targets.length) return record('idle');
    if (targets.length > 16 || targets.reduce((n, row) => n + row.digests.length, 0) > 100) return record('over-limit');
    const body = JSON.stringify({ instance, commit, targets });
    if (Buffer.byteLength(body) > limit) return record('over-limit');
    let key: string;
    try { key = recoveryKey(dir); } catch { return record('not-configured'); }
    if (!permitted()) return record('deferred');
    try {
        const reply = await drive.request('http://127.0.0.1:' + drive.port + '/api/overlord/recoveries', {
            method: 'POST', redirect: 'error', signal: AbortSignal.timeout(210_000), body,
            headers: { 'content-type': 'application/json', 'x-office-overlord': key },
        });
        const { cases, hours: findings } = await readCases(reply);
        hours = findings;
        for (const row of cases) counts[row.state]++;
    } catch { return record('unconfirmed'); }
    return record('received');
}
