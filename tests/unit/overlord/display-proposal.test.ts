import { expect, test } from 'vitest';
import { displaySpecs, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_REVERSED } from '../../../server/incidents/display-check';
import { assertionTitle } from '../../../server/overlord/candidate-assertion';
import { proposedFiles, type ProposedFile } from '../../../server/overlord/candidate-files';
import { approvedDisplayProposal, displayProposalPrompt, DISPLAY_TEST } from '../../../server/overlord/display-proposal';

import { displaySources } from '../incidents/display-sources';

// Keep the two fixture versions independent of which selector the checkout currently runs.
const before = [
    "import type { ProjectReadiness } from '../contracts/health';",
    "import type { CountedCause } from '../contracts/work';",
    "",
    "const LABELS: Record<CountedCause, (n: number) => string> = {",
    "    'needs-decision': n => `${n} need${n === 1 ? 's' : ''} a decision`,",
    "    'awaiting-repair': n => `${n} awaiting a harness repair`,",
    "    interrupted: n => `${n} interrupted`,",
    "    unconfirmed: n => `${n} unconfirmed`,",
    "    dependency: n => `${n} waiting on prerequisites`,",
    "    paused: n => `${n} paused`,",
    "    failed: n => `${n} failed (history)`,",
    "    unclassified: n => `${n} with no recorded cause`,",
    "};",
    "",
    "/** \"29 stopped: 17 need a decision · 1 unconfirmed · 11 failed (history)\", or \"0 stopped\". */",
    "export function blockedSummary(item: Pick<ProjectReadiness, 'blocked' | 'blockedCauses'>): string {",
    "    if (!item.blocked) return '0 stopped';",
    "    const parts = item.blockedCauses ? (Object.keys(LABELS) as CountedCause[]).filter(cause => item.blockedCauses![cause]).map(cause => LABELS[cause](item.blockedCauses![cause])) : [];",
    "    return parts.length ? `${item.blocked} stopped: ${parts.join(' · ')}` : `${item.blocked} stopped`;",
    "}",
    "",
].join('\n');

function fixture() {
    const packet: { observed: string; expected: string; regression: ProposedFile } =
        JSON.parse(displayProposalPrompt().trimEnd().split('\n').at(-1)!);
    const source = { path: DISPLAY_FILE, text: before };
    const change = { path: DISPLAY_FILE, text: before.replace(/^(    failed: .*\n)(    unclassified: .*\n)/m, '$2$1') };
    return { source, change, ...packet };
}

test('the exact test survives a structured response and satisfies the candidate selector and assertion rules', async () => {
    const { source, change, regression, observed, expected } = fixture();
    expect(observed).toBe(DISPLAY_REVERSED);
    expect(expected).toBe(DISPLAY_EXPECTED);
    expect(regression.path).toBe('tests/unit/ui/blocked-summary-history-last.test.ts');
    expect(regression.text).toContain("import { blockedSummary } from '../../../src/health/blocked-summary';");
    expect(regression.text).toContain('expect(blockedSummary(' + JSON.stringify(DISPLAY_INPUT) + ')).toBe(' +
        JSON.stringify(DISPLAY_EXPECTED) + ');');
    expect(regression.text.endsWith('});\n')).toBe(true);
    expect(regression.text).not.toContain('\r');
    const response = JSON.parse(JSON.stringify({ files: [regression, change] }));
    expect(approvedDisplayProposal([source], response.files)).toBe(true);
    const files = proposedFiles(response.files, DISPLAY_TEST);
    expect(approvedDisplayProposal([source], files)).toBe(true);
    await expect(assertionTitle(regression, files)).resolves.toBe('shows historical failures after stops with no recorded cause');
});

test('the known source, sole change and one new assertion must all match without path aliases or extra files', () => {
    const { source, change, regression } = fixture();
    const files = [change, regression];
    for (const original of [[], [change], [source, source], [{ ...source, path: './' + source.path }]])
        expect(approvedDisplayProposal(original, files)).toBe(false);
    for (const bundle of [[], [source, regression], [change], [regression, regression], [change, change],
        [...files, { path: 'src/health/extra.ts', text: 'extra' }],
        [{ ...change, path: 'src/health/../health/blocked-summary.ts' }, regression],
        [change, { ...regression, path: DISPLAY_TEST.toUpperCase() }], [change, { ...regression, extra: true }]])
        expect(approvedDisplayProposal([source], bundle)).toBe(false);
});

test('CRLF, missing final newline, altered fixture, weaker assertions and executable substitutions are rejected', () => {
    const { source, change, regression } = fixture();
    for (const edit of [(s: string) => s.replaceAll('\n', '\r\n'), (s: string) => s.trimEnd(), (s: string) => s + 'call();\n']) {
        expect(approvedDisplayProposal([{ ...source, text: edit(source.text) }], [change, regression])).toBe(false);
        expect(approvedDisplayProposal([source], [{ ...change, text: edit(change.text) }, regression])).toBe(false);
        expect(approvedDisplayProposal([source], [change, { ...regression, text: edit(regression.text) }])).toBe(false);
    }
    for (const text of [regression.text.replace('"failed":1', '"failed":0'), regression.text.replace('toBe(', 'toContain('),
        regression.text.replace('test(', 'test.skip('), regression.text.replace(DISPLAY_EXPECTED, DISPLAY_REVERSED),
        regression.text.replace('blockedSummary({', 'blockedSummary(run(),{'), JSON.stringify(regression.text)])
        expect(approvedDisplayProposal([source], [change, { path: DISPLAY_TEST, text }])).toBe(false);
});

test.each(displaySpecs.slice(1))('the real $probe proposal must use both pinned files and one literal assertion', async spec => {
    const { before, after } = displaySources(spec);
    const original = [{ path: spec.file, text: before }];
    const { regression } = JSON.parse(displayProposalPrompt(spec.probe).trimEnd().split('\n').at(-1)!);
    const files = proposedFiles([regression, { path: spec.file, text: after }], spec.test);
    await expect(assertionTitle(regression, files)).resolves.toEqual(spec.title);
    for (const key of displaySpecs.map(s => s.probe).concat('unknown'))
        expect(approvedDisplayProposal(original, files, key)).toBe(key === spec.probe);
    expect(approvedDisplayProposal(original, files)).toBe(false);
    expect(approvedDisplayProposal(original, [regression, { path: spec.file, text: after + ' ' }], spec.probe)).toBe(false);
    expect(approvedDisplayProposal(original, [files[0], { path: spec.test, text: regression.text.replace('toStrictEqual', 'toEqual') }],
        spec.probe)).toBe(false);
    expect(() => displayProposalPrompt('unknown')).toThrow();
});
