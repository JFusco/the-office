import { randomUUID } from 'node:crypto';
import type { Lesson } from '../../src/shared';
import type { Inquiry, Team } from '../../src/contracts/initiative';
import type { Store } from '../store/store';
import { sanitize } from '../office/security';
import { instructionConflict } from '../knowledge/instruction-coverage';
import { checkedProjectKey } from '../knowledge/lesson-for-project';
import { controlAt, save } from './records';
import { harperSuggestion } from './harper';
import { safePath } from './paths';
import type { DatabaseSync } from 'node:sqlite';

/** Save the owner decision and Harper's local suggestion together. Only Harper's File issue action authorizes filing. */
export function acceptForHarper(store: Store, db: DatabaseSync, team: Team, q: Inquiry, reason:string, compared?:{id:string;revision:number}) {
    const knowledge = store.state.knowledge, key = checkedProjectKey(store.project);
    const now = store.clock.now(), at = now.toISOString();
    if (!key || !knowledge?.enabled || team.mode==='off' || controlAt(db,now).paused ||
        store.state.paused || store.state.draining || store.project.repository!==team.repository)
        throw Error('Choose an active GitHub project with employee initiative enabled.');
    if (!q.proposal || q.improvement || q.phase!=='done' || q.error || q.harperId ||
        !['accepted','deferred'].includes(q.state)) throw Error('This proposal is unavailable for acceptance.');
    const prior=harperSuggestion(store,q);
    if (prior?.exact && prior.declined) throw Error('This change was previously declined at Harper’s desk.');
    if ((prior && !prior.exact || compared) && (!prior || compared?.id!==prior.id || compared.revision!==prior.revision))
        throw Error('The related suggestion changed. Compare it at Harper’s desk before accepting.');
    const publicText=(text:string)=>{
        for (const post of q.posts.filter(p=>p.author==='owner')) {
            if (post.text.length>=8) text=text.replaceAll(post.text,'[private input omitted]');
        }
        return sanitize(text).replaceAll('@','＠');
    };
    const p = q.proposal;
    const lesson: Lesson = {
        id:randomUUID(), scope:'project', kind:'process', status:'active', tier:'hypothesis', revision:1,
        originProjectId:store.project.id, employeeProposal:{inquiry:q.id,repository:team.repository,category:p.category},
        when:publicText(q.question), statement:publicText(p.change.trim()), check:p.criteria.map(publicText).join('\n'),
        detail:[p.benefit,'Check the current behavior · '+p.reproduction,'Risk · '+p.risk].map(publicText).join('\n'),
        stages:['any'], paths:p.paths.filter(safePath),
        sourceRetrospectiveId:'', sourceSubject:{kind:'investigation',id:q.id},
        evidence:[{kind:'learning',ref:q.id,url:'',detail:'Accepted project proposal from the Review Table'}],
        repositoryInstruction:{status:'proposed',...(prior && !prior.exact ? {
            review:'Reviewed separately from “'+prior.statement+'” (revision '+prior.revision+').',
        }:{})}, createdAt:at, updatedAt:at,
    };
    store.transaction(()=>{
        if (!prior?.exact) {
            const conflict = instructionConflict(store,lesson);
            if (conflict) throw Error(conflict);
            knowledge.lessons.push(lesson);
        }
        q.harperId=prior?.exact ? prior.id : lesson.id;
        q.updated=at; q.state='accepted'; q.decision=reason;
        delete q.grant;
        q.changes.push({at,text:'Joe · accept · '+reason});
        save(store.db,team);
    });
}
