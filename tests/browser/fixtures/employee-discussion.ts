import type { Store } from '../../../server/store/store';
import { teamFor, save } from '../../../server/initiative/records';

/** A deliberately unfinished meeting for the browser fixture only. */
export function discussionFixture(store: Store) {
    const team = teamFor(store), at = store.clock.now().toISOString();
    team.memories.push({ id:'focus-return', owner:'qa', status:'observation', topic:'Accessibility',at,
        text:'Check where keyboard focus returns after closing a dialog.', context:'dialog', source:'Fixture · keyboard walkthrough', notes:[] });
    team.inquiries.push({ id:'dialog', owner:'qa', question:'Where should focus return when a dialog closes?',
        exploration:true, at,updated:at,participants:['qa','developer','knowledge'],phase:'discuss',state:'open',meetingAt:at,
        changes:[], posts:[
            {author:'qa',at,phase:'investigate',verdict:'uncertain',text:'The opener disappears after a successful save. What should a keyboard user reach next?', evidence:['Fixture · keyboard walkthrough']},
            {author:'developer',at,phase:'prepare',verdict:'support',text:'The saved item stays visible. I would return focus to its heading and test that the next Tab reaches its actions.',evidence:['Fixture · item detail']},
            {author:'knowledge',at,phase:'prepare',verdict:'challenge',text:'What happens if the item is filtered out? We should verify that case before choosing a fallback.',evidence:['Fixture · filtered list']},
        ] });
    save(store.db,team);
}

export function decisionFixture(store: Store) {
    const team = teamFor(store), at = store.clock.now().toISOString();
    team.mode='propose';
    const decision = { at, updated:at, meetingAt:at, endedAt:at, owner:'qa' as const, participants:['qa' as const,'developer' as const],
        phase:'done' as const, state:'deferred' as const, changes:[], exploration:true, posts:[],
        proposal:{category:'bug' as const,change:'Return keyboard focus to the saved item after closing the editor.',
            criteria:['Tab reaches the next available action.'],benefit:'Keep keyboard users in the results list.',
            reproduction:'Save an item and press Tab.',risk:'A filter may hide the item.',alternative:'Focus the results heading.',paths:['src/editor.ts']}};
    team.inquiries.push({...decision,id:'focus',question:'Where should focus return after a save?'});
    team.inquiries.push({...decision,id:'retry',question:'Should this deferred delivery be closed?',improvement:'employee-retry',
        proposal:{...decision.proposal,change:'Clarify the build instructions.'}});
    save(store.db,team);
}
