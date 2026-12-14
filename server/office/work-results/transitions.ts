import type { Member } from './contract';
import type { ResultsWindow } from './window';

export type Transition = { ref: string; opening: Member | null; closing: Member };
const findingLimit = 8;

export function limitFindings(w: ResultsWindow, members: Member[], transitions: Transition[]) {
    const openings = new Map<Member, Set<Member>>();
    const selections = new Map<Member, { keep: Set<string>; omit: Set<string> }>();

    function selection(member: Member) {
        let refs = selections.get(member);
        if (!refs) {
            refs = { keep: new Set(), omit: new Set() };
            selections.set(member, refs);
        }
        return refs;
    }

    function reserve({ ref, opening, closing }: Transition) {
        const start = opening && selection(opening), end = selection(closing);
        if (start?.keep.size === findingLimit || end.keep.size === findingLimit) {
            start?.omit.add(ref);
            end.omit.add(ref);
            return;
        }
        start?.keep.add(ref);
        end.keep.add(ref);
        // A historical match qualifies even with no visible opening to reserve.
        const support = openings.get(closing) ?? new Set<Member>();
        if (opening) support.add(opening);
        openings.set(closing, support);
    }

    // Defer historical matches only until the end of their closing report.
    const historical: Transition[] = [];
    for (const [i, match] of transitions.entries()) {
        if (match.opening) reserve(match);
        else historical.push(match);
        if (transitions[i + 1]?.closing === match.closing) continue;
        for (const past of historical) reserve(past);
        historical.length = 0;
    }

    for (const member of members) {
        if (openings.has(member)) member.status = 'repair';
        if (member.findings.length > findingLimit) w.coverage.limited = true;
    }

    function apply(retained: Member[], partial: ReadonlyMap<Member, Member>) {
        if (partial.size) {
            for (const { ref, opening, closing } of transitions) {
                const chosen = partial.get(closing);
                if (!chosen || !opening || opening === chosen) continue;
                for (const member of [opening, closing]) {
                    const refs = selection(member);
                    refs.keep.delete(ref);
                    refs.omit.add(ref);
                }
            }
            // A dropped pair can free a slot for a historical match on the same report.
            for (const { ref, opening, closing } of transitions) {
                if (opening) continue;
                const { keep, omit } = selection(closing);
                if (keep.size < findingLimit && omit.delete(ref)) keep.add(ref);
            }
        }

        for (const member of retained) {
            const refs = selections.get(member);
            if (member.findings.length <= findingLimit && !refs?.omit.size) continue;
            let remaining = findingLimit - (refs?.keep.size ?? 0);
            member.findings = member.findings.filter(({ ref }) => {
                if (refs?.keep.has(ref)) return true;
                if (refs?.omit.has(ref) || remaining === 0) return false;
                remaining--;
                return true;
            });
        }
    }
    return { openings, apply };
}
