import { TriageResultSchema, type TriageResult } from '../../../src/contracts/overseer';

/**
 * The verdict inside a reader's framed result (#789): UTF-8 JSON that is exactly `{ run, verdict }`,
 * each member once, for the expected run, with a verdict that passes `TriageResultSchema` and its
 * cross-field rules. Give it a successful frame's payload and the same trusted reservation ID the frame
 * was read for. Never throws.
 */

export const GUEST_VERDICT_REFUSALS = ['not-utf8', 'not-json', 'wrong-shape', 'wrong-run', 'invalid-verdict'] as const;
export type GuestVerdictRefusal = typeof GUEST_VERDICT_REFUSALS[number];
export type GuestVerdict = { readonly ok: true; readonly verdict: TriageResult } | { readonly ok: false; readonly reason: GuestVerdictRefusal };

const refuse = (reason: GuestVerdictRefusal): GuestVerdict => Object.freeze({ ok: false, reason });

/** Commas separating the outermost object's members, in JSON text already known to parse. */
function outerSeparators(text: string): number {
    let depth = 0, inString = false, escaped = false, count = 0;
    for (const char of text) {
        if (inString) {
            if (escaped) escaped = false;
            else if (char === '\\') escaped = true;
            else if (char === '"') inString = false;
            continue;
        }
        if (char === '"') inString = true;
        else if (char === '{' || char === '[') depth++;
        else if (char === '}' || char === ']') depth--;
        else if (char === ',' && depth === 1) count++;
    }
    return count;
}

export function guestVerdict(payload: Uint8Array, expectedRun: string): GuestVerdict {
    let text: string;
    try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(payload); }
    catch { return refuse('not-utf8'); }
    let parsed: unknown;
    try { parsed = JSON.parse(text); }
    catch { return refuse('not-json'); }
    try {
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return refuse('wrong-shape');
        const keys = Object.keys(parsed).sort();
        // Two own keys and exactly one outer separator: each member appears exactly once.
        if (keys.length !== 2 || keys[0] !== 'run' || keys[1] !== 'verdict' || outerSeparators(text) !== 1) return refuse('wrong-shape');
        const { run, verdict } = parsed as { run: unknown; verdict: unknown };
        if (typeof run !== 'string') return refuse('wrong-shape');
        if (run !== expectedRun) return refuse('wrong-run');
        const result = TriageResultSchema.safeParse(verdict);
        if (!result.success) return refuse('invalid-verdict');
        return Object.freeze({ ok: true, verdict: result.data });
    } catch {
        return refuse('invalid-verdict');
    }
}
