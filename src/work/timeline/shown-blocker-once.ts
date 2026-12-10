import { remainingEvidence } from '../readable-blocker';
import { shortSummary } from '../work-summary';
import type { TimelineEntry } from './ticket-history';

/** Each shown text in its saved form and in the first-line form a history row records it. */
function shownForms(shown: (string | false | null | undefined)[]) {
    return shown.filter((text): text is string => !!text).flatMap(text => [text, shortSummary(text, Number.POSITIVE_INFINITY)]);
}

/**
 * A Jira/Azure history row without the blocker the timeline status already shows. A blocked row keeps its own event
 * and time; its label and detail drop the repeated sentences, and a label left with no text of its own reads "Blocked".
 */
export function withoutShownBlocker(entry: TimelineEntry, shown: (string | false | null | undefined)[]): Pick<TimelineEntry, 'label' | 'detail'> {
    if (entry.mark !== 'blocked') return { label: entry.label, detail: entry.detail };
    const seen = shownForms(shown);
    if (!seen.length) return { label: entry.label, detail: entry.detail };
    const detail = remainingEvidence(entry.detail, seen) || undefined;
    if (!entry.said || !entry.label.endsWith(entry.said)) return { label: entry.label, detail };
    const by = entry.label.slice(0, entry.label.length - entry.said.length);
    return { label: by + (remainingEvidence(entry.said, seen) || 'Blocked'), detail };
}
