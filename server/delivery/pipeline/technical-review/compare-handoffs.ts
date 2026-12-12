import { frozenHandoff, type FrozenFacts } from './frozen-handoff';

type Verdict = 'passed' | 'blocked' | 'wait';
type Settings = { model: string; effort: string };
type Observation = Settings & { verdict: Verdict; citations: string[]; tokens: number | null; elapsedMs: number | null };
export interface FixtureRunner extends Settings {
    expected: Verdict;
    run(input: Readonly<Settings & { prompt: string; read(id: string): Buffer }>): Observation;
}
export interface RecordedReview {
    outcome: string | null;
    citations: string[];
    inputTokens: number | null;
    outputTokens: number | null;
    elapsedMs: number | null;
}

const measured = (n: number | null) => n === null || Number.isSafeInteger(n) && n >= 0;

/** Compare two representations, never two different readings of a mutable project. No live worker or Effect hooks. */
export function compareHandoffs(facts: FrozenFacts, source: { recorded: RecordedReview } | { fixture: FixtureRunner }) {
    const { original, structured, files, required, gaps } = frozenHandoff(facts);
    const recorded = 'recorded' in source ? source.recorded : null;
    const summary = {
        recorded, gaps, required: required.length, lost: required.filter(id => !files.has(id)),
        originalBytes: original ? Buffer.byteLength(original) : null, structuredBytes: structured ? Buffer.byteLength(structured) : null,
    };
    const incomplete = { ...summary, compared: false, old: null, proposed: null,
        changed: null, falseBlock: null, missedBlock: null, falseClearance: null } as const;
    if ('recorded' in source) {
        const citations = source.recorded.citations;
        if (!citations.length || new Set(citations).size !== citations.length ||
            citations.some(id => !files.has(id) || id === 'schema' || id === 'lessons')) gaps.push('unverified-citation');
        return incomplete;
    }
    if (gaps.length) return incomplete;

    // The fixture receives only copies of verified evidence. No checkout, process, writable tool or live store.
    const { model, effort, expected, run } = source.fixture;
    const observe = (prompt: string) => {
        const readIds = new Set<string>();
        const read = (id: string) => {
            const bytes = files.get(id);
            if (!bytes) { gaps.push('unavailable-read'); throw new Error('Unverified input'); }
            readIds.add(id);
            return Buffer.from(bytes);
        };
        const response = structuredClone(run(Object.freeze({ model, effort, prompt, read })));
        if (!model.trim() || !effort.trim() || response.model !== model || response.effort !== effort ||
            !['passed', 'blocked', 'wait'].includes(response.verdict) || !measured(response.tokens) || !measured(response.elapsedMs))
            gaps.push('unmatched-observation');
        const { citations } = response;
        if (!citations.length || new Set(citations).size !== citations.length ||
            citations.some(id => !readIds.has(id) || id === 'schema' || id === 'lessons') ||
            required.some(id => !citations.includes(id))) gaps.push('unverified-citation');
        return response;
    };
    try {
        const old = observe(original), proposed = observe(structured);
        if (gaps.length) return incomplete;
        return { ...summary, compared: true, old, proposed, changed: old.verdict !== proposed.verdict,
            falseBlock: expected !== 'blocked' && proposed.verdict === 'blocked',
            missedBlock: expected === 'blocked' && proposed.verdict !== 'blocked',
            falseClearance: expected !== 'passed' && proposed.verdict === 'passed' };
    } catch {
        gaps.push('fixture-unavailable');
        return incomplete;
    }
}
