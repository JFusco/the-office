import type {Store} from '../store/store';
import type {Inquiry} from '../../src/contracts/initiative';
import {checkedProjectKey} from '../knowledge/lesson-for-project';
import {visibleHeldLesson} from '../knowledge/knowledge-snapshot';
import {possibleOverlap} from '../knowledge/recommendation-match';
import {lessonIssueInRepository} from '../knowledge/instruction-coverage';

function suggestions(store: Store) {
    const knowledge=store.state.knowledge, recipient=checkedProjectKey(store.project);
    if (!knowledge || !recipient) return [];
    return knowledge.lessons.filter(l=>l.scope==='project' && l.status!=='retired' && l.repositoryInstruction &&
        visibleHeldLesson(knowledge,l,recipient) && lessonIssueInRepository(store,l));
}

/** Wording can flag a collision. Only a literal match is treated as the same recommendation. */
export function harperSuggestion(store:Store, q:Inquiry) {
    if (!q.proposal) return;
    const change=q.proposal.change.trim(), lessons=suggestions(store);
    const exact=lessons.find(l=>l.statement.trim()===change);
    const lesson=q.harperId ? lessons.find(l=>l.id===q.harperId) :
        exact ?? lessons.find(l=>possibleOverlap(change,l.statement)||possibleOverlap(l.statement,change)) ??
        lessons.find(l=>l.paths.some(path=>q.proposal!.paths.includes(path)));
    if (!lesson?.repositoryInstruction) return;
    return {id:lesson.id,revision:lesson.revision,statement:lesson.statement,exact:!!q.harperId || lesson===exact,
        declined:lesson.repositoryInstruction.status==='declined',
        filed:lesson.repositoryInstruction.status==='filed'};
}

/** Give every speaker the same project inventory. Overlap is context, never evidence of correctness. */
export function harperContext(store: Store, item: Inquiry) {
    const all=suggestions(store);
    const terms=new Set((item.question+' '+(item.proposal?.change??'')).toLowerCase().match(/[a-z]{4,}/g));
    const related=harperSuggestion(store,item);
    const rows=all.map(l=>{
        const words=new Set([l.when,l.statement,l.check].join(' ').toLowerCase().match(/[a-z]{4,}/g));
        const score=(related?.id===l.id?10000:0)+(l.paths.some(path=>item.proposal?.paths.includes(path))?1000:0)+
            [...words].filter(word=>terms.has(word)).length;
        return {l,score};
    }).sort((a,b)=>b.score-a.score || b.l.updatedAt.localeCompare(a.l.updatedAt));
    return {total:rows.length,items:rows.slice(0,24).map(({l})=>({
        id:l.id,status:l.repositoryInstruction!.status,change:l.statement.slice(0,700),
        situation:l.when.slice(0,250),check:l.check.slice(0,250),paths:l.paths.slice(0,5),
    }))};
}

/** A suggestion can arrive between independent turns. Stop before another vote or owner decision. */
export function linkExistingSuggestion(store:Store,q:Inquiry,at:string) {
    const prior=harperSuggestion(store,q);
    if (!prior?.exact || q.improvement || q.harperId) return;
    q.harperId=prior.id; q.phase='done'; q.state='deferred'; delete q.grant;
    q.decision=prior.declined?'Harper’s record shows this change was declined.':prior.filed?'Harper already filed this change.':'Harper already has this suggestion.';
    q.updated=at; q.changes.push({at,text:q.decision});
}
