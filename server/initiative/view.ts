import type { Store } from '../store/store';
import type { DatabaseSync } from 'node:sqlite';
import { controlAt, controlFor, optionalTeam, teamFor } from './records';
import { experiencePreview, specialties } from './experience';
import { harperSuggestion } from './harper';
import { trial } from './trial';
import { employeeDecision, type TeamView } from '../../src/contracts/initiative';

export function teamView(store: Store, db: DatabaseSync, preview = false): TeamView {
    const team = teamFor(store), control = controlAt(db,store.clock.now());
    const inquiries = team.inquiries;
    const runs = store.state.workLog?.filter(w => w.stage === 'employee-investigation' || w.stage === 'employee-meeting') || [];
    const metrics = {
        accepted: inquiries.filter(q => ['accepted','delivery','verified'].includes(q.state)).length,
        declined: inquiries.filter(q => q.state === 'declined').length,
        verified: inquiries.filter(q => q.state === 'verified').length,
        duration: runs.reduce((sum,r) => sum + r.elapsedMs,0),
        cost: runs.reduce((sum,r) => sum + (r.accounting?.cost.microUsd ?? 0),0)/1000000,
        unknown: runs.filter(w => w.accounting?.cost.microUsd == null).length,
    };
    delete control.reservations;
    delete control.lastProject;
    const suggestions:TeamView['suggestions']={};
    for(const item of inquiries){
        const suggestion=harperSuggestion(store,item);
        if(suggestion) suggestions[item.id]=suggestion;
    }
    return { github:store.project.provider==='github', team, control, metrics, suggestions, trial:trial(store,team), skills:specialties([team]),
        preview: preview ? experiencePreview(store,team).preview : { eligible:0,skipped:0,byRole:{} } };
}

export function initiativeFacts(store:Store) {
    if (!controlFor(store)) return;
    const team = optionalTeam(store);
    if (!team || team.mode==='off') return;
    return { mode:team.mode, revision:team.revision, recent:team.inquiries.slice(-5).map(q=>({
        id:q.id,state:q.state,owner:q.owner,at:q.updated,meeting:!!q.meetingAt,verified:q.state==='verified',
        recommendation:q.proposal?.change.slice(0,240), followUp:q.followUp?.slice(0,240),
    })) };
}

export function activeMeeting(store: Store) {
    if (!store.db) return;
    const team = optionalTeam(store);
    if (!team) return;
    const q = team.inquiries.find(i => i.meetingAt && !i.endedAt && i.id === team.active?.id);
    if (q && team.active && store.activeClaims().some(c => c.id === team.active!.claim && c.status === 'running'))
        return { id:q.id, at:team.active.at, participants:q.participants, speaker:team.active.role, question:q.question };
}

export function employeeDecisionCount(store:Store) {
    if (!store.db) return 0;
    return optionalTeam(store)?.inquiries.filter(q=>employeeDecision(q) && (q.error || !harperSuggestion(store,q)?.exact)).length ?? 0;
}
