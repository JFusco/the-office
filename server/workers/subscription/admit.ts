import { join } from 'node:path';
import { easternDay } from '../../office/clock';
import { CommandFailure, type command } from '../process';
import { boundary } from './boundary';
import { account, codexRevision } from './account';
import { exercise } from './exercise';
import { argumentsFor, environment, type Context } from './request';
import { outcome } from './result';
import type { reserve } from './slot';
import type { nativeClient } from './client';
import type { confirmSettings } from './approval';

export type Decision = 'declined' | 'held' | 'limit' | 'completed';

export async function admit(ctx: Context, slot: ReturnType<typeof reserve>, client: ReturnType<typeof nativeClient>,
    execute: typeof command, approve: typeof confirmSettings, now: () => number, signal: AbortSignal): Promise<Decision> {
    const options = () => ({ cwd: join(ctx.root, 'empty'), replaceEnv: environment(ctx), timeout: 10_000, signal });
    function active() {
        signal.throwIfAborted();
        slot.assertCurrent();
    }
    async function identify() {
        let err = '', checked = false;
        const postflight = dispatched;
        const out = await execute(client.path, argumentsFor(ctx, 'status'), {
            ...options(), readOnly: true,
            checkLaunch: boundary(ctx, 'status', client, () => {
                if (postflight) signal.throwIfAborted(); else active();
                checked = true;
            }),
            onOutput: (stream, text) => { if (stream === 'stderr' && err.length <= 4096) err += text.slice(0, 4097 - err.length); },
        });
        if (!checked || err.length > 4096) throw Error('Incomplete login');
        return account(ctx, out, err, now());
    }

    let dispatched = false;
    try {
        active();
        const identity = await identify(), start = now();
        const deadline = AbortSignal.any([signal, AbortSignal.timeout(60_000)]);
        if (!await approve(ctx.provider, deadline)) return 'declined';
        const current = () => {
            active();
            deadline.throwIfAborted();
            const time = now();
            if (time < start || time - start >= 60_000 || easternDay(time) !== easternDay(start))
                throw Error('Stale approval');
            if (ctx.provider === 'codex' && codexRevision(ctx.home) !== identity) throw Error('Changed login');
        };
        current();
        if (await identify() !== identity) throw Error('Account changed');
        let stdout = '', failed = false, started = 0;
        try {
            await execute(client.path, argumentsFor(ctx, 'run'), {
                ...options(), timeout: 75_000, input: exercise(ctx.tag).prompt,
                checkLaunch: boundary(ctx, 'run', client, () => {
                    current();
                    started = now();
                    slot.dispatch();
                    dispatched = true;
                }),
                onOutput: (stream, text) => { if (stream === 'stdout') stdout += text; },
            });
        } catch (error) {
            if (!(error instanceof CommandFailure && error.nativeExitCode && !error.interrupted)) throw error;
            failed = true;
        }
        if (!dispatched || signal.aborted) throw Error('Unverified launch');
        const decision = outcome(ctx, stdout, started, failed);
        client.verify();
        if (await identify() !== identity) throw Error('Changed login');
        signal.throwIfAborted();
        slot.release();
        return decision;
    } catch { return dispatched ? 'held' : 'declined'; }
}
