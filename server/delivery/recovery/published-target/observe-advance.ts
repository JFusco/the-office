import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { digest } from '../../../store/readback-evidence';
import { inspectRetainedEffects } from '../retained-candidate/effects';
import { advanceSubject } from './advance-subject';
import { advanceProof } from './advance-proof';
import { advanceAssessment } from './advance-assessment';
import type { Store } from '../../../store/store';
import type { ReleaseIdentity } from '../../../office/release-identity';
import type { Execute } from '../../publication/original-git';
import type { PublishedTargetEpisode, PublishedTargetObservation } from '../../../../src/contracts/published-target';

const sha = z.string().regex(/^[0-9a-f]{40}$/);
const hash = z.string().regex(/^[0-9a-f]{64}$/);
const packet = z.object({ job: z.string().uuid(), episode: hash, worker: z.string().uuid(), claim: z.string().uuid(),
    failureAt: z.string().datetime(), published: sha, retained: sha, admittedTarget: sha, target: sha, release: sha,
    previous: z.union([z.literal(''), hash]) }).strict();

function history(episode: PublishedTargetEpisode) {
    let previous = '', from = episode.input.target;
    const records = episode.observations ?? [];
    for (const { seal, ...record } of records) {
        if (digest(record) !== seal || digest(record.input) !== record.id || record.input.episode !== episode.id ||
            record.input.job !== episode.input.job || record.input.previous !== previous || record.ancestry.from !== from ||
            record.ancestry.to !== record.input.target) throw new Error('The saved observation history changed.');
        previous = record.id;
        from = record.input.target;
    }
    return records;
}

export async function recordPublishedTargetAdvance(store: Store, key: unknown, value: unknown, raw: Execute, release: () => ReleaseIdentity) {
    const parsed = packet.safeParse(value);
    if (!parsed.success || store.project.provider !== 'github' || typeof key !== 'string' || !/^GH-[1-9]\d*$/.test(key) ||
        !Number.isSafeInteger(Number(key.slice(3)))) return { kind: 'invalid-request' } as const;
    const input = parsed.data, id = digest(input);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.id === input.job);
    const job = jobs?.[0], episodes = job?.publishedTargets?.filter(e => e.id === input.episode), named = episodes?.[0];
    if (jobs?.length !== 1 || !job || episodes?.length !== 1 || !named) return { kind: 'invalid-subject' } as const;
    let observation: PublishedTargetObservation | null = null;
    const report = (gap?: string) => ({ kind: 'published-target-assessment' as const, observation,
        assessment: advanceAssessment(store, job, input, gap) });
    try {
        const records = history(named);
        observation = records.find(o => o.id === id) ?? null;
        const local = () => advanceSubject(store, job, input, release());
        const before = local(), last = records.at(-1);
        if (!observation && (last?.id ?? '') !== input.previous) throw new Error('The preceding observation changed.');
        if (!observation && last?.input.target === input.target) observation = last;
        const from = observation?.ancestry.from ?? last?.input.target ?? input.admittedTarget;
        const ledger = inspectRetainedEffects(store, job, input.retained);
        const proof = await advanceProof(store, job, named, input, from, raw);
        observation = store.transaction(() => {
            const current = history(named);
            const raced = current.find(o => o.id === id);
            if (raced) observation = raced;
            if (observation && observation.id !== current.at(-1)?.id) throw new Error('A later saved observation supersedes this target.');
            const after = local();
            if (!observation && (current.at(-1)?.id ?? '') !== input.previous) throw new Error('The preceding observation changed.');
            if (after.episode !== named || after.fingerprint !== before.fingerprint) throw new Error('The original delivery or native writer evidence changed.');
            if (!isDeepStrictEqual(ledger, inspectRetainedEffects(store, job, input.retained))) throw new Error('The scoped Effects changed during inspection.');
            if (!observation) {
                const observedAt = store.clock.now().toISOString();
                if (!(Date.parse(observedAt) > Date.parse(after.failure.at))) throw new Error('The observation must be later than the saved writer failure.');
                if (last && Date.parse(observedAt) < Date.parse(last.observedAt)) throw new Error('The Office clock predates the preceding observation.');
                const record = { id, input, observedAt, failure: structuredClone(after.failure), writer: after.writer,
                    ...proof, push: named.input.push, ownership: named.ownership, field: after.field,
                    effects: { count: ledger.length, digest: digest(ledger) } };
                const appended = { ...record, seal: digest(record) };
                (named.observations ??= []).push(appended);
                return appended;
            }
            return observation;
        });
        return report();
    } catch (error) {
        const message = error instanceof Error ? error.message.trim() : '';
        const detail = message.replace(/^(?:Error\s*:\s*)+/, '');
        return report(detail && detail !== 'Error' ? message : 'Observation evidence is unavailable.');
    }
}
