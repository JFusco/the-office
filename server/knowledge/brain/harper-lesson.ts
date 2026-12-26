// Candidate protocol v1. Only these fixed, public phrases can become wire fields.
// Local conditions, job descriptions, evidence and check prose never cross this boundary.
const profiles = [
    {
        domain: 'tooling', when: 'filtered-tests', check: 'compare-inventory',
        condition: /\b(?:filter(?:ed|ing)?|select(?:ed|ion|ing)?)\b/i, subject: /\btests?\b/i,
        practices: ['selected tests', 'executed tests'].flatMap(actual =>
            ['expected tests', 'required regression tests'].map(expected => `compare ${actual} with ${expected}`)),
        reasons: ['avoid missing regression cases', 'avoid missing nested tests'],
    },
    {
        domain: 'tooling', when: 'pagination', check: 'page-boundaries',
        condition: /\b(?:pages|pagination|paginated)\b/i, subject: /\b(?:records|keys)\b/i,
        practices: ['records', 'keys'].map(kind => `compare collected ${kind} with expected ${kind}`),
        reasons: ['avoid missing records', 'avoid duplicate records'],
    },
    {
        domain: 'tooling', when: 'uncertain-write', check: 'reconcile-state',
        condition: /\b(?:uncertain|interrupted|unknown|lost response)\b/i, subject: /\bwrites?\b/i,
        practices: ['uncertain', 'interrupted'].flatMap(state =>
            ['stored receipts', 'remote state'].map(evidence => `reconcile ${state} writes against ${evidence}`)),
        reasons: ['avoid duplicate writes', 'avoid reporting an unknown result as final'],
    },
    {
        domain: 'accessibility', when: 'dialog-close', check: 'keyboard-navigation',
        condition: /\bdialogs?\b/i, subject: /\bfocus\b/i,
        practices: ['return focus to the invoking control', 'return focus to a logical fallback'],
        reasons: ['preserve keyboard navigation', 'avoid losing focus'],
    },
];

export type SuggestionText = { practice: string; why: string; when: string; check: string };

// The accepted validation must identify a single supported condition. Keyword
// agreement can justify asking for a proposal, never an assertion of success.
export function harperProfile(summary: string) {
    const matches = profiles.filter(p => p.condition.test(summary) && p.subject.test(summary));
    if (matches.length !== 1) return;
    const { domain, when, check, condition, subject, practices, reasons } = matches[0];
    return {
        instruction: 'Only if the validation evidence supports a matching brainSuggestion, use one exact practice from ' +
            JSON.stringify(practices) + ' and one exact why from ' + JSON.stringify(reasons) +
            '. Keep when and check specific. Never force a match or infer a result. Other suggestions may use ordinary wording.\n',
        lesson(input: SuggestionText) {
            const practice = practices.find(value => value === input.practice);
            const why = reasons.find(value => value === input.why);
            if (!practice || !why || !condition.test(input.when) || !subject.test(input.check)) return;
            return { version: 1, producer: 'harper', domain, evidence: 'delivery-check', when, practice, why, check, limits: 'proposed-only' };
        },
    };
}
