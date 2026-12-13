import type { KnowledgeState, LearningSignals, LessonReference } from '../../src/contracts/knowledge';
import { lessonCitation } from './outcomes/citation';

/** Count observed events within the report window. Recurrence is temporal, never causal. */
export function learningSignals(k: KnowledgeState, from = '', to = '~'): LearningSignals {
    const within = (at?: string) => !!at && at >= from && at < to;
    const brain: LearningSignals['brain'] = {}, checks = { confirmed: 0, contradicted: 0, unknown: 0 };
    const skipped = new Map<string, { lesson: LessonReference; count: number }>();
    const first = new Map<string, string>();
    for (const exposure of k.exposures ?? []) {
        const at = exposure.dispatchedAt;
        if (!at || at >= to) continue;
        if (exposure.selected.length && exposure.subject) {
            const key = exposure.subject.kind + ':' + exposure.subject.id;
            if (at < (first.get(key) ?? '~')) first.set(key, at);
        }
        if (!within(at)) continue;
        const outcome = exposure.brainDelivery ?? 'unrecorded';
        brain[outcome] = (brain[outcome] ?? 0) + 1;
        for (const { reason, ...lesson } of exposure.omitted) {
            if (reason === 'grouped') continue;
            const key = lessonCitation(lesson), row = skipped.get(key) ?? { lesson, count: 0 };
            row.count++;
            skipped.set(key, row);
        }
    }
    for (const row of k.checkSummaries ?? []) if (within(row.at)) checks[row.result]++;
    const seen = new Set<string>();
    let repeatedStops = 0;
    for (const item of [...(k.followups ?? [])].sort((a,b) => a.createdAt.localeCompare(b.createdAt))) {
        const key = item.source.kind + ':' + item.source.id;
        const identity = JSON.stringify([key, item.fingerprint]);
        if (seen.has(identity) && within(item.createdAt) && (first.get(key) ?? '~') < item.createdAt) repeatedStops++;
        seen.add(identity);
    }
    return { brain, checks, repeatedStops,
        frequentOmissions: [...skipped.values()].filter(r => r.count > 1).sort((a,b) => b.count - a.count).slice(0,5),
        awaitingSupport: k.lessons.filter(l => l.assessment?.sharing === 'Requires independent repository proof').length,
        unanswered: (k.lookups ?? []).flatMap(s => s.records).filter(r => within(r.at) && r.outcome === 'unavailable' && r.technicalStatus === 'available').length };
}
