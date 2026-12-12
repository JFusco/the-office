import { lstatSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { acquireDeployLock } from '../release/deploy-lock';
import { checkpoint, remember, type Checkpoint } from './checkpoint';
import { readOffice, type Source } from './read-office';

export const interval = 300;
export const paused = (dir: string) => !!lstatSync(join(dir, 'PAUSE'), { throwIfNoEntry: false });

/** A release and a poll timestamp are not evidence of a new stop. */
function outcome({ observation: { rows, reason, selected } }: Checkpoint) {
    return JSON.stringify([reason, selected, rows]);
}

export async function observe(dir: string, source: Source, now: Date) {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    if (!lstatSync(dir).isDirectory()) throw Error('Invalid observer root');
    // Reuse the atomic PID lock under our private directory. Never take the deployment controller's lock.
    const lock = acquireDeployLock(dir, 'observe');
    try {
        if (paused(dir)) return { status: 'paused' };
        const { pending, last } = checkpoint(dir);
        if (pending) return { status: 'reconcile', reason: 'Prior claim or write needs read-back' };
        if (last?.failures && Date.parse(last.nextAt) > now.getTime()) return { status: 'backoff', nextAt: last.nextAt };
        const { healthRead, ...observation } = await readOffice(source);
        if (paused(dir)) return { status: 'paused' };
        const failed = observation.reason !== 'observed';
        const failures = failed ? Math.min(5, (last?.failures ?? 0) + 1) : 0;
        const delay = Math.min(3600, interval * 2 ** Math.max(0, failures - 1));
        const observedAt = now.toISOString();
        const next: Checkpoint = { version: 1, observedAt,
            nextAt: new Date(now.getTime() + 1000 * delay).toISOString(), failures, observation };
        const escalate = observation.reason === 'Office unavailable' && last?.outageEscalatedAt === undefined;
        if (escalate) next.outageEscalatedAt = observedAt;
        else if (!healthRead && last?.outageEscalatedAt) next.outageEscalatedAt = last.outageEscalatedAt;
        const changed = !last || outcome(last) !== outcome(next);
        if (changed || failed) remember(dir, next);
        return { status: 'checked', mode: 'observe', model: null, changed, ...next, escalate };
    } finally { lock.release(); }
}
