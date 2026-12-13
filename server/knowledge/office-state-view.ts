import type { OfficeSnapshot } from '../../src/shared';
import type { Store } from '../store/store';
import { knowledgeSnapshot } from './knowledge-snapshot';
import { checkedProjectKey } from './lesson-for-project';

export function knowledgeOfficeState(project:string,state:OfficeSnapshot,recipient?:string):OfficeSnapshot {
    return {...state,knowledge:knowledgeSnapshot(project,state.knowledge,recipient)};
}
/** Prompt builders only read this ephemeral view; canonical persistence remains on the owning Store. */
export function knowledgePromptStore(store:Store):Store {
    return Object.create(store,{state:{value:knowledgeOfficeState(store.project.id,store.state,checkedProjectKey(store.project))}}) as Store;
}

export function knowledgeEntries(entries: import('../scheduling/scheduled-work').OfficeEntry[]) {
    return entries.map(entry => ({ ...entry, store: knowledgePromptStore(entry.store) }));
}
