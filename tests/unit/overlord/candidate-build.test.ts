import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { buildCandidate, type CandidateInput } from '../../../server/overlord/candidate-build';
import { candidateWorkspace } from '../../../server/overlord/candidate-workspace';
import { regression, verifyCandidate } from '../../../server/overlord/candidate-check';
import { digest } from '../../../server/overlord/repair-case';
import { reviewedRepair } from '../../../server/overlord/reviewed-repair';
import { proof } from './repair-fixture';

vi.mock('../../../server/overlord/candidate-workspace', () => ({ candidateWorkspace: vi.fn() }));
vi.mock('../../../server/overlord/candidate-check', () => ({ regression: vi.fn(), verifyCandidate: vi.fn() }));
let root: string;
afterEach(() => { vi.resetAllMocks(); rmSync(root, { recursive: true, force: true }); });

function fixture(fault = '') {
    root = mkdtempSync(join(tmpdir(), 'office-candidate-'));
    const { candidate, base, branch, claim, head, tree } = proof(), file = candidate.test;
    const dir = join(root, 'new'), sourceFile = 'src/health/status.ts';
    const body = "import { test, expect } from 'vitest'; import { label } from '../../../src/health/status'; " +
        "test('actual regression', () => expect(label('a')).toBe('b'));";
    const steps: string[] = [], staged: string[] = [];
    let committed = false, current = true;
    const status = () => staged.sort().map(path => (path === file ? 'A  ' : 'M  ') + path + '\0').join('');
    const raw = () => staged.sort().map(path => {
        const bytes = readFileSync(join(dir, path));
        const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
        const prefix = path === file ? '000000 100644 ' + '0'.repeat(40) : '100644 100644 ' + 'f'.repeat(40);
        return ':' + prefix + ' ' + blob + (path === file ? ' A' : ' M') + '\0' + path + '\0';
    }).join('');
    const git = async (args: string[]) => {
        switch (args[0]) {
            case 'add': staged.push(...args.slice(2)); return '';
            case 'diff': return raw();
            case 'status': return committed ? '' : status();
            case 'write-tree': return tree;
            case 'commit': committed = true; steps.push('commit'); return '';
            case 'rev-parse': return args[1] === 'HEAD^' ? base : tree;
            default: throw Error('Unexpected Git command');
        }
    };
    vi.mocked(candidateWorkspace).mockImplementation(async () => {
        steps.push('clone');
        mkdirSync(join(dir, '.git'), { recursive: true });
        mkdirSync(join(dir, 'src/health'), { recursive: true });
        writeFileSync(join(dir, sourceFile), 'original');
        return { git, verify: async expected => { expect(expected).toBe(committed ? head : base); }, pnpm: '/offline',
            identity: { env: {} as any, message: 'fix(ui): correct display', head: () => head } };
    });
    vi.mocked(regression).mockImplementation(async (_execute, cwd, name, title) => {
        expect(name).toBe(file);
        expect(cwd).toBe(dir);
        expect(readFileSync(join(dir, name), 'utf8')).toBe(body);
        expect(readFileSync(join(dir, sourceFile), 'utf8')).toBe(title ? 'corrected' : 'original');
        steps.push(title ? 'green' : 'red');
        if (fault === 'no-red' && !title || fault === 'no-green' && title) throw Error('wrong outcome');
        return fault === 'other-test' ? 'other test' : 'actual regression';
    });
    vi.mocked(verifyCandidate).mockImplementation(async () => {
        steps.push('full');
        if (fault === 'full') throw Error('gate unavailable');
        if (fault === 'stale') current = false;
    });
    const input: CandidateInput = {
        repo: root, dir, claim, source: base, branch, author: { login: 'repair[bot]', id: 42 }, writer: candidate.writer, test: file,
        files: [{ path: file, text: body }, { path: sourceFile, text: 'corrected' }],
        current: async () => current,
        preReview: async bundle => {
            steps.push('preflight');
            bundle[0].text = 'mutated callback argument';
            return fault !== 'preflight';
        },
        review: async proposal => {
            steps.push('review');
            if (fault === 'mutated') writeFileSync(join(dir, file), 'tampered');
            if (fault === 'fingerprint') proposal.tree = '0'.repeat(40);
            return { fingerprint: digest(proposal), fresh: true, readOnly: true, impact: 'display-only', verdict: 'approved',
                reviewer: fault === 'self' ? proposal.writer : 'independent', receipt: digest('reviewed') };
        },
    };
    return { steps, input, build: () => buildCandidate(input, async () => { throw Error('No real commands'); }) };
}

test('orders independent reviews, checks and one local commit for the exact reviewed tree', async () => {
    const { input, steps, build } = fixture();
    const result = await build();
    expect(result.cwd).toBe(input.dir);
    expect(reviewedRepair(result.candidate, result.review, input.claim, input.source, input.branch)).toBeTruthy();
    expect(steps).toEqual(['preflight', 'clone', 'red', 'green', 'review', 'green', 'full', 'commit']);
});

test.each(['branch', 'preflight', 'no-red', 'no-green', 'other-test', 'self', 'fingerprint', 'mutated', 'full', 'stale'])('no commit on %s', async fault => {
    const { steps, input, build } = fixture(fault);
    if (fault === 'branch') input.branch = 'main';
    await expect(build()).rejects.toThrow();
    expect(steps).not.toContain('commit');
    if (fault === 'preflight' || fault === 'branch') expect(candidateWorkspace).not.toHaveBeenCalled();
    if (!['full', 'stale'].includes(fault)) expect(verifyCandidate).not.toHaveBeenCalled();
    else expect(steps.at(-1)).toBe('full');
});

test('a checkout failure after approval is distinct from a failed test or review', async () => {
    const { build, steps } = fixture();
    vi.mocked(candidateWorkspace).mockRejectedValueOnce(Error('private local path'));
    await expect(build()).rejects.toMatchObject({ code: 'workspace' });
    expect(steps).toEqual(['preflight']);
});
