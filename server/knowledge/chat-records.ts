import { groupRecords, lessonKey } from '../../src/knowledge/lesson-groups';
import type { KnowledgeState, Lesson } from '../../src/contracts/knowledge';
import type { KnowledgeContext } from './context';

/** Resolve only the names behind an already visible shared decision for Joe. */
function confirmedBy(lesson: Lesson, context?: KnowledgeContext) {
    if (!context || !lesson.automatic || lesson.status !== 'active') return;
    const proofs = lesson.automatic.proofs;
    return [...context.stores.values()].filter(store => store.state.knowledge?.observedActions?.some(row =>
        proofs.includes(row.id) && row.result === 'confirmed' && row.corroboration?.family === lesson.checkedMethod?.family &&
        row.corroboration?.version === lesson.checkedMethod?.version)).map(store => store.project.name);
}

export function chatRecords(k: KnowledgeState | undefined, question: string, context?: KnowledgeContext) {
    const terms = [...new Set(question.toLowerCase().match(/[\p{L}\d_-]{3,}/gu) ?? [])]
        .filter(t => !/^(the|what|when|about|how|and|have|was|our|from|this|that|did|with|why|are|can|for)$/.test(t)).slice(0,40);
    const history = /\b(before|past|previous\w*|earlier|last|histor\w+|replaced|retired|supersed\w+|used to|changed|outdated|failed|again)\b/i.test(question);
    function rank<T>(items: T[], text: (item:T) => string, date: (item:T) => string): T[] {
        return items.map(item => {
            const value = text(item).toLowerCase();
            return { item, score: terms.filter(term => value.includes(term)).length };
        }).sort((a,b) => b.score - a.score || date(b.item).localeCompare(date(a.item))).map(r => r.item);
    }
    const select = (items: Lesson[], limit: number) => {
        const ordered = rank(items, l => [l.id,l.statement,l.when,l.check,l.detail,...l.paths,...l.stages].join(' '), l => l.updatedAt);
        const groups = groupRecords(ordered,lessonKey);
        const records = groups.slice(0,limit).map(([item,...rest]) => ({
            id:item.id, scope:item.scope, revision:item.revision, tier:item.tier, status:item.status, assessment:item.assessment,
            when:item.when, statement:item.statement, check:item.check, stages:item.stages, checkedStage:item.checkedStage,
            paths:item.paths.slice(0,4), kind:item.kind, supersededBy:item.supersededBy, grouped:rest.length,
            agents:item.repositoryInstruction?.status, evidence:item.evidence.slice(0,2).map(e => e.url || e.ref),
            confirmingProjects:confirmedBy(item,context)
        }));
        return { records, omitted:groups.length - records.length };
    };
    const all = [...(k?.lessons ?? []), ...(k?.officeLessons ?? [])];
    const active = all.filter(l => l.status === 'active' && l.tier !== 'hypothesis' && l.assessment?.status !== 'Suspended');
    return {
        lessons:select(active.filter(l => l.scope === 'project'),24),
        officeLessons:select(active.filter(l => l.scope === 'office'),12),
        awaitingReview:select(all.filter(l => l.status === 'active' && !active.includes(l)),6),
        proposed:k?.officeProposals?.filter(p => p.status === 'proposed').slice(-5).map(p => p.statement),
        historical:history ? select(all.filter(l => l.status === 'retired'),8) : undefined,
        retrospectives:rank(k?.retrospectives ?? [],r => r.key + ' ' + r.summary,r => r.at).slice(0,10)
            .map(r => ({ key:r.key, trigger:r.trigger, summary:r.summary.slice(0,600), at:r.at })),
        blockers:rank(k?.followups ?? [],r => r.key + ' ' + r.nextAction + ' ' + r.disposition,r => r.updatedAt)
            .slice(0,16).map(({source,owner,nextAction,disposition,updatedAt}) => ({source,owner,nextAction,disposition,updatedAt})),
    };
}
