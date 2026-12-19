import { independentOperations, type IndependentOperation } from './operations';
import type { Entry } from './journal';
import type { Lead } from './sources';
import type { Store } from '../../store/store';
import { sourceRepair, type SourceRepair } from './source-repair';

export type CaseTool = IndependentOperation | SourceRepair;

/** The session can combine local experiments with any applicable project tool.
 * Scope and original identities stay server-side. The model chooses the remedy. */
export function caseTools(store: Store, lead: Lead, last: Entry | undefined, claim: string): CaseTool[] {
    const tools: CaseTool[] = independentOperations(store, lead, last, claim);
    const repair = sourceRepair(store, lead, last, claim);
    if (repair) tools.push(repair);
    return tools;
}

export function toolContext(tools: CaseTool[]) {
    return tools.map(tool => ({ operation: tool.action, purpose: tool.reason,
        correction: tool.action === 'reassess' ? tool.assessment?.context : undefined }));
}
