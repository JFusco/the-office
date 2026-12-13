import type { DatabaseSync } from 'node:sqlite';
import type { Store } from '../store/store';
import type { InitiativeControl, Team } from '../../src/contracts/initiative';
import { reconcileExperience, specialties } from './experience';
import { save } from './records';
import { advanceProposal } from './publication';
import { enabled } from './turn';

const reviewed = new WeakMap<Store,number>();
export function maintainTeam(entries: {store:Store}[], teams: Team[], control: InitiativeControl, db: DatabaseSync, now: Date) {
    for (const [i,{store}] of entries.entries()) {
        const team = teams[i];
        if ((reviewed.get(store) ?? 0) > now.getTime()) continue;
        reviewed.set(store,now.getTime()+60000);
        // Proof can disappear or be contradicted without a new worker run, even after opting out.
        if (team.imported) {
            const before = JSON.stringify(team.memories);
            reconcileExperience(store,team);
            if (before !== JSON.stringify(team.memories)) save(store.db,team);
        }
        if (!control.paused && enabled(store,team)) advanceProposal(store,team,now.toISOString());
    }
    const next = specialties(teams,true);
    if (JSON.stringify(next) !== JSON.stringify(control.specialties)) {
        control.specialties = next; save(db,control);
    }
}
