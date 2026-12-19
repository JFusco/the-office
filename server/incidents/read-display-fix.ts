import { z } from 'zod';
import { DISPLAY_PROBE, displaySpec } from './display-check';
import { regression } from './display-release';
import { readFix } from './fix-identity';
import { OFFICE_REPOSITORY, readGitHub } from './office-repository';
import { sha } from '../store/readback-evidence';
import type { command } from '../workers/process';

const oid = z.string().regex(/^[0-9a-f]{40}$/);
const mergeCommit = z.object({
    sha: oid,
    parents: z.array(z.object({ sha: oid })).length(2),
    files: z.array(z.object({ filename: z.string(), status: z.string(), sha: oid })).length(2),
});
const blob = z.object({ path: z.string(), sha: oid, type: z.literal('file'), encoding: z.literal('base64'), content: z.string() });
const repository = 'repos/' + OFFICE_REPOSITORY;

async function displayFile(path: string, commit: string, execute: typeof command, expectedBlob?: string) {
    const reply = blob.safeParse(await readGitHub(execute, ['api', `${repository}/contents/${path}?ref=${commit}`]));
    if (!reply.success || reply.data.path !== path || expectedBlob !== undefined && reply.data.sha !== expectedBlob)
        throw Error('The approved display file contents could not be confirmed.');
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Buffer.from(reply.data.content, 'base64'));
    return text;
}

/** The incident endpoint checks what landed against the original byte pins. */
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
    const [original, changed, testSource] = await Promise.all([
        displayFile(spec.file, source, execute),
        displayFile(spec.file, fix.commit, execute, selector.sha),
        displayFile(spec.test, fix.commit, execute, test.sha),
    ]);
    if (sha(original) !== spec.before || sha(changed) !== spec.after || testSource !== regression(spec).text)
        throw Error('The display merge does not contain the approved selector change and regression test.');
    return fix;
}
