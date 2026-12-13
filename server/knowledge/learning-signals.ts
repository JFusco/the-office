import type { KnowledgeState, LearningSignals, LessonReference } from '../../src/contracts/knowledge';
import { lessonCitation } from './outcomes/citation';

/** Count observed events within the report window. Recurrence is temporal, never causal. */
export function learningSignals(k: KnowledgeState, from = '', to = '~'): LearningSignals {
    const within = (at?: string) => !!at && at >= from && at < to;
    const brain: LearningSignals['brain'] = {}, checks = { confirmed: 0, contradicted: 0, unknown: 0 };
    const skipped = new Map<string, { lesson: LessonReference; count: number }>();
    let omittedNotes = 0;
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
        omittedNotes += exposure.brainOmitted ?? 0;
        brain[outcome] = (brain[outcome] ?? 0) + 1;
        for (const { reason, ...lesson } of exposure.omitted) {
            if (reason === 'grouped') continue;
            const key = lessonCitation(lesson), row = skipped.get(key) ?? { lesson, count: 0 };
            row.count++;
            skipped.set(key, row);
        }
    }
    for (const row of k.checkSummaries ?? []) if (within(row.at)) checks[row.result]++;
    let repeatedStops = 0;
    for (const item of k.followups ?? []) {
        const supplied = first.get(item.source.kind + ':' + item.source.id);
        if (!supplied) continue;
        const seen = new Set<string>();
        let stopped = false;
        for (const event of item.history) {
            if (event.disposition === 'confirmed' || event.disposition === 'superseded') {
                stopped = false;
                continue;
            }
            if (event.disposition === 'unknown') continue;
            if (!stopped && seen.has(event.fingerprint) && within(event.at) && event.at > supplied) repeatedStops++;
            stopped = true;
            seen.add(event.fingerprint);
        }
    }
    const dispatched = new Set(k.exposures?.filter(e=>e.dispatchedAt).map(e=>e.id));
    return { brain, checks, repeatedStops, omittedNotes,
        frequentOmissions: [...skipped.values()].filter(r => r.count > 1).sort((a,b) => b.count - a.count).slice(0,5),
        awaitingSupport: k.lessons.filter(l => l.assessment?.sharing === 'Requires independent repository proof').length,
        unanswered: (k.lookups ?? []).filter(s => dispatched.has(s.id)).flatMap(s => s.records).filter(r => within(r.at) && r.brainDelivery === 'no-match').length };
}
