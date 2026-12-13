import { acceptForHarper } from './send-to-harper';
import { harperSuggestion } from './harper';
import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { z } from 'zod';
import type { Store } from '../store/store';
import { controlAt, save, teamFor } from './records';
import { reconcileExperience } from './experience';
import { trial } from './trial';
import { sanitize } from '../office/security';

const revision = z.number().int().nonnegative();
const text = z.string().trim().min(1).max(800);
const id = z.string().min(1).max(128);
const patch = z.discriminatedUnion('action', [
    z.object({ action:z.literal('controls'),revision,paused:z.boolean(),limits:z.object({
        investigations:z.number().int().min(0).max(12), meetings:z.number().int().min(0).max(8),
        turns:z.number().int().min(0).max(64),
    }).strict() }).strict(),
    z.object({ action:z.literal('mode'),revision,mode:z.enum(['off','propose','limited']) }).strict(),
    z.object({ action:z.literal('import'),revision }).strict(),
    z.object({ action:z.literal('memory'),revision,id,operation:z.enum(['note','correct','retire']),text }).strict(),
    z.object({ action:z.literal('meeting'),revision,id,operation:z.enum(['join','end','decline','defer','accept','resolve']),text,compared:z.object({id,revision}).strict().optional() }).strict(),
]);
export function changeTeam(store: Store, db: DatabaseSync, raw: unknown) {
    const command = patch.parse(raw), at = store.clock.now().toISOString();
    if (command.action === 'controls') {
        const control = controlAt(db,store.clock.now());
        if (control.revision !== command.revision) throw Error('Office controls changed. Refresh and retry.');
        control.paused = command.paused; control.limits = command.limits; save(db,control);
        return;
    }
    const team = teamFor(store);
    if (command.revision !== team.revision) throw Error('The team has a newer update. Refresh and retry.');
    switch (command.action) {
        case 'import': reconcileExperience(store,team); break;
        case 'mode':
            if (command.mode === team.mode) return;
            if (command.mode === 'limited' && (team.mode !== 'propose' || !trial(store,team).ready))
                throw Error('Trial requirements have not been met.');
            if (command.mode !== 'off' && !team.since) team.since = at;
            if (command.mode === 'off') delete team.since;
            team.mode = command.mode;
            if (command.mode === 'limited') team.grant = randomUUID();
            else {
                delete team.grant;
                return store.transaction(()=>{
                    for (const q of team.inquiries) {
                        if (q.state!=='delivery') { delete q.grant; continue; }
                        const item=store.state.knowledge?.improvements?.find(i=>i.id===q.improvement);
                        if (!item || item.providerId || item.effectIds.some(id=>store.getEffect(id)?.dispatchedAt)) continue;
                        item.status='closed'; item.detail='Grant withdrawn before publication.';
                        q.state='deferred'; q.decision=item.detail; delete q.grant;
                    }
                    save(store.db,team);
                });
            }
            break;
        case 'memory': {
            const m = team.memories.find(m => m.id === command.id);
            if (!m || m.status === 'retired') throw Error('Memory unavailable');
            const value = sanitize(command.text);
            if (command.operation !== 'note') {
                const control = controlAt(db,store.clock.now());
                const before = control.specialties.length;
                control.specialties = control.specialties.filter(s=>s.owner!==m.owner || s.topic!==m.topic);
                if (control.specialties.length !== before) save(db,control);
            }
            m.notes.push({ at, text:command.operation === 'correct' ? 'Previous wording · ' + m.text : value });
            if (command.operation === 'correct') { m.text = value; m.status = 'observation'; }
            if (command.operation === 'retire') m.status = 'retired';
            break;
        }
        case 'meeting': {
            const item = team.inquiries.find(q => q.id === command.id);
            if (!item || item.harperId || item.improvement && !(command.operation === 'decline' && ['delivery','deferred'].includes(item.state))) throw Error('Discussion unavailable for this action');
            const input = sanitize(command.text);
            if (command.operation==='accept' && store.project.provider==='github')
                return acceptForHarper(store,db,team,item,input,command.compared);
            if (command.operation === 'decline' && item.phase !== 'done') {
                item.phase = 'done'; item.state = 'declined'; item.decision = input;
                if (item.meetingAt) item.endedAt = at;
                delete item.grant;
            } else if (command.operation === 'resolve') {
                if (!item.error || item.phase !== 'done') throw Error('No stopped inquiry to resolve');
                item.changes.push({at,text:item.error});
                delete item.error;
            } else if (command.operation === 'join' || command.operation === 'end') {
                if (!item.meetingAt || item.endedAt) throw Error('The meeting is not open');
                item.posts.push({ phase:'input', author:'owner', at, text:input, evidence:[], verdict:'uncertain' });
                if (command.operation === 'end') {
                    item.endedAt = at; item.phase = 'done'; item.state = 'deferred'; item.decision = input;
                }
            } else {
                if (!item.improvement && harperSuggestion(store,item)?.exact)
                    throw Error('Use Harper’s existing suggestion in Lessons to review this change.');
                if (item.phase !== 'done' || !item.proposal) throw Error('Wait for a final proposal');
                item.state = command.operation === 'accept' ? 'accepted' : command.operation === 'defer' ? 'deferred' : 'declined';
                item.decision = input; delete item.grant;
            }
            item.updated = at; item.changes.push({ at,text:'Joe · ' + command.operation + ' · ' + input });
        }
    }
    save(store.db,team);
}
