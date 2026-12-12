import { isAbsolute, relative, resolve, sep } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import type { LearningSubject, LessonEvidence, OfficeSnapshot } from '../../src/shared';
import type { FeatureEvidenceRef } from '../../src/contracts/features';
import type { AssessmentEpisode } from '../features/handoff/disposition-store';
import type { ReviewArtifact } from '../delivery/pipeline/technical-review/assignment';
import { learningDigest } from '../knowledge/learning-events';
import { sanitizeObject } from '../office/security';
import { sha256, type FileProof, type LearningPacketProof } from './restore-files';
import { readSaved, savedText } from '../store/saved-state';

interface ArtifactBinding {
    expected?: string;
    bytes?: number;
    lesson?: { subject: LearningSubject; originalEvidence: LessonEvidence[] };
}
export interface ArtifactReference extends ArtifactBinding { owner: string; path: string }

const evidenceDirectories = new Set(['sessions', 'runs', 'evidence', 'retrospectives', 'conversations', 'assessments',
    'reconciliations', 'ticket-work', 'closeout-recovery']);

export function ownedEvidencePath(local: string): boolean {
    const [directory, ...parts] = local.split(sep);
    return parts.length > 0 && evidenceDirectories.has(directory) && !parts.includes('..');
}

export function checkArtifact(ref: ArtifactReference, proof: FileProof, packet: LearningPacketProof | undefined, gaps: string[]) {
    const { owner, path, expected, bytes, lesson } = ref;
    if ((expected !== undefined && proof.sha256 !== expected) || (bytes !== undefined && proof.bytes !== bytes))
        gaps.push(`${owner}: evidence hash or size differs for ${path}`);
    if (!lesson || !packet) return;
    if (packet.job?.kind !== lesson.subject.kind || packet.job.id !== lesson.subject.id)
        gaps.push(`${owner}: learning packet subject mismatch for ${path}`);
    if (!lesson.originalEvidence.length || lesson.originalEvidence.some(proof =>
        !packet.catalog || !Object.hasOwn(packet.catalog, proof.ref) ||
        !isDeepStrictEqual(sanitizeObject(packet.catalog[proof.ref]), proof)))
        gaps.push(`${owner}: learning packet evidence catalog mismatch for ${path}`);
}

/** Only explicit evidence bindings. Free text, arbitrary paths, repository files and URLs are not instructions to read. */
export function restoreArtifacts(db: DatabaseSync, owner: string, root: string, projectRoot: string, gaps: string[]) {
    const found: ArtifactReference[] = [];
    const embedded = new Set<object>();
    function reference(path: string, binding: ArtifactBinding = {}) {
        const local = relative(projectRoot, resolve(projectRoot, path));
        if (!ownedEvidencePath(local)) {
            gaps.push(`${owner}: evidence outside project storage (${path.split(sep).at(-1)})`);
            return;
        }
        found.push({ owner, path: relative(root, resolve(projectRoot, local)), ...binding });
    }
    function featureEvidence(evidence: FeatureEvidenceRef | undefined) {
        if (!evidence) return;
        if (typeof evidence.artifact !== 'string' || !/^[a-f0-9]{64}$/.test(evidence.sha256)) {
            gaps.push(owner + ': invalid feature evidence binding');
            return;
        }
        reference(evidence.artifact, { expected: evidence.sha256 });
    }
    function visit(value: unknown): void {
        if (!value || typeof value !== 'object' || embedded.has(value)) return;
        const field = value as Record<string, unknown>;
        if (typeof field.evidencePath === 'string' && field.evidencePath)
            reference(field.evidencePath, { expected: typeof field.sha256 === 'string' ? field.sha256 : undefined });
        if (typeof field.path === 'string' && typeof field.sha256 === 'string' && isAbsolute(field.path))
            reference(field.path, { expected: field.sha256 });
        if (field.kind === 'artifact' && typeof field.detail === 'string' && isAbsolute(field.detail)) reference(field.detail);
        for (const child of Object.values(field)) visit(child);
    }
    const state = savedText(readSaved(db));
    if (state) {
        const saved = JSON.parse(state) as OfficeSnapshot, knowledge = saved.knowledge;
        // These are repository paths. The saved document text, including any clipping, owns the hash.
        for (const doc of saved.azure?.goalDocuments ?? []) {
            embedded.add(doc);
            if (!doc.error && (doc.projectId !== owner || typeof doc.text !== 'string' || doc.sha256 !== sha256(doc.text)))
                gaps.push(owner + ': invalid embedded goal evidence ' + doc.path);
        }
        for (const item of knowledge?.pending ?? []) if (item.packetDigest)
            reference('retrospectives/' + learningDigest(item.id) + '/facts.json', { expected: item.packetDigest });
        for (const lesson of knowledge?.lessons ?? []) {
            // sourceSubject and frozen packets were introduced together. Earlier lessons keep inline proof.
            if (!lesson.sourceSubject || !lesson.sourceRetrospectiveId || lesson.sourceRetrospectiveId.startsWith('seed:')) continue;
            const digest = learningDigest(lesson.sourceRetrospectiveId);
            if (lesson.status === 'retired' && knowledge?.expiredPackets?.includes(digest)) continue;
            // Curation appends evidence from later packets. For a revised lesson the first proof
            // still belongs to the original packet, and the saved format carries no original count.
            const evidence = lesson.evidence ?? [];
            const couldHaveAddedEvidence = lesson.revision > (lesson.status === 'retired' ? 2 : 1);
            reference('retrospectives/' + digest + '/facts.json', {
                lesson: { subject: lesson.sourceSubject, originalEvidence: couldHaveAddedEvidence ? evidence.slice(0, 1) : evidence },
            });
        }
        for (const feature of saved.features ?? []) {
            featureEvidence(feature.evidence);
            featureEvidence(feature.handoff?.evidence);
        }
        visit(saved);
    }
    const table = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?");
    if (table.get('effects')) {
        for (const row of db.prepare('SELECT body FROM effects').iterate()) visit(JSON.parse(String(row.body)));
    }
    if (table.get('feature_assessments')) {
        for (const { body } of db.prepare('SELECT body FROM feature_assessments').iterate())
            featureEvidence((JSON.parse(String(body)) as AssessmentEpisode).evidence);
    }
    if (table.get('technical_review_attempts')) {
        for (const { manifest } of db.prepare('SELECT manifest FROM technical_review_attempts WHERE manifest IS NOT NULL').iterate()) {
            const { path, sha256, bytes } = JSON.parse(String(manifest)) as ReviewArtifact;
            if (typeof path !== 'string' || !/^[a-f0-9]{64}$/.test(sha256) || !Number.isSafeInteger(bytes) || bytes < 0) {
                gaps.push(owner + ': invalid technical review manifest binding');
                continue;
            }
            reference(path, { expected: sha256, bytes });
        }
    }
    return found;
}
