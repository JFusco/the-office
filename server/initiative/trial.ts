import type { Store } from '../store/store';
import { trialTargets, type Inquiry, type Team } from '../../src/contracts/initiative';
import { projectPolicy } from '../office/project-policy';
import { safePath, narrowScope } from './paths';

export function assessed(item: Inquiry) {
    return item.posts.find(p => p.phase === 'assess' && p.author !== 'owner' && !item.participants.includes(p.author)
        && ['lead','qa','developer'].includes(p.author) && p.evidence.length > 0);
}

export function unresolved(item: Inquiry, role: Inquiry['owner']) {
    const last = item.posts.filter(p => p.author === role && p.phase !== 'prioritize').at(-1);
    return !!last && (last.verdict !== 'support' || !last.evidence.length);
}

export function qualifies(item: Inquiry) {
    return !!item.proposal && narrowScope(item.proposal) && assessed(item)?.verdict === 'support' &&
        !item.participants.some(role => unresolved(item,role)) && !['pm','cto','lead','qa'].includes(item.owner) && !item.posts.some(p => p.author === 'owner') &&
        ['pm','cto'].every(role => item.posts.some(p => p.phase === 'prioritize' && p.author === role &&
            p.verdict === 'support' && p.evidence.length));
}

export function trial(store: Store, team: Team) {
    const days = team.since ? Math.floor((store.clock.now().getTime()-Date.parse(team.since))/86400000) : 0;
    const distinct = new Set(team.inquiries.filter(q => team.since && q.at >= team.since && q.proposal &&
        q.phase === 'done' && assessed(q)).map(q => q.proposal!.change.trim().toLowerCase()));
    const reasons: string[] = [];
    if (!(days >= trialTargets.days)) reasons.push(`Observe at least ${trialTargets.days} days.`);
    if (distinct.size < trialTargets.assessed) reasons.push(`Independently assess ${trialTargets.assessed} different proposals.`);
    if (!team.inquiries.some(q => team.since && q.at >= team.since && q.state === 'accepted' && qualifies(q) && boundSource(q)))
        reasons.push('Avery needs an eligible example to recommend delivery.');
    if (store.project.provider !== 'github' || !projectPolicy(store.project).handsOff)
        reasons.push('Limited delivery needs a harness-managed GitHub project.');
    if (store.state.knowledge?.improvements?.some(i => ['uncertain','needs-input'].includes(i.status)))
        reasons.push('Resolve outstanding publication or authority questions.');
    if (team.inquiries.some(q => q.error || q.changes.some(c => c.text.startsWith('Authority hold'))))
        reasons.push('Resolve outstanding investigation errors and authority holds.');
    return { days, assessed:distinct.size, ready:reasons.length === 0, reasons };
}

export function boundSource(q: Inquiry) {
    if (!q.base || !q.proposal || !/^[a-f0-9]{40}$/.test(q.base)) return false;
    const proposal = q.proposal;
    const checked = q.posts.find(p => p.phase === 'assess')?.evidence ?? [];
    const author = q.posts.filter(p => p.author === q.owner).flatMap(p => p.evidence);
    return checked.some(ref => {
        const path = ref.split('@')[0];
        return author.includes(ref) && safePath(path) && ref === path+'@'+q.base &&
            (proposal.paths.includes(path) || proposal.category === 'tests' && /^(src|lib|tests?)\//.test(path));
    });
}
