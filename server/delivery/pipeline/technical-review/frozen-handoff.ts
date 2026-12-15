import { isDeepStrictEqual } from 'node:util';
import { ResultSchema } from '../../../workers/stage-result-schema';
import { byteDigest } from './artifacts';
import { technicalReviewAssignmentSchema, type ReviewArtifact, type ReviewCandidate } from './assignment';
import type { ReviewAttempt } from './receipt-store';

export interface FrozenRead { id: string; sha256: string; text: string }
/** Facts independently retained by the harness, never fields accepted from a writer. */
export interface FrozenFacts {
    attempt: Pick<ReviewAttempt, 'id' | 'job' | 'claim' | 'project' | 'manifest'>;
    repository: string;
    candidate: ReviewCandidate | null;
    writer: { id: string; claim: string };
    reviewer: { id: string; claim: string; readOnly: boolean };
    humanSha256: string;
    githubSha256: string;
    /** An empty array means verified absence. Null means the independent inventory is unavailable. */
    providerReads: FrozenRead[] | null;
    lookups: FrozenRead[] | null;
    read: (ref: ReviewArtifact) => Buffer | undefined;
}

function document(bytes?: Buffer): unknown {
    try { return bytes && JSON.parse(bytes.toString('utf8')); } catch { return; }
}

/** Offline only. Both arms read the same private copies. The returned inputs must stay local. */
export function frozenHandoff(facts: FrozenFacts) {
    const { attempt } = facts;
    const gaps = new Set<string>();
    const files = new Map<string, Buffer>();
    const required: string[] = [];
    const supply = (id: string, ref: ReviewArtifact | null) => {
        let bytes: Buffer | undefined;
        try { if (ref) bytes = facts.read({ ...ref }); } catch { /* unavailable */ }
        if (!bytes || !ref) gaps.add('missing:' + id);
        else if (bytes.length !== ref.bytes || byteDigest(bytes) !== ref.sha256) gaps.add('altered:' + id);
        else return Buffer.from(bytes);
    };
    const parsed = technicalReviewAssignmentSchema.safeParse(document(supply('manifest', attempt.manifest)));
    if (!parsed.success) return { gaps: [...gaps, 'invalid-manifest'], required, files, original: '', structured: '' };
    const m = parsed.data, w = m.writer;
    if (!attempt.claim || !w.claim || !attempt.id || !w.attempt || !attempt.job || !attempt.project ||
        m.attempt !== attempt.id || m.job !== attempt.job || m.claim !== attempt.claim || m.project !== attempt.project ||
        m.repository !== facts.repository || w.attempt !== facts.writer.id || w.claim !== facts.writer.claim ||
        m.attempt !== facts.reviewer.id || m.claim !== facts.reviewer.claim || w.claim === m.claim || w.attempt === m.attempt)
        gaps.add('claim');
    if (facts.reviewer.readOnly !== true) gaps.add('permission');
    const proposal = ResultSchema.safeParse(document(supply('writer', w.savedResult)));
    if (!proposal.success || w.savedResult.sha256 !== w.resultSha256) gaps.add('writer-result');
    if (!proposal.success || !isDeepStrictEqual(facts.candidate, w.candidate) || proposal.data.commit !== w.candidate.head ||
        proposal.data.branch !== w.candidate.branch || proposal.data.worktree !== w.candidate.worktree) gaps.add('candidate');

    const original = supply('prompt', m.prompt)?.toString('utf8') ?? '';
    const instructions = document(supply('instructions', m.instructions)) as Record<string, unknown> | undefined;
    if (!original.trim()) gaps.add('prompt');
    if (m.humanSha256 !== facts.humanSha256 || m.githubSha256 !== facts.githubSha256 ||
        instructions?.humanSha256 !== m.humanSha256 || instructions.githubSha256 !== m.githubSha256 ||
        instructions.human === undefined || instructions.source === undefined ||
        byteDigest(JSON.stringify(instructions.human)) !== m.humanSha256 ||
        byteDigest(JSON.stringify(instructions.source)) !== m.githubSha256) gaps.add('instructions');
    const schema = supply('schema', m.schema);
    if (schema) files.set('schema', schema);
    if (m.lessons) {
        const lessons = supply('lessons', m.lessons);
        if (lessons) files.set('lessons', lessons);
    }

    const supplied = new Set<string>();
    const declarations = proposal.success && 'expectedReviewInputs' in proposal.data ? proposal.data.expectedReviewInputs : [];
    const inputs = w.inputs.map((input, index) => {
        const { id, required: needed, artifact } = input;
        if (needed) required.push(id);
        const declaration = declarations.find((item, i) => id === 'comparison-' + (i + 1) + ':' + item.id);
        const ordinary = proposal.data?.evidence[index];
        const owned = declaration ? declaration.coverage === 'complete' && declaration.locator === input.locator && declaration.producer !== null &&
            declaration.producer === input.producer && !!declaration.expectedSha256 && declaration.expectedSha256 === input.expectedSha256 && needed :
            !!ordinary && id === 'writer-evidence-' + (index + 1) && ordinary.path === input.locator &&
            (input.gap || input.producer === w.attempt) && needed === (ordinary.kind === 'checks' && ordinary.commit === w.candidate.head);
        if (!owned || supplied.has(id) || input.suppliedBy !== w.attempt) gaps.add('foreign:' + id);
        supplied.add(id);
        if (input.gap || !artifact || input.expectedSha256 && artifact.sha256 !== input.expectedSha256)
            gaps.add((input.gap ?? (artifact ? 'altered' : 'missing')) + ':' + id);
        else {
            const bytes = supply(id, artifact);
            if (bytes) files.set(id, bytes);
            for (const [i, { artifact }] of (input.directoryCapture?.files ?? []).entries()) {
                const member = id + '/file/' + i;
                const content = supply(member, artifact);
                if (content) files.set(member, content);
            }
        }
        return { id, required: needed, sha256: artifact?.sha256, producer: input.producer, gap: input.gap };
    });
    if (!required.some(id => id.startsWith('writer-evidence-'))) gaps.add('required-checks');
    for (const [index, item] of (proposal.data?.evidence ?? []).entries()) {
        const id = 'writer-evidence-' + (index + 1);
        if (supplied.has(id)) continue;
        gaps.add('missing-writer-input');
        if (item.kind === 'checks' && item.commit === w.candidate.head) required.push(id);
    }
    for (const [i, item] of declarations.entries()) {
        const id = 'comparison-' + (i + 1) + ':' + item.id;
        if (supplied.has(id)) continue;
        gaps.add('missing-declaration');
        required.push(id);
    }

    for (const [kind, records] of [['provider', facts.providerReads], ['lookup', facts.lookups]] as const) {
        if (!records) { gaps.add(kind + '-inventory'); continue; }
        for (const r of records) {
            if (!r.id.startsWith(kind + ':' + m.attempt + ':') || files.has(r.id) || byteDigest(r.text) !== r.sha256)
                gaps.add('unverified-' + kind);
            else files.set(r.id, Buffer.from(r.text));
        }
    }
    const structured = JSON.stringify({
        stage: m.stage, project: m.project, repository: m.repository, ticket: m.ticket, job: m.job,
        attempt: m.attempt, claim: m.claim, readOnly: true, candidate: w.candidate, instructions,
        writer: { id: w.attempt, claim: w.claim, proposal: proposal.data }, inputs,
        reads: [...files.keys()], missing: [...gaps], response: 'Return the independent verdict and cite only supplied input IDs used.',
    });
    return { gaps: [...gaps], required, files, original, structured };
}
