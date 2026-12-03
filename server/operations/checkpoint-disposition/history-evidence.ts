import { z } from 'zod';
import type { DailyCheckpoint, OfficeEvent } from '../../../src/shared';
import { canonicalDigest } from '../../github/identity/route-entry';
import { admissionJournalHandoff, admissionJournalMarker, admissionsSince } from '../../store/admission-journal';
import { verifyWorkLedgerContinuity } from '../../store/work-ledger-continuity';
import type { Store } from '../../store/store';
import { historyInventory, retainedSources } from './history-inventory';
import { verifyEventContinuity } from './event-continuity';
import { verifyTimingContinuity } from './timing-continuity';
import { identity, instant, sha256 } from './receipt';

const release = z.literal('4abdef268d0185bcfaa8774fc1e7c2a053730abc');
const anchor = z.strictObject({ id: z.number().int().positive(), sha256 });
const reference = z.strictObject({ id: identity, sha256 });
const journalGeneration = z.string().regex(/^[a-f0-9]{32}$/);
const journalBoundary = z.strictObject({ generation: journalGeneration, throughSequence: z.number().int().nonnegative() });
const ledgerBoundary = z.strictObject({ generation: journalGeneration, throughRows: z.number().int().nonnegative() });
const episode = {
    database: z.string().min(1), project: identity, repository: identity, checkpointSha256: sha256, release,
    requestedAt: instant, startedAt: instant, endedAt: instant,
};
const episodeSchema = z.object(episode);
export const historyEvidence = z.strictObject({
    ...episode,
    before: anchor, after: anchor, provenance: reference,
    coverage: z.record(z.enum(retainedSources), reference),
});
const guardWitness = z.strictObject({
    ...episode,
    kind: z.literal('checkpoint-guard-trace'), checkpointId: identity, invocationId: identity,
    frames: z.tuple([z.literal('checkpoint-pump'), z.literal('GitHubMaintenance.request'), z.literal('maintenancePolicies')]),
    outcome: z.literal('threw-before-maintenance-admission'), error: z.string(), finish: anchor,
});
const sourceWitness = z.strictObject({
    ...episode, kind: z.literal('checkpoint-source-export'), source: z.enum(retainedSources),
    origin: identity, openedAt: instant, from: instant, through: instant, before: anchor, after: anchor,
    rows: z.number().int().nonnegative(), rowsSha256: sha256,
    admissionsJournal: journalBoundary.optional(),
    eventJournal: journalBoundary.optional(),
    timingJournal: ledgerBoundary.optional(),
    workLedger: ledgerBoundary.optional(),
    continuity: z.discriminatedUnion('kind', [
        z.strictObject({ kind: z.literal('native') }),
        z.strictObject({ kind: z.literal('import'), receipt: reference }),
    ]),
});
const importWitness = z.strictObject({
    ...episode, kind: z.literal('checkpoint-source-import'), source: z.enum(retainedSources),
    origin: identity, rowsSha256: sha256, event: anchor,
    admissionsJournal: journalBoundary.extend({
        previousGeneration: journalGeneration, handoffSequence: z.number().int().nonnegative(), handoffSha256: sha256,
    }).optional(),
});

export function verifyDispositionHistory(store: Store, evidence: z.infer<typeof historyEvidence>, checkpoint: DailyCheckpoint) {
    const statement = store.db.prepare('SELECT body FROM events WHERE id=?');
    const resolve = (ref: z.infer<typeof anchor>): OfficeEvent => {
        const row = statement.get(ref.id) as { body: string } | undefined;
        const event = row && JSON.parse(row.body) as OfficeEvent;
        if (!event || event.id !== ref.id || canonicalDigest(event) !== ref.sha256 || !instant.safeParse(event.at).success)
            throw Error('The retained history anchor changed or is missing');
        return event;
    };
    const archive = store.db.prepare('SELECT body FROM checkpoint_disposition_evidence WHERE id=?');
    const read = (ref: z.infer<typeof reference>) => {
        const row = archive.get(ref.id) as { body: string } | undefined;
        const document: unknown = row && JSON.parse(row.body);
        if (!document || canonicalDigest(document) !== ref.sha256) throw Error('Retained checkpoint evidence changed or is missing');
        return document;
    };
    const bindsEpisode = (record: z.infer<typeof episodeSchema>) =>
        (Object.keys(episode) as (keyof typeof episode)[]).every(key => record[key] === evidence[key]);

    const before = resolve(evidence.before), after = resolve(evidence.after);
    if (after.id <= before.id || before.at > evidence.requestedAt || after.at < evidence.endedAt)
        throw Error('The retained event history does not continuously cover this checkpoint');
    const eventMarker = verifyEventContinuity(store, before.id, after.id);
    const trace = guardWitness.parse(read(evidence.provenance));
    const finish = resolve(trace.finish);
    if (!bindsEpisode(trace) || trace.checkpointId !== checkpoint.id || trace.error !== checkpoint.detail ||
        finish.kind !== 'checkpoint-finished' || finish.role !== 'pm' || finish.message !== trace.error ||
        finish.ticket && finish.ticket !== checkpoint.id || finish.id <= before.id || finish.id > after.id ||
        finish.at < evidence.endedAt || finish.at > after.at)
        throw Error('The retained guard trace does not prove this checkpoint stopped before maintenance admission');

    const inventory = historyInventory(store, evidence.requestedAt, after.at);
    for (const source of retainedSources) {
        const witness = sourceWitness.parse(read(evidence.coverage[source]));
        const start = resolve(witness.before), end = resolve(witness.after);
        if (!bindsEpisode(witness) || witness.source !== source || witness.openedAt > start.at ||
            witness.from !== evidence.requestedAt || witness.through !== after.at ||
            start.id !== before.id || end.id !== after.id || witness.rows !== inventory[source].rows ||
            witness.rowsSha256 !== inventory[source].sha256)
            throw Error(`Retained ${source} evidence does not cover the checkpoint episode`);
        if (source === 'events' && (witness.continuity.kind !== 'native' ||
            witness.eventJournal?.generation !== eventMarker.generation || witness.eventJournal?.throughSequence !== after.id))
            throw Error('Retained event history does not match the approved generation and closing sequence');
        if (source === 'timings') {
            if (witness.continuity.kind !== 'native') throw Error('No verified timing journal restoration is recorded');
            verifyTimingContinuity(store, witness.timingJournal, after.at);
        }
        if (source === 'effects' || source === 'claims')
            verifyWorkLedgerContinuity(store.db, source, witness.workLedger, after.at);
        const journal = witness.admissionsJournal;
        let generation = journal?.generation;
        if (witness.continuity.kind === 'import') {
            const receipt = importWitness.parse(read(witness.continuity.receipt));
            const event = resolve(receipt.event);
            if (!bindsEpisode(receipt) || receipt.source !== source || receipt.origin !== witness.origin ||
                receipt.rowsSha256 !== witness.rowsSha256 || event.id < end.id ||
                event.kind !== 'checkpoint-history-imported' || event.ticket !== checkpoint.id || event.message !== witness.origin)
                throw Error(`The retained ${source} import cannot be verified`);
            if (source === 'admissions') {
                const imported = receipt.admissionsJournal;
                if (!journal || !imported || imported.previousGeneration !== journal.generation ||
                    imported.throughSequence !== journal.throughSequence)
                    throw Error('The retained admission journal import cannot be verified');
                const handoff = admissionJournalHandoff(store.db, imported.previousGeneration);
                if (!handoff || handoff.successor !== imported.generation || handoff.sequence !== imported.handoffSequence ||
                    handoff.sequence < journal.throughSequence || canonicalDigest(handoff.admissions) !== imported.handoffSha256)
                    throw Error('The previous admission journal handoff cannot be verified');
                const restored = admissionsSince(store.db, 0).slice(0, handoff.sequence);
                if (canonicalDigest(restored) !== imported.handoffSha256)
                    throw Error('The restored admission journal is missing or differs from the full handoff history');
                generation = imported.generation;
            }
        }
        if (source === 'admissions') {
            const marker = admissionJournalMarker(store.db);
            const through = store.db.prepare('SELECT COALESCE(MAX(seq),0) AS seq FROM admissions WHERE at<=?').get(after.at)?.seq;
            if (!journal || !marker || marker.discontinuous || marker.generation !== generation || through !== journal.throughSequence)
                throw Error('Retained admission journal coverage does not match the verified generation and sequence');
        }
    }
}
