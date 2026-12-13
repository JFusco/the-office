import { randomUUID } from 'node:crypto';
import type { Offices } from '../scheduling/offices';
import type { ScheduledWork } from '../scheduling/scheduler';
import { EMPLOYEE_IDS, type Role } from '../../src/shared';
import type { Inquiry, Team } from '../../src/contracts/initiative';
import { talents } from '../../src/contracts/initiative';
import { speaker } from './discussion';
import { enabled, runTurn } from './turn';
import { controlAt, save, teamFor, optionalTeam } from './records';
import { gitRead } from './citations';
import { maintainTeam } from './maintenance';

export function newInquiry(team: Team, at: string, exploration: boolean): Inquiry {
    const owner = EMPLOYEE_IDS[(team.inquiries.length + (exploration ? 6 : 0)) % EMPLOYEE_IDS.length];
    const skill = talents[owner][Math.floor(team.inquiries.length / EMPLOYEE_IDS.length) % talents[owner].length];
    const question = exploration ? 'What opportunity in ' + skill + ' deserves a closer look?' :
        'Which project goal or recurring problem would benefit from ' + skill + '?';
    return { grant:team.grant, id: randomUUID(), at, updated: at, question, owner, exploration, changes: [],
        participants: [owner], posts: [], phase: 'investigate', state: 'open' };
}
export const initiativeLane = (role: Role) => role === 'knowledge' || role === 'cto' || role === 'it' ? role : 'delivery';

/** Called only after the ordinary queues were offered to their original schedulers. */
export async function scheduleInitiative(office: Offices, occupied: boolean, read = gitRead) {
    if (!office.control?.db || office.fenced()) return;
    const all = [...office.entries.values()];
    const db = office.control.db, now = all[0]?.store.clock.now();
    if (!now) return;
    const control = controlAt(db,now);
    const available = all.flatMap(entry => {
        const team = optionalTeam(entry.store);
        return team ? [{entry,team}] : [];
    });
    const entries = available.map(it=>it.entry), teams = available.map(it=>it.team);
    for (const [i,{store}] of entries.entries()) {
        const team = teams[i];
        if (team.active) {
            if (store.activeClaims().some(c => c.id === team.active!.claim)) return;
            delete team.active; save(store.db,team);
        }
    }
    maintainTeam(entries,teams,control,db,now);
    if (control.paused || !teams.some(t=>t.mode!=='off') || occupied || control.used.turns >= control.limits.turns ||
        all.some(e => e.engine.busy || e.store.activeClaims().length || e.store.state.workLog?.some(w => w.status === 'running' || w.status === 'stopping'))) return;
    const start = entries.findIndex(e => e.store.project.id === control.lastProject) + 1;
    const order = entries.map((_,i) => (start+i) % entries.length).filter(i => enabled(entries[i].store,teams[i]) && !teams[i].inquiries.some(q=>q.error && q.phase==='done'));
    const open = (i:number) => teams[i].inquiries.find(item => item.phase !== 'done');
    const i = order.find(i => open(i) && (!open(i)?.retryAt || open(i)!.retryAt! <= now.toISOString()));
    const index = i ?? order.find(k => !open(k));
    if (index == null || i == null && control.used.investigations >= control.limits.investigations) return;
    const { store,engine } = entries[index], team = teams[index];
    const item = open(index) ?? newInquiry(team,now.toISOString(),!control.explored);
    if (item.retryAt && item.retryAt > now.toISOString()) return;
    const role = speaker(item), lane = initiativeLane(role);
    const [scheduler,runtime] = lane === 'knowledge' ? [office.knowledgeScheduler,engine.knowledgeAgents] :
        lane === 'it' ? [office.itScheduler,engine.itAgents] : lane === 'cto' ? [office.ctoScheduler,engine.ctoAgents] : [office.scheduler,engine.agents];
    const work: ScheduledWork = {
        store, work: { projectId: store.project.id, kind: 'initiative', id: item.id },
        stage: item.phase === 'investigate' ? 'employee-investigation' : 'employee-meeting',
        enqueuedAt: item.updated, rank: 99, slot: {role},
        eligibility: { state:'runnable', owner:role, reason:item.question, nextCheckAt:null },
        claimEligible: () => !office.fenced() && teamFor(store).revision === team.revision && !controlAt(db,store.clock.now()).paused,
        identity: () => String(teamFor(store).revision),
        execute: () => runTurn(store, db, item, (r,p,s,opts) => runtime.run(r,p,s,opts), () => office.fenced(),read),
    };
    await scheduler.pump([{ store, items: [work] }]);
}
