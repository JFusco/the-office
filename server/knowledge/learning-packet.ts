import type { KnowledgeContext } from './context';
import { missedQueries } from './lookup/missed-queries';
import { brainOverlap, brainOverlapQuery, withBrainOverlap } from './brain-overlap';
import { demandFacts, withDemand } from './demand-facts';
import { otherProjectLessons, withElsewhere } from './other-project-lessons';
import { appendLearningFacts } from './learning-facts';
import { vendorRetrospective } from './vendor-retrospective';
import { existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../store/store';
import type { PendingRetrospective } from '../../src/shared';
import { retrospectiveFacts, PACKET_LIMIT, type RetrospectivePacket } from './retrospective-facts';
import type { RetrospectiveSubject } from './retrospective-subject';
import { learningDigest } from './learning-events';
/** Digest-bound immutable accepted evidence. Missing or altered saved proof never gets regenerated. */
export function freezeLearningPacket(store: Store, pending: PendingRetrospective, folder: string, build: () => RetrospectivePacket): RetrospectivePacket {
    const path = resolve(folder, 'facts.json');
    if (pending.packetDigest) {
        if (!existsSync(path) || statSync(path).size > 65536) throw new Error('Frozen learning proof unavailable');
        const packet = JSON.parse(readFileSync(path, 'utf8')) as RetrospectivePacket;
        if (learningDigest(packet) !== pending.packetDigest) throw new Error('Frozen learning proof changed');
        return packet;
    }
    // A file without its store-owned binding is not accepted proof, including an interrupted legacy write.
    if (existsSync(path)) throw new Error('Unbound learning packet requires reconciliation');
    const packet = build(), text = JSON.stringify(packet);
    if (text.length > PACKET_LIMIT || Buffer.byteLength(text) > 65536) throw new Error('Learning packet exceeds its evidence budget');
    pending.packetDigest = learningDigest(packet); store.save();
    writeFileSync(path, text, { flag: 'wx', mode: 0o600 });
    return packet;
}

/** Preserve a separate immutable packet for each subject, including when the model call is shared. */
export async function reviewPacket(store: Store, subject: RetrospectiveSubject, pending: PendingRetrospective,
    folder: string, context?: KnowledgeContext) {
    const { attempts, nextAt, pairedClaimId } = pending;
    const bounded = vendorRetrospective(store, subject, pending);
    // Read Brain before freezing; a frozen retry reuses its saved packet and never reads Brain again.
    const overlap = context && !pending.packetDigest ? await brainOverlap(context, store.project.id, brainOverlapQuery(subject, bounded?.pending ?? pending)) : undefined;
    // A transaction rolled back during the Brain read replaces state objects; bind the packet to the current entry.
    const current = store.state.knowledge?.pending.find(entry => entry.id === pending.id);
    if (!current || current.attempts !== attempts || current.nextAt !== nextAt || current.pairedClaimId !== pairedClaimId)
        throw new Error('Retrospective reservation changed during packet preparation');
    pending = current;
    const reading = bounded?.pending ?? pending;
    const frozen = freezeLearningPacket(store, pending, folder, () => {
        const facts = withDemand(appendLearningFacts(retrospectiveFacts(store, subject, reading), reading, store.state.knowledge?.retrospectives), demandFacts(store.state.knowledge, subject, summary => missedQueries(store.dataRoot, summary)));
        // Keep other projects' guidance out of a single delivery's private suggestion input.
        const evidence = withBrainOverlap(context && !context.preview ? withElsewhere(facts, otherProjectLessons(context, store.project.id)) : facts, overlap);
        return bounded?.project(evidence) ?? evidence;
    });
    return bounded?.projectPacket(frozen) ?? frozen;
}
