import type { KnowledgeImprovement, LessonEvidence, LearningSubject } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { learningDigest } from './learning-events';
import { improvementIncident } from './improvement-incident';
import { improvementKey, improvementRepository, possibleOverlap } from './recommendation-match';
export const IMPROVEMENT_POLICY = 'harper-improvement-queue-v1' as const;
export interface ImprovementProposal { destination?: 'project' | 'office'; cause: string; change: string; regression: string; acceptance: string[]; evidenceIds: string[] }
export function improvementDigest(item: Pick<KnowledgeImprovement, 'problemKey' | 'destination' | 'cause' | 'change' | 'regression' | 'acceptance' | 'incidents' | 'evidence' | 'repository'>): string {
    return learningDigest([item.problemKey, item.destination, item.cause, item.change, item.regression, item.acceptance, item.incidents, item.evidence,
        ...(item.repository === undefined ? [] : [item.repository])]);
}
export function proposeImprovements(store: Store, source: LearningSubject, proposals: ImprovementProposal[], catalog: Record<string, LessonEvidence>): void {
    const knowledge = store.state.knowledge;
    if (!knowledge) return;
    const items = knowledge.improvements ??= [];
    const original = improvementIncident(store, source);
    if (!original) return;
    const incident = `${original.kind}:${original.id}`;
    const sourceKey = source.kind === 'job' ? store.state.coordination?.jobs?.find(job => job.id === source.id)?.key : source.kind === 'ticket' ? store.state.tickets.find(ticket => ticket.runId === source.id)?.key : undefined;
    if (store.state.coordination?.jobs?.some(job => job.id === source.id && job.improvementId) || store.state.tickets.some(ticket => ticket.runId === source.id && ticket.improvementId)) return;
    if (sourceKey && items.some(item => item.providerId === sourceKey)) return;
    for (const proposal of proposals) {
        const evidence = proposal.evidenceIds.filter(id => Object.hasOwn(catalog, id)).map(id => catalog[id]);
        if (!evidence.length || !proposal.cause.trim() || !proposal.change.trim() || !proposal.regression.trim() || !proposal.acceptance.length) continue;
        const destination = proposal.destination === 'office' && !store.project.repository.endsWith('/the-office') ? 'office-harness' : store.project.id;
        const problemKey = learningDigest([store.project.id, proposal.cause.trim().toLowerCase().replace(/\s+/g, ' ')]);
        const key = improvementKey(destination, proposal);
        let item = items.find(value => {
            if (value.origin === 'initiative') return false;
            const repository = improvementRepository(value) ?? value.officeResolution?.repository;
            if (repository && repository !== store.project.repository || improvementKey(value.destination, value) !== key) return false;
            // An operator reviewed exactly one incident. Preserve its receipt on replay, but
            // let new proof or a different incident reach Morgan as a fresh routing decision.
            if (value.status === 'closed' && value.officeResolution)
                return value.officeResolution.incident === incident &&
                    evidence.every(proof => value.evidence.some(saved => learningDigest(saved) === learningDigest(proof)));
            return true;
        });
        if (item && (item.incidents.includes(incident) || item.status !== 'proposed' || item.manifest ||
            item.effectIds.length || item.providerId || item.digest !== improvementDigest(item))) {
            const known = [...(item.incidents.includes(incident) ? item.evidence : []),
                ...(item.corroboration || []).filter(row => row.incident === incident).flatMap(row => row.evidence)];
            const supplemental = evidence.filter(proof => !known.some(row => learningDigest(row) === learningDigest(proof)));
            if (supplemental.length) {
                (item.corroboration ??= []).push({ incident, evidence: structuredClone(supplemental) });
                if (item.status === 'closed') item.detail = 'This recommendation recurred after closure and needs a coverage review.';
            }
            continue;
        }
        if (!item) {
            const earlier = items.find(value => value.origin !== 'initiative' && value.status === 'proposed' && value.destination === destination &&
                (!improvementRepository(value) || improvementRepository(value) === store.project.repository) &&
                (possibleOverlap(proposal.change, value.change) || possibleOverlap(value.change, proposal.change)));
            const comparison = earlier ? ' Compare with recommendation ' + earlier.id + ' before publishing.' : '';
            item = { id: crypto.randomUUID(), problemKey, destination, cause: proposal.cause, change: proposal.change, regression: proposal.regression, acceptance: proposal.acceptance, incidents: [], evidence: [], digest: '', origin: 'work', status: 'proposed', effectIds: [], detail: (destination === store.project.id ? 'Waiting for two independent incidents and admission checks.'
                : 'Office harness cause needs its configured owning destination. Morgan must route it; no issue is filed in the source project.') + comparison, createdAt: store.clock.now().toISOString() };
            item.repository = store.project.repository;
            items.push(item);
        }
        item.incidents.push(incident);
        for (const proof of evidence)
            if (!item.evidence.some(row => learningDigest(row) === learningDigest(proof))) item.evidence.push(structuredClone(proof));
        if (destination !== store.project.id) item.status = 'needs-input';
        item.digest = improvementDigest(item);
    }
}
