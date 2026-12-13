import type { DatabaseSync } from 'node:sqlite';
import type { Store } from '../store/store';
import type { Inquiry, Team } from '../../src/contracts/initiative';
import { talents } from '../../src/contracts/initiative';
import { currentAssignment } from '../workers/assignment-context';
import { acceptTurn, contributionFor, speaker, type Answer } from './discussion';
import { controlAt, save, teamFor } from './records';
import { linkExistingSuggestion } from './harper';
import { meetingBrief } from './brief';
import { sourcePacket } from './source-packet';
import { gitRead, verifiedReferences } from './citations';
import { sanitize } from '../office/security';
import type { Role } from '../../src/shared';

export function enabled(store: Store, team: Team) {
    return team.mode !== 'off' && store.state.knowledge?.enabled && !store.state.paused && !store.state.draining &&
        team.repository === store.project.repository;
}
export type TurnRunner = (role: Role, prompt: string, schema: ReturnType<typeof contributionFor>, options: {
    stage: 'employee-investigation' | 'employee-meeting'; requestId: string; cwd: string;
    readOnly: true; effortKind: 'administrative'; timeout: number;
}) => Promise<Answer>;

/** A lost reservation may cost a turn. It must never buy a second one. */
export async function runTurn(store: Store, db: DatabaseSync, pending: Inquiry, run: TurnRunner, fenced: () => boolean, read = gitRead) {
    const team = teamFor(store), now = store.clock.now(), control = controlAt(db,now);
    const claim = currentAssignment()?.claim;
    const open = team.inquiries.find(i => i.id === pending.id);
    if (!claim || claim.work.id !== pending.id || claim.work.kind !== 'initiative' || team.active || fenced() ||
        control.paused || !enabled(store,team) || control.used.turns >= control.limits.turns) return;
    if (!open) {
        if (pending.phase !== 'investigate' || control.used.investigations >= control.limits.investigations) return;
        control.used.investigations++;
        control.lastProject = store.project.id; control.explored ||= pending.exploration;
        team.inquiries.push(pending);
    }
    const item = open ?? pending, role = speaker(item);
    if (control.reservations?.includes(claim.id)) return;
    (control.reservations ??= []).push(claim.id);
    control.used.turns++;
    save(db,control);
    team.active = { claim: claim.id, id: item.id, role, at: now.toISOString() };
    save(store.db,team);
    try {
        if (!item.base) {
            try { item.base = read(store.project.repo,['rev-parse','--verify','refs/remotes/origin/' + store.project.target + '^{commit}']); }
            catch { /* project records remain available without a checkout */ }
            save(store.db,team);
        }
        const brief = meetingBrief(store, team, item, control,sourcePacket(store.project.repo,item,read));
        const schema = contributionFor(brief.references);
        const answer = schema.parse(await run(role, brief.prompt, schema,
            { stage: item.phase === 'investigate' ? 'employee-investigation' : 'employee-meeting', requestId: item.id,
                cwd: store.project.repo, readOnly: true, effortKind: 'administrative', timeout: 180000 }));
        const next = teamFor(store), at = store.clock.now(), limits = controlAt(db,at);
        const current = next.inquiries.find(i => i.id === item.id);
        if (next.active?.claim !== claim.id) return;
        delete next.active;
        if (current && next.revision === team.revision && limits.revision === control.revision && current.phase === item.phase && current.posts.length === item.posts.length &&
            enabled(store,next) && !limits.paused && !fenced() && store.activeClaims().some(c => c.id === claim.id && c.status !== 'stopping')) {
            answer.evidence = verifiedReferences(store,answer.evidence.filter(ref => brief.references.has(ref)),read,current.base);
            const meetings = limits.used.meetings;
            acceptTurn(next,current,answer,at.toISOString(),limits);
            linkExistingSuggestion(store,current,at.toISOString());
            if (meetings !== limits.used.meetings) save(db,limits);
            if (current.phase === 'done' && current.state !== 'declined') {
                for (const post of current.posts) {
                    if (post.author === 'owner' || !post.evidence.length || post.phase === 'prepare') continue;
                    next.memories.push({ id: claim.id + '-' + next.memories.length, owner: post.author,
                        topic: talents[post.author][0], source: post.evidence.join(', '), context: current.id,
                        at: post.at, text: post.text, status: 'observation', notes: [] });
                }
            }
        }
        else if (current) current.changes.push({ at: at.toISOString(), text:'Turn superseded by new input or changed controls.' });
        save(store.db,next);
    } catch (error) {
        const next = teamFor(store);
        if (next.active?.claim !== claim.id) return;
        delete next.active;
        const current = next.inquiries.find(i => i.id === item.id);
        if (current && current.phase !== 'done') {
            current.error = sanitize(String(error)).slice(0,300);
            current.failures = (current.failures ?? 0) + 1;
            current.retryAt = new Date(store.clock.now().getTime() + current.failures * 900000).toISOString();
            if (current.failures >= 3) {
                current.phase = 'done'; current.state = 'deferred'; current.decision = 'Investigation paused after three failed attempts.';
                if (current.meetingAt) current.endedAt = store.clock.now().toISOString();
            }
        }
        save(store.db,next);
    }
}
