import type { Entry } from './journal';
import type { Lead } from './sources';

export type Coverage = 'expired' | 'incomplete' | 'positive';

/** A stale inventory can still contain evidence of an active or waiting owner. */
export function missingCoverage(fresh: boolean, positive: boolean): { owner: string; coverage: Coverage } {
    return { owner: 'unknown', coverage: positive ? 'positive' : fresh ? 'incomplete' : 'expired' };
}

/** Read-only comparison. Never use this to admit a referral or action. */
export function sameResearch(last: Entry, live: Lead) {
    if (last.id !== live.id || last.episode !== live.episode) return false;
    const owned = last.owner === 'owned' || last.coverage === 'positive' || last.previouslyOwned;
    if (last.owner === 'unknown' && live.owner === 'unknown' && live.coverage === 'positive' && !owned) return false;
    if (!last.continuity || !live.continuity) return last.evidence === live.evidence;
    if (last.continuity !== live.continuity) return false;
    if (live.owner === 'unknown' && live.coverage === 'positive') return !!owned;
    if (live.owner === 'owned' && last.owner === 'unknown') return !!owned;
    if (last.evidence === live.evidence) return true;
    if (live.owner === 'unknown' && live.coverage) return last.owner === 'clear' || last.owner === 'owned';
    return !owned && last.owner === 'unknown' && live.owner === 'clear' &&
        (last.coverage === 'expired' || last.coverage === 'incomplete');
}

export function interruption(reason: string | undefined, saved: number) {
    const why = reason || 'Worker result unconfirmed.';
    return saved ? why + ' Saved ' + saved + ' completed tool result' + (saved === 1 ? '' : 's') +
        ' this wake. Inspect saved evidence and reconcile missing results before continuing.'
        : why + ' Recheck evidence, policy and worker availability before continuing from the saved turn.';
}
