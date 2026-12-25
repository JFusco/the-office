import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { userInfo } from 'node:os';
import { join } from 'node:path';
import { randomBytes, randomUUID } from 'node:crypto';
import { command } from '../process';
import { admit, type Decision, type ReportHold } from './admit';
import { confirmSettings } from './approval';
import { nativeClient } from './client';
import { schema } from './request';
import { selection } from './review/selection';
import { reserve } from './slot';

// This entry point is not registered as a worker, scheduler action, or HTTP command.
export async function manual(args: string[], signal: AbortSignal, reportHold?: ReportHold): Promise<Decision | 'disabled' | 'busy'> {
    const [flag, provider] = args;
    const review = selection(args);
    if ((!review && (args.length !== 2 || flag !== '--enable')) || (provider !== 'codex' && provider !== 'claude') ||
        process.platform !== 'darwin' || process.arch !== 'arm64' || !process.stdin.isTTY || !process.stdout.isTTY ||
        process.env.VITEST || signal.aborted) return 'disabled';

    const { username: user, homedir: home } = userInfo();
    let slot;
    try { slot = reserve(join(home, '.office-subscription'), Date.now); }
    catch { return 'busy'; }
    try {
        const client = nativeClient(provider, home);
        const root = mkdtempSync('/private/tmp/office-subscription-');
        try {
            mkdirSync(join(root, 'temp'));
            mkdirSync(join(root, 'empty'));
            writeFileSync(join(root, 'output.json'), JSON.stringify(schema), { flag: 'wx', mode: 0o600 });
            return await admit({ root, home, user, provider, review, session: randomUUID(), tag: randomBytes(12).toString('hex') }, slot, client,
                command, confirmSettings, Date.now, signal, reportHold);
        } finally { rmSync(root, { recursive: true, force: true }); }
    } finally { slot.close(); }
}
