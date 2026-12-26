import { join } from 'node:path';
import { easternDay } from '../../office/clock';
import { CommandFailure, type command } from '../process';
import { boundary } from './boundary';
import { account, codexRevision } from './account';
import { recoveryRevision } from './review/recovery-revision';
import { prompt } from './review/cases';
import { saveRejection } from './review/rejection';
import type { Choice } from './review/reply';
import { exercise } from './exercise';
import { argumentsFor, environment, type Context } from './request';
import { outcome, type Verification } from './result';
import type { reserve } from './slot';
import type { nativeClient } from './client';
import type { confirmRequest } from './approval';

type RecordStatus = 'saved' | 'unavailable';
export type ReportHold = (step: Verification, record?: RecordStatus) => void;
export type Decision = 'declined' | 'held' | 'limit' | 'completed' | 'format-invalid' | 'format-retryable' | Choice;

export async function admit(ctx: Context, slot: ReturnType<typeof reserve>, client: ReturnType<typeof nativeClient>,
    execute: typeof command, approve: typeof confirmRequest, now: () => number, signal: AbortSignal,
    reportHold?: ReportHold, readRevision: () => string = recoveryRevision): Promise<Decision> {
    const options = () => ({ cwd: join(ctx.root, 'empty'), replaceEnv: environment(ctx), timeout: 10_000, signal });
    function active() {
        signal.throwIfAborted();
        slot.assertCurrent();
    }
    async function identify() {
        let err = '', checked = false;
        const postflight = dispatched;
        const loginRevision = ctx.provider === 'codex' && ctx.review?.recovery?.isolatedCodex
            ? codexRevision(ctx) : undefined;
        const out = await execute(client.path, argumentsFor(ctx, 'status'), {
            ...options(), readOnly: true,
            checkLaunch: boundary(ctx, 'status', client, () => {
                if (postflight) signal.throwIfAborted(); else active();
                checked = true;
            }),
            onOutput: (stream, text) => { if (stream === 'stderr' && err.length <= 4096) err += text.slice(0, 4097 - err.length); },
        });
        if (!checked || err.length > 4096) throw Error('Incomplete login');
        const identity = account(ctx, out, err, now());
        if (loginRevision !== undefined && identity !== loginRevision) throw Error('Changed login');
        return identity;
    }

    let dispatched = false;
    let record: RecordStatus | undefined;
    let step: Verification = 'client exit';
    try {
        active();
        const review = ctx.review;
        if (review?.run !== undefined && (ctx.provider !== 'claude' || review.recovery)) return 'declined';
        const revision = review?.recovery ? readRevision() : undefined;
        if (review?.recovery && !revision) return 'declined';
        function verifySource() {
            if (revision !== undefined && readRevision() !== revision) throw Error('Changed recovery checkout');
        }
        const identity = await identify();
        const checkUsage = review?.recovery && revision !== undefined
            ? slot.prepare({ review, identity, provider: ctx.provider, revision, tag: ctx.tag })
            : review?.run !== undefined ? slot.prepare({ review, identity }) : true;
        const start = now();
        const deadline = AbortSignal.any([signal, AbortSignal.timeout(60_000)]);
        if (!await approve(ctx.provider, deadline, checkUsage, review)) return 'declined';
        const current = () => {
            active();
            deadline.throwIfAborted();
            const time = now();
            if (time < start || time - start >= 60_000 || easternDay(time) !== easternDay(start))
                throw Error('Stale approval');
            if (ctx.provider === 'codex' && codexRevision(ctx) !== identity) throw Error('Changed login');
        };
        current();
        if (await identify() !== identity) throw Error('Account changed');
        let stdout = '', failed = false, started = 0;
        try {
            await execute(client.path, argumentsFor(ctx, 'run'), {
                ...options(), timeout: 75_000, input: ctx.review
                    ? prompt(ctx.provider, ctx.review.id, ctx.review.approach, ctx.tag) : exercise(ctx.tag).prompt,
                checkLaunch: boundary(ctx, 'run', client, () => {
                    verifySource();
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
        const decision = outcome(ctx, stdout, started, failed, name => { step = name; }, rejection => {
            record = 'unavailable';
            saveRejection(slot.heldDirectory(), rejection);
            record = 'saved';
        });
        step = 'executable identity';
        client.verify();
        step = 'account confirmation';
        if (await identify() !== identity) throw Error('Changed login');
        if (review?.recovery) step = 'checkout revision';
        verifySource();
        signal.throwIfAborted();
        if (typeof decision === 'object') {
            step = decision.unverified;
            throw Error('Unverified review');
        }
        step = 'reservation release';
        slot.release(decision);
        return decision;
    } catch {
        if (!dispatched) return 'declined';
        reportHold?.(step, record);
        return 'held';
    }
}
