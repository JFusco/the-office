import { proposalBody } from './literal-proposal';
import { lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { alternateNode } from './proposal-runtime';
import { z } from 'zod';
import type { StageResult } from '../../../../src/shared';
import { ownedPath, readArtifact, sha } from '../../../store/readback-evidence';
import { pairedSelection } from './paired-selection';

const file = z.object({ name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}(?:\.test\.(?:cjs|mjs)|\.(?:json|txt))$/),
    text: z.string().min(1).max(24000).refine(s => !!s.trim()) }).strict();
const schema = z.object({ node: z.literal(alternateNode).optional(), files: z.array(file).min(1).max(5), before: z.string().trim().min(1).max(1200),
    after: z.string().trim().min(1).max(1200), rejection: z.string().trim().min(1).max(1200) }).strict();

/** A single test and data-only fixtures in a new directory. No package files or commands. */
export function proposal(result: StageResult, head: string) {
    const rows = result.evidence.filter(e => e.id === 'supplemental');
    if (!rows.length) return;
    const item = rows[0];
    if (result.outcome !== 'passed' || !result.summary.trim() || result.blocker || result.findings.length || result.receipts.length ||
        result.paidRuns || result.prerequisites?.length || result.resolution || rows.length !== 1 || item.kind !== 'checks' || item.commit !== head || item.path || item.url ||
        Buffer.byteLength(item.summary) > 32768) throw Error('Invalid supplemental test evidence');
    let body: z.infer<typeof schema>;
    try { body = schema.parse(proposalBody(item.summary)); }
    catch { throw Error('Expected one bounded supplemental test proposal'); }
    const tests = body.files.filter(f => f.name.includes('.test.'));
    if (tests.length !== 1 || new Set(body.files.map(f => f.name.toLowerCase())).size !== body.files.length ||
        body.files.some(f => f.name.toLowerCase() === 'package.json' || f.text.includes('\0') || /[\uD800-\uDFFF]/u.test(f.text))) throw Error('Invalid supplemental files');
    const check = { ...result, evidence: result.evidence.filter(e => e !== item) };
    const selection = pairedSelection(check, head);
    if (selection.files.length !== 1 || selection.files[0] !== 'office-qa/' + tests[0].name || selection.runner !== 'node')
        throw Error('Both supplemental cases must use the proposed Node test');
    const inputs = body.files.map(f => ({ file: 'office-qa/' + f.name, sha256: sha(f.text) }));
    return { body, selection, inputs };
}
export type Proposal = NonNullable<ReturnType<typeof proposal>>;

export class ProposalValidationError extends Error {}

export function proposalIneligibility(result: StageResult, head: string) {
    if (result.outcome !== 'passed' || result.blocker || result.findings.length)
        return 'QA did not return an unqualified passing verdict.';
    if (result.commit !== head || result.evidence.some(item => item.commit !== head))
        return 'QA returned a result or evidence for the wrong commit.';
    if (result.receipts.length) return 'QA returned unexpected receipts.';
    if (result.resolution || result.prerequisites?.length || result.paidRuns)
        return 'QA returned an unexpected resolution, prerequisite or paid run.';
}

export function requiredProposal(result: StageResult, head: string) {
    if (proposalIneligibility(result, head))
        throw Error('The supplemental worker result is not eligible for a proposal');
    try {
        const files = proposal(result, head);
        if (!files) throw Error('A complete read-only QA proposal is required');
        return files;
    } catch (error) {
        if (!(error instanceof Error)) throw error;
        throw new ProposalValidationError(error.message.slice(0, 1200));
    }
}

/** Only after installation. mkdir rejects an existing file, directory or symlink before any descendant write. */
export function writeProposal(cwd: string, files: Proposal) {
    if (!lstatSync(cwd).isDirectory()) throw Error('Expected an isolated checkout');
    const dir = resolve(cwd, 'office-qa');
    mkdirSync(dir, { mode: 0o700 });
    ownedPath({ dataRoot: cwd }, dir);
    for (const { name, text } of files.body.files)
        writeFileSync(resolve(dir, name), text, { flag: 'wx', mode: 0o600 });
}

/** Keep the submitted bytes and expectations available after scratch disposal. */
export function saveProposal(root: string, files: Proposal) {
    writeFileSync(resolve(root, 'supplemental.json'), JSON.stringify(files), { flag: 'wx', mode: 0o600 });
}

export function proposalEvidence(root: string, files: Proposal) {
    const { file, bytes } = readArtifact({ dataRoot: root }, resolve(root, 'supplemental.json'));
    if (!isDeepStrictEqual(JSON.parse(bytes.toString()), files)) throw Error('Supplemental test evidence changed');
    return file;
}
