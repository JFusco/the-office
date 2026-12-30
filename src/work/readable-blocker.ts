import { recoveryLanguage } from './recovery-language';
import { withoutIdentifiers } from '../office/without-identifiers';
import { shortSummary } from './work-summary';

/** Labels put before a saved cause: `Error:` and the stopped-status labels (server/scheduling/stopped-reason.ts, with the
 *  earlier interrupted label kept for saved records), plus `Saved blocker (…):`. */
const LABEL = /^(?:Error|Blocked|Decision needed|Failed, not retried|Effect unconfirmed; read back, never resent|Interrupted, waiting for recovery|Interrupted|Stopped \([^)]*\)|Saved blocker \([^)]*\)):\s*/;
/** A sentence that only names a status; it explains nothing once a real cause is present. */
const BARE = /^(?:Blocked|Failed, not retried|Effect unconfirmed; read back, never resent|Interrupted|Stopped \([^)]*\)|Work is [\w-]+)\.?$/;
const NEXT_LABEL = /^(?:Next needed|Next owner|Next)\s*:\s*/i;
const CUT = /\s*(?:…|\.\.\.)$/;
const BOUNDARY = /(?<=[.!?…])\s+(?=\S)/;
const REVIEW_REFUSAL = 'Review reduction refused.';
/** The sentence that carries the decision or the next step. */
const DECISION = /^(?:verify|recheck|review reduction refused|move (?:this|the) (?:issue )?card|read back)\b|\b(?:decides?|decision|approv\w*|reply|next|retr(?:y|ies)|nothing (?:was|is) (?:pushed|sent|resent))\b/i;

function unlabelled(text: string) {
    let out = text.trim(), before = '';
    while (out !== before) { before = out; out = out.replace(LABEL, '').trim(); }
    return out.replace(/^Interrupted, waiting for recovery\.?$/, 'Interrupted');
}

function sentences(text: string) {
    return text.split('\n').flatMap(line => unlabelled(line).split(BOUNDARY)).map(unlabelled).filter(Boolean);
}

type Sentence = { raw: string; text: string; hidden?: boolean };
/** Compared without spacing differences or a "Next needed:" label, so a labelled copy of an action matches it. */
const flat = (text: string) => text.replace(/\s+/g, ' ').trim().replace(NEXT_LABEL, '');
/** Equal (a closing stop aside), or cut with "…" from the start of the other: a repeated or cut copy. */
function copyOf(a: string, b: string) {
    const x = flat(a), y = flat(b), stem = x.replace(CUT, '');
    if (x.replace(/[.!?]$/, '') === y.replace(/[.!?]$/, '')) return true;
    return stem !== x && !!stem && y.startsWith(stem);
}
const sameAs = (a: Sentence, b: Sentence) => copyOf(a.raw, b.raw) || copyOf(a.text, b.text);
const sentence = (raw: string): Sentence => ({ raw, text: recoveryLanguage(withoutIdentifiers(raw)) });
/** A cut mark on its own, left when a copy was cut just after a sentence, says nothing. */
const empty = (item: Sentence) => !item.text.replace(CUT, '').trim();

/** Keep the first sentence, the review refusal and the last decision whole before budgeting other sentences. */
function within(list: Sentence[], limit: number) {
    const decision = list.map((item, i) => i > 0 && DECISION.test(item.raw) ? i : -1).reduce((last, i) => Math.max(last, i), -1);
    const refusal = list.findIndex(item => item.raw === REVIEW_REFUSAL);
    const keep = new Set(list.length ? [0, refusal, decision].filter(i => i >= 0) : []);
    let length = [...keep].reduce((sum, i) => sum + list[i].text.length + 1, -1);
    list.forEach(({ text }, i) => {
        if (keep.has(i) || length + text.length + 1 > limit) return;
        keep.add(i); length += text.length + 1;
    });
    return list.filter((_, i) => keep.has(i)).map(item => item.text);
}

/** Sentences read as one paragraph; a part without a closing stop gets one before the next part. */
export function joinSentences(parts: (string | false | null | undefined)[]) {
    return parts.filter((part): part is string => !!part).reduce((out, text) => !out ? text : out + (/[.!?…:;]$/.test(out) ? ' ' : '. ') + text, '');
}

/**
 * One readable cause from every saved copy of it: identifiers scrubbed, `Error:` and status labels removed, each
 * sentence once (a cut copy is dropped in favour of the whole one), and whole sentences up to `limit`.
 * A sentence already said by `action` is left to the Next line.
 */
export function readableCause(causes: (string | false | null | undefined)[], limit = 480, action = '') {
    const kept: Sentence[] = sentences(action).map(raw => ({ ...sentence(raw), hidden: true }));
    for (const raw of causes.filter((cause): cause is string => typeof cause === 'string').flatMap(sentences)) {
        const next = sentence(raw);
        if (empty(next) || kept.some(other => sameAs(next, other))) continue;
        const cut = kept.findIndex(other => !other.hidden && sameAs(other, next));
        if (cut >= 0) kept[cut] = next;
        else kept.push(next);
    }
    const shown = kept.filter(item => !item.hidden);
    const real = shown.filter(item => !BARE.test(item.raw));
    return joinSentences(within(real.length ? real : shown, limit));
}

/**
 * A short preview of one saved text: its first line with links named, plus the last sentence on a later line that
 * carries the decision or next step; other later lines are evidence and stay out. Cut only between sentences.
 */
export function readablePreview(text = '', limit = 240, action = '') {
    const later = text.split('\n').filter(line => line.trim()).slice(1);
    const decisions = later.flatMap(line => sentences(shortSummary(line, Number.POSITIVE_INFINITY))).filter(item => DECISION.test(item));
    // A board decision can follow the refusal. Show why the checks stayed in place alongside the latest action.
    const refusal = decisions.find(item => item === REVIEW_REFUSAL);
    return readableCause([shortSummary(text, Number.POSITIVE_INFINITY), refusal, decisions.at(-1)], limit, action);
}

/** What a saved text holds beyond the sentences already on screen, line by line and in its own wording. */
export function remainingEvidence(detail = '', shown: (string | false | null | undefined)[] = []) {
    const seen = shown.filter((text): text is string => !!text).flatMap(sentences).map(sentence);
    return detail.split('\n').map(line => line.trim().split(BOUNDARY).filter(raw => {
        const item = sentence(unlabelled(raw));
        if (empty(item) || seen.some(other => sameAs(item, other))) return false;
        seen.push(item);
        return true;
    }).join(' ')).filter(Boolean).join('\n');
}

/** The recorded next action without its "Next needed:" or "Next owner:" label. */
export function recordedAction(text = '') {
    return recoveryLanguage(withoutIdentifiers(text.trim().replace(NEXT_LABEL, '')));
}

/** One Next line: the owner and the recorded action, or only the owner when none is recorded. Never invents an action. */
export function nextLine(owner = '', next = '') {
    const action = recordedAction(next);
    if (!action) return owner ? `Next owner: ${owner}` : '';
    const named = !owner || action.startsWith(owner) && !/^[\p{L}\p{N}]/u.test(action.slice(owner.length));
    return named ? `Next: ${action}` : `Next: ${owner} · ${action}`;
}

/** A blocker a person can act on: the cause once, never cut mid-sentence, then one Next line. */
export function readableBlocker({ causes, owner = '', next = '', limit = 480 }: {
    causes: (string | false | null | undefined)[];
    owner?: string;
    next?: string;
    limit?: number;
}) {
    const action = recordedAction(next);
    return { cause: readableCause(causes, limit, action), action, next: nextLine(owner, action) };
}
