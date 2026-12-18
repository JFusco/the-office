import type { Entry } from './journal';
import type { Lead } from './sources';
import type { Store } from '../../store/store';
import type { Turn } from './session';
import { caseTools, type CaseTool } from './case-tools';
import { admitIndependent } from './operations';
import type { preparePatch } from './source-repair';

import { isInvestigationClaim } from './claim';
import { takeover, takeoverRefusal } from './takeover';
import { checkReassessmentDraft } from '../supervision/reassessment';

export type Tools = { choices: CaseTool[]; patch?: Awaited<ReturnType<typeof preparePatch>> };

/** A research session may use its own current claim once. Never accept a cached
 * choice, a foreign claim or a different subject after the worker returns. */
export function finishPlan(store: Store, entry: Entry, live: Lead | undefined, last: Entry | undefined,
    tools: Tools | undefined, turn: Turn): string | undefined {
    const plan = turn.takeover;
    if (!plan) return;
    entry.takeover = takeover(entry, entry.at, plan);
    const refusal = takeoverRefusal(turn);
    if (refusal) return refusal;
    if (!plan.operation) return;
    if (!live || live.id !== entry.id || live.evidence !== entry.evidence ||
        !store.activeClaims().some(c => c.id === entry.claim && c.status === 'running' && isInvestigationClaim(c, store.project.id)))
        throw Error('The original case is no longer available');
    if (!tools?.choices.length) return 'No operation was offered for the original case';
    const chosen = tools.choices.find(tool => tool.action === plan.operation);
    const fresh = chosen && caseTools(store, live, last, entry.claim)
        .find(tool => tool.action === chosen.action && tool.revision === chosen.revision);
    if (!fresh)
        return 'The proposed operation changed or was not offered';
    if (fresh.action === 'reassess') {
        if (!fresh.assessment) return 'PR assessment evidence changed';
        const checked = checkReassessmentDraft(fresh.assessment, plan.description ?? undefined);
        if (checked.refusal) return checked.refusal;
    }
    const receipt = fresh.action === 'repair' ? tools.patch?.apply(fresh) : admitIndependent(fresh, entry, plan.description);
    if (!receipt) return 'A current, checked source diff and original repair scope are required';
    entry.intervention = { episode: live.episode, evidence: live.evidence, action: fresh.action, receipt, revision: fresh.revision };
}
