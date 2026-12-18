import { attemptedFiling } from './attempted-filing';
import { instructionConflict } from './instruction-coverage';
import type { OfficeSnapshot } from '../../src/shared';
import type { Store } from '../store/store';
import { knowledgeSnapshot } from './knowledge-snapshot';
import { checkedProjectKey } from './lesson-for-project';

export function knowledgeOfficeState(project:string,state:OfficeSnapshot,recipient?:string, store?: Store):OfficeSnapshot {
    const knowledge = knowledgeSnapshot(project, state.knowledge, recipient);
    if (store) for (const lesson of knowledge?.lessons ?? []) {
        const instruction = lesson.repositoryInstruction;
        if (instruction?.status !== 'proposed') continue;
        if (attemptedFiling(store, lesson.id)) lesson.repositoryInstruction = { ...instruction, readBackOnly: true };
        else if (instruction.coverage?.verdict === 'gap' && instructionConflict(store, lesson))
            lesson.repositoryInstruction = { ...instruction, coverage: { ...instruction.coverage, verdict: 'unknown',
                conclusion: 'Related work or guidance needs another check.' } };
    }
    return { ...state, knowledge };
}
/** Prompt builders only read this ephemeral view; canonical persistence remains on the owning Store. */
export function knowledgePromptStore(store:Store):Store {
    return Object.create(store,{state:{value:knowledgeOfficeState(store.project.id,store.state,checkedProjectKey(store.project))}}) as Store;
}

export function knowledgeEntries(entries: import('../scheduling/scheduled-work').OfficeEntry[]) {
    return entries.map(entry => ({ ...entry, store: knowledgePromptStore(entry.store) }));
}
