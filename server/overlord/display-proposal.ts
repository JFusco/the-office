import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { DISPLAY_PROBE, displaySpec } from '../incidents/display-check';
import type { DisplaySpec } from '../incidents/display-spec';
import { readFix } from '../incidents/fix-identity';
import { OFFICE_REPOSITORY, readGitHub } from '../incidents/office-repository';
import { sha } from '../store/readback-evidence';
import type { command } from '../workers/process';
import type { ProposedFile } from './candidate-files';

export const DISPLAY_TEST = displaySpec(DISPLAY_PROBE)!.test;

function regression(spec: DisplaySpec): ProposedFile {
    const args = spec.args.map(value => value === undefined ? 'undefined' : JSON.stringify(value)).join(', ');
    const matcher = spec.probe === DISPLAY_PROBE ? 'toBe' : 'toStrictEqual';
    return { path: spec.test, text: [
        "import { test, expect } from 'vitest';",
        `import { ${spec.selector} } from '../../../${spec.file.slice(0, -3)}';`,
        '',
        `test('${spec.title}', () => {`,
        `    expect(${spec.selector}(${args})).${matcher}(${JSON.stringify(spec.expected)});`,
        '});',
        '',
    ].join('\n') };
}

/** Give the writer the exact JSON file object so it can copy the literal and its escaping directly. */
export function displayProposalPrompt(probe: string = DISPLAY_PROBE): string {
    const spec = displaySpec(probe);
    if (!spec) throw Error('Unknown display check');
    return [
        'Return exactly two complete file objects in files. Copy the regression object below verbatim as one file.',
        'For the other file, copy the supplied ' + spec.file + ' and apply only this change:',
        spec.instruction,
        'Preserve all other bytes including indentation, punctuation and the final LF. Use UTF-8 with LF line endings.',
        JSON.stringify({ observed: spec.observed, expected: spec.expected, regression: regression(spec) }),
        '',
    ].join('\n');
}

function pinned(file: ProposedFile | undefined, path: string, hash: string) {
    return file?.path === path && typeof file.text === 'string' &&
        isDeepStrictEqual(file, { path, text: file.text }) && sha(file.text) === hash;
}

/** Neither a passing substitute assertion nor a similar selector is the approved display change. */
export function approvedDisplayProposal(original: ProposedFile[], bundle: ProposedFile[], probe: string = DISPLAY_PROBE): boolean {
    const spec = displaySpec(probe);
    return !!spec && Array.isArray(original) && original.length === 1 && pinned(original[0], spec.file, spec.before) &&
        Array.isArray(bundle) && bundle.length === 2 && pinned(bundle.find(f => f?.path === spec.file), spec.file, spec.after) &&
        isDeepStrictEqual(bundle.find(f => f?.path === spec.test), regression(spec));
}

const oid = z.string().regex(/^[0-9a-f]{40}$/);
const mergeCommit = z.object({
    sha: oid,
    parents: z.array(z.object({ sha: oid })).length(2),
    files: z.array(z.object({ filename: z.string(), status: z.string(), sha: oid })).length(2),
});
const blob = z.object({ path: z.string(), sha: oid, type: z.literal('file'), encoding: z.literal('base64'), content: z.string() });
const repository = 'repos/' + OFFICE_REPOSITORY;

async function displayFile(path: string, commit: string, execute: typeof command, expectedBlob?: string): Promise<ProposedFile> {
    const reply = blob.safeParse(await readGitHub(execute, ['api', `${repository}/contents/${path}?ref=${commit}`]));
    if (!reply.success || reply.data.path !== path || expectedBlob !== undefined && reply.data.sha !== expectedBlob)
        throw Error('The approved display file contents could not be confirmed.');
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Buffer.from(reply.data.content, 'base64'));
    return { path, text };
}

/** The local incident endpoint independently checks what landed, using the same byte pins as the writer. */
export async function readDisplayFix(reference: string, source: string, execute: typeof command, probe: string = DISPLAY_PROBE) {
    const spec = displaySpec(probe);
    if (!spec) throw Error('Unknown display check');
    const fix = await readFix(reference, execute);
    if (!fix.onMain || fix.commit === source) throw Error('The display fix must be a merge on main.');
    const reply = mergeCommit.safeParse(await readGitHub(execute, ['api', `${repository}/commits/${fix.commit}`]));
    if (!reply.success || reply.data.sha !== fix.commit) throw Error('The display merge and its two changed files could not be confirmed.');
    const { parents: [base, head], files } = reply.data;
    if (base.sha !== source || head.sha === source || fix.pullRequest && head.sha !== fix.pullRequest.head)
        throw Error('The display merge must have the observed source as its first parent.');
    const selector = files.find(file => file.filename === spec.file && file.status === 'modified');
    const test = files.find(file => file.filename === spec.test && file.status === 'added');
    if (!selector || !test) throw Error('The display merge must change only the approved selector and add its regression test.');
    const [original, changed, regression] = await Promise.all([
        displayFile(spec.file, source, execute),
        displayFile(spec.file, fix.commit, execute, selector.sha),
        displayFile(spec.test, fix.commit, execute, test.sha),
    ]);
    if (!approvedDisplayProposal([original], [changed, regression], spec.probe))
        throw Error('The display merge does not contain the approved selector change and regression test.');
    return fix;
}
