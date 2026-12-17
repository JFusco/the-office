import type { Store } from '../../store/store';
import type { Tool } from './read-plan';
import type { Lead } from './sources';
import { sourceFacts } from './sources';
import { captureLearning } from '../../knowledge/learning-events';

export type Entry = Lead & {
    state: 'working' | 'continue' | 'waiting' | 'interrupted' | 'progressing' | 'unconfirmed' | 'verified';
    at: string; first: string; nextAt: string | null; claim: string; release: string;
    finding: string; next: string; turns: number; attempts: number; folder: string; session?: string;
    handoffId?: string; pendingAdvice?: string;
    referredAdvice?: string[];
    /** The private log holds the full request and outcomes. Missing results have unknown disposition. */
    turn?: { id: string; request: string; evidence?: string; tools: Partial<Record<Tool,
        { status: 'requested' | 'completed' | 'failed'; result?: string }>> };
};
export function latest(store: Store): Entry[] {
    return store.db.prepare('SELECT body FROM investigation_log WHERE sequence IN (SELECT MAX(sequence) FROM investigation_log GROUP BY thread) ORDER BY sequence DESC')
        .all().map(r => JSON.parse(String(r.body)));
}
export function record(store: Store, entry: Entry) {
    store.db.prepare('INSERT INTO investigation_log(thread,body) VALUES (?,?)').run(entry.id, JSON.stringify(entry));
}
export function due(previous: Entry | undefined, lead: Lead, now: Date) {
    if (!previous || previous.evidence !== lead.evidence || ['verified','progressing','unconfirmed'].includes(previous.state)) return true;
    return !!previous.nextAt && Date.parse(previous.nextAt) <= now.getTime();
}

/** Disappearance, check completion and resumption are distinct from proof of the original objective. */
export function observe(store: Store, entries: Entry[], current: Lead[]) {
    const now = store.clock.now();
    for (const last of entries) {
        if (last.state === 'working' && store.activeClaims().some(c => c.id === last.claim)) continue;
        const active = current.some(item => item.id === last.id);
        if (active && last.state !== 'working') continue;
        const { job, verified, follow } = sourceFacts(store, last.work, last);
        const state = active ? 'interrupted' : verified ? 'verified' :
            job && ['working','queued','watching'].includes(job.status) ? 'progressing' : 'unconfirmed';
        if (last.state === state) continue;
        const next = active ? 'Review the interrupted turn and continue from saved evidence.' :
            verified ? 'Original owner verified completion.' : state === 'progressing' ?
                'Watch the original delivery through completion.' : 'Check the original outcome. No completion proof yet.';
        store.transaction(() => {
            record(store, { ...last, state, next, at: now.toISOString(), nextAt: active ? now.toISOString() : null });
            if (verified && follow && last.finding) captureLearning(store, follow.source, follow.key, 'recovery', last.episode,
                { episode: last.episode, ownerOutcome: state }, 'Original work completed. Prior investigation (causality unproven): ' + last.finding);
        });
    }
}
