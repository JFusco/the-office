import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../../telemetry/model-routes';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from '../../claude';
import type { Context } from '../request';
import { recoveryOrder, recoveryOutcome } from './recovery-order';
import { studySet, type Review } from './selection';

export interface RecoveryClaim {
    review: Review;
    identity: string;
    provider: Context['provider'];
    revision: string;
    tag: string;
}

const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const revisionPattern = /^[a-f0-9]{40}$/;
const binding = z.strictObject({
    revision: z.string().regex(revisionPattern), provider: z.enum(['claude', 'codex']),
    model: z.string().min(1), effort: z.string().min(1), account: z.string().regex(/^[a-f0-9]{64}$/),
});

function route(provider: Context['provider']) {
    return provider === 'codex'
        ? { model: CODEX_DEFAULT_MODEL, effort: CODEX_DEFAULT_EFFORT }
        : { model: DEVELOPER_MODEL, effort: DEVELOPER_EFFORT };
}

// Read at most one row beyond the experiment cap. Reject gaps and mixed
// settings before using any outcome. Never expose account or code hashes.
export function recoveryHistory(db: DatabaseSync, study: string) {
    const set = studySet(study);
    const rows = db.prepare(`SELECT position, revision, provider, model, effort, account,
        id, approach, attempt, outcome FROM review_recovery WHERE study = ? ORDER BY position LIMIT 41`).all(study);
    let settings: z.infer<typeof binding> | undefined;
    const entries = rows.map(({ position, id, approach, attempt, outcome, ...fields }, i) => {
        if (position !== i + 1) throw Error('Invalid recovery order');
        const current = binding.parse(fields);
        settings ??= current;
        if (!isDeepStrictEqual(settings, current)) throw Error('Inconsistent recovery study');
        return { id, approach, attempt, outcome };
    });
    return { ...recoveryOrder(entries, set), settings, set };
}

// Runs inside the existing exclusive reservation transaction. The sequence
// number and both unique keys are consumed before the client may start.
export function beginRecovery(db: DatabaseSync, claim: RecoveryClaim) {
    const { review, identity, provider, revision, tag } = claim;
    if (!review.recovery || review.run !== undefined || !identity || !/^[a-f0-9]{24}$/.test(tag))
        throw Error('Invalid recovery claim');
    const { study, attempt } = review.recovery;
    const { id, approach } = review;
    const account = digest(study + identity);
    const settings = binding.parse({ revision, provider, ...route(provider), account });
    db.exec(`CREATE TABLE IF NOT EXISTS review_recovery (
        study TEXT NOT NULL, position INTEGER NOT NULL, revision TEXT NOT NULL, provider TEXT NOT NULL,
        model TEXT NOT NULL, effort TEXT NOT NULL, account TEXT NOT NULL, code_hash TEXT NOT NULL,
        id TEXT NOT NULL, approach TEXT NOT NULL, attempt TEXT NOT NULL, outcome TEXT,
        PRIMARY KEY (study, position), UNIQUE (study, id, approach, attempt), UNIQUE (study, code_hash)
    )`);
    const prior = recoveryHistory(db, study);
    if (prior.settings && !isDeepStrictEqual(prior.settings, settings))
        throw Error('Changed recovery settings');
    const next = { id, approach, attempt, outcome: null };
    recoveryOrder([...prior.entries, next], prior.set);

    const position = prior.entries.length + 1;
    const code = digest(study + tag);
    db.prepare(`INSERT INTO review_recovery
        (study, position, revision, provider, model, effort, account, code_hash, id, approach, attempt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(study, position, revision, provider, settings.model, settings.effort, account, code, id, approach, attempt);

    const finish = (outcome?: string) => {
        const value = recoveryOutcome.parse(outcome);
        const result = db.prepare(`UPDATE review_recovery SET outcome = ? WHERE study = ? AND position = ?
            AND revision = ? AND provider = ? AND model = ? AND effort = ? AND account = ? AND code_hash = ?
            AND id = ? AND approach = ? AND attempt = ? AND outcome IS NULL`)
            .run(value, study, position, revision, provider, settings.model, settings.effort, account, code, id, approach, attempt);
        if (result.changes !== 1) throw Error('Missing recovery attempt');
    };
    return { startup: position === 1, finish };
}
