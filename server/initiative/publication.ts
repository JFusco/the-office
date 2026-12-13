import { harperSuggestion } from './harper';
import type { TicketJob } from '../../src/shared';
import type { Store } from '../store/store';
import type { Inquiry, Team } from '../../src/contracts/initiative';
import type { KnowledgeImprovement } from '../../src/contracts/knowledge';
import { digest } from '../store/readback-evidence';
import { improvementDigest } from '../knowledge/propose-improvements';
import { possibleOverlap } from '../knowledge/recommendation-match';
import { employeeTargetChanged, proposalDigest, readEmployeeTarget } from './authorization';
import { boundSource, qualifies } from './trial';
import { gitRead } from './citations';
import { save } from './records';

export function mergedCandidate(store:Store, job:TicketJob) {
    const effect = store.getEffect<{sha:string}>(job.mergeIntentId || 'merge:'+job.id+':'+job.head);
    const receipt = effect?.receipt as {merged?:boolean;sha?:string} | undefined;
    return !!job.mergeCommit && !!job.head && !!job.prUrl && effect?.status==='verified' &&
        effect.operation==='github-merge' && effect.work.projectId===store.project.id && effect.work.kind==='delivery' &&
        effect.work.id===job.id && effect.attemptId===job.id && effect.target===job.prUrl &&
        effect.payload.sha===job.head && receipt?.merged===true && receipt.sha===job.mergeCommit;
}

/** Publication uses the existing reconciler. A trial can never mint an improvement record. */
export function advanceProposal(store: Store, team: Team, now: string, read = gitRead) {
    const knowledge = store.state.knowledge;
    if (!knowledge || team.mode !== 'limited' || !team.grant) return;
    const inFlight = team.inquiries.find(q => q.state === 'delivery');
    const item = inFlight && knowledge.improvements?.find(i => i.id === inFlight.improvement);
    const localProposal = item?.status === 'proposed' && !item.manifest && !item.providerId && !item.url && !item.effectIds.length &&
        !store.state.coordination?.requests?.some(r => r.action === 'admit-improvement' && r.head === item.id &&
            (r.status === 'queued' || r.status === 'working'));
    const accepted = team.inquiries.filter(q => q.grant === team.grant && q.state === 'accepted');
    let changed = false;
    const candidates = accepted.filter(q => {
        if (qualifies(q) && boundSource(q)) return true;
        delete q.grant;
        q.updated = now;
        changed = true;
        return false;
    });
    const target = localProposal || candidates.length ? readEmployeeTarget(store,read) : undefined;
    let next: Inquiry | undefined;
    if (target) {
        for (const candidate of candidates) {
            if (candidate.base === target) {
                next ??= candidate;
                continue;
            }
            candidate.state = 'deferred'; candidate.updated = now; candidate.decision = employeeTargetChanged;
            changed = true;
        }
    }
    if (inFlight) {
        if (localProposal && inFlight.base && target && target !== inFlight.base) {
            store.transaction(() => {
                inFlight.state = 'deferred'; inFlight.updated = now; inFlight.decision = employeeTargetChanged;
                item.status = 'closed'; item.detail = employeeTargetChanged;
                save(store.db,team);
            });
            return;
        }
        const job = store.state.coordination?.jobs?.find(j => j.improvementId === item?.id && j.key === item?.providerId);
        if (item?.status === 'closed' && job?.status === 'completed' && mergedCandidate(store,job) &&
            job.steps.some(s => s.stage === 'validate' && s.result.commit === job.head && s.result.outcome === 'passed')) {
            inFlight.state = 'verified'; inFlight.updated = now;
            inFlight.outcome = job.key + ' · verified candidate ' + job.head + ' · merged ' + job.mergeCommit;
            changed = true;
        }
        else if (item?.status==='needs-input' && !item.providerId && !item.effectIds.some(id=>store.getEffect(id)?.dispatchedAt) ||
            job?.status === 'cancelled' || item?.status === 'closed' && (!job || job.status === 'completed')) {
            inFlight.state = 'deferred'; inFlight.updated = now;
            inFlight.decision = 'Delivery ended without verified completion.';
            changed = true;
        }
        if (changed) save(store.db,team);
        return;
    }
    const q = next;
    if (!q?.proposal) {
        if (changed) save(store.db,team);
        return;
    }
    const p = q.proposal;
    if (harperSuggestion(store,q)) {
        q.state='deferred'; q.decision='Compare Harper’s existing repository suggestion in Lessons.';
        save(store.db,team); return;
    }
    if (knowledge.improvements?.some(i => possibleOverlap(p.change,i.change)) ||
        team.inquiries.some(other => other !== q && other.proposal && possibleOverlap(p.change,other.proposal.change))) {
        q.state = 'deferred'; q.decision = 'Morgan needs to compare a related proposal.'; save(store.db,team); return;
    }
    const evidence = [...new Set(q.posts.flatMap(post => post.evidence))].filter(ref => ref.endsWith('@'+q.base))
        .map(ref => ({kind:'artifact' as const,ref,url:'',detail:'Repository source at the reviewed base'}));
    const record: KnowledgeImprovement = {
        id:'employee-' + q.id, origin:'initiative', initiative:proposalDigest(team,q), repository:store.project.repository,
        destination:store.project.id, problemKey:digest([team.repository,q.question]), cause:q.question, change:p.change,
        regression:p.reproduction, acceptance:[...p.criteria,'Limit changes to ' + p.paths.join(', ')],
        incidents:[], evidence, digest:'', effectIds:[], status:'proposed', createdAt:now, detail:'Awaiting independent publication preflight.',
    };
    record.digest = improvementDigest(record);
    store.transaction(() => {
        (knowledge.improvements ??= []).push(record);
        q.improvement = record.id; q.state = 'delivery'; q.updated = now;
        save(store.db,team);
    });
}
