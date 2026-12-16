import type { Feature } from '../../src/contracts/features';
import { currentApproval } from './enrollment-gate';
import { pendingRound, roundAuthor } from './questions/pending-round';

/** Analyst and developer replies repeat their saved documents. Human corrections and review findings do not. */
export function planningContext(feature: Feature) {
    const { id, projectId, revision, phase, intent, sourceTicket, baseline, handoff, evidence, confirmedBrief, publication } = feature;
    const brief = feature.briefs.at(-1), review = feature.review;
    const conversation = feature.conversation.filter(m => m.role !== 'developer' && m.role !== 'analyst');
    const humanText = new Map(conversation.filter(m => m.role === 'human').map(m => [m.text, m.id]));
    const rounds = (feature.rounds ?? []).filter(round =>
        pendingRound(feature, round) || round.appliedOptionId || round.notes?.length || Object.keys(round.answers).length
    ).map(round => {
        const { answers, questions, ...identity } = round;
        if (roundAuthor(round) !== 'product' || !questions.length ||
            Object.keys(answers).length !== questions.length || questions.some(q => !answers[q.id])) return round;
        const answerMessageId = humanText.get(questions.map(q => q.question + '\n' + answers[q.id]).join('\n\n'));
        return answerMessageId ? { ...identity, questions: questions.map(({ id }) => ({ id })), answerMessageId } : round;
    });
    // A revised plan can supersede unstarted work only. Keep the exact item each publication is bound to.
    const current = currentApproval(feature);
    const approvals = feature.approvals.flatMap(approval => {
        const { manifest, ...identity } = approval;
        const items = manifest.items.filter(item => publication.some(p =>
            p.id === item.id && (p.startedApprovalId === approval.id || p.approvalId === approval.id)));
        if (approval !== current && !items.length) return [];
        return [{ ...identity, provider: manifest.provider, destination: manifest.destination, items: approval === current ? manifest.items : items }];
    });
    return { id, projectId, revision, phase, intent, sourceTicket, handoff, evidence,
        baseline: baseline && { path: baseline.path, repository: baseline.repository, ref: baseline.ref, sha: baseline.sha, scope: baseline.scope },
        conversation, rounds, brief, confirmedBrief, briefAuthority: confirmedBrief && confirmedBrief === brief?.digest ? feature.briefAuthority : undefined,
        review: review && { run: review.run, revision: review.revision, status: review.status, pendingDecision: review.pendingDecision,
            pendingQuestions: review.pendingQuestions, acceptedArtifact: review.acceptedArtifact, acceptedDigest: review.acceptedDigest },
        currentApprovalId: current?.id ?? null, approvals, publication };
}
