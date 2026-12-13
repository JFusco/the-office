import { learningSignals } from './learning-signals';
import type { KnowledgeContext } from './context';
import type { KnowledgeActivityPage } from '../../src/contracts/knowledge-views';
import { storeKnowledgeSnapshot } from './knowledge-snapshot';
export function knowledgeActivity(context: KnowledgeContext, project: string): KnowledgeActivityPage {
    const knowledge = storeKnowledgeSnapshot(project, context.stores.get(project)), events: KnowledgeActivityPage['events'] = [];
    for (const l of [...(knowledge?.lessons || []), ...(knowledge?.officeLessons || [])]) events.push({ id: `lesson:${l.id}`, at: l.createdAt, kind: 'curated', title: l.statement, detail: `${l.scope} advisory lesson · ${l.status}` });
    const supplied = (knowledge?.exposures || []).filter(e => e.dispatchedAt);
    for (const e of supplied) events.push({ id: `exposure:${e.id}`, assignmentId:e.id,at: e.dispatchedAt!, kind: 'supplied', title: `${e.stage} assignment`, detail: `${e.selected.length} lessons and ${e.evidence?.length||0} evidence excerpts supplied · application unknown` });
    const dispatched = new Set(supplied.map(e => e.id));
    const lookups=(knowledge?.lookups||[]).filter(s=>dispatched.has(s.id)).flatMap(s=>s.records.filter(r=>r.outcome==='served').map(r=>({...r,id:s.id,stage:s.stage})));
    for(const r of lookups)events.push({id:`lookup:${r.id}:${r.index}`,assignmentId:r.id,at:r.at,kind:'retrieved',title:`${r.stage} knowledge lookup`,detail:`${r.selected.length} excerpts returned in a recorded lookup · application unknown`});
    const outcomes=(knowledge?.outcomes||[]).filter(s=>dispatched.has(s.assignmentId));
    for(const r of outcomes)events.push({id:r.id,assignmentId:r.assignmentId,at:r.at,kind:'verified',title:`${r.stage} accepted outcome citation`,detail:`Accepted outcome cites ${r.lessons.length} exact lesson revisions and ${r.evidence.length} supplied or retrieved evidence identities. General application remains unknown.`});
    for (const [index, row] of (knowledge?.checkSummaries ?? []).entries()) {
        const lesson = knowledge?.lessons.find(l => l.id === row.lesson.id && l.scope === row.lesson.scope);
        const assignmentId = row.assignmentId && dispatched.has(row.assignmentId) ? row.assignmentId : undefined;
        events.push({ id: 'check:' + index, at: row.at, kind: row.result, assignmentId,
            title: lesson?.statement ?? 'Independent method check',
            detail: [row.stage, 'Independent check of revision ' + row.lesson.revision,
                row.offered ? 'offered' : 'no offer recorded', row.cited ? 'cited' : 'no citation recorded'].join(' · ') });
    }
    const signals = knowledge && learningSignals(knowledge);
    for (const row of signals?.frequentOmissions ?? []) {
        const items = row.lesson.scope === 'office' ? knowledge?.officeLessons : knowledge?.lessons;
        row.title = items?.find(l => l.id === row.lesson.id && l.revision === row.lesson.revision)?.statement;
    }
    return { signals, events: events.sort((a,b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id)).slice(0,50), truncated: events.length > 50, supplied: supplied.length, retrieved: lookups.length, verified: outcomes.length,
        limitations: ['Latest 50 events.', 'Supplied and retrieved knowledge do not prove application. Cited means an accepted result named the lesson or note; it is history, not a grade. General application remains unknown.'] };
}
