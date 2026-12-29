import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import type { StageResult } from '../../../../../src/shared';
import { proposal, proposalEvidence, saveProposal, writeProposal } from '../../../../../server/delivery/readiness/major-upgrades/supplemental-files';
import { sha } from '../../../../../server/store/readback-evidence';

const head = 'a'.repeat(40);
const testFile = { name: 'probe.test.cjs', text: 'require("node:test")' };
const data = { name: 'input.json', text: '{"x":"é"}' };
function result(files = [testFile, data]): StageResult {
    const evidence = ['positive', 'negative', 'supplemental'].map(id => ({
        id, kind: 'checks' as const, commit: head, environment: 'node', observedAt: '', url: '',
        path: id === 'supplemental' ? '' : 'office-qa/' + testFile.name,
        summary: id === 'supplemental' ? JSON.stringify({ before: 'valid', after: 'valid', rejection: 'invalid', files }) : id,
    }));
    return { commit: head, summary: 'proposed tests', evidence, outcome: 'passed', findings: [], receipts: [], blocker: '',
        previewUrl: '', worktree: '', branch: '', prId: 1, qaRunDir: '', paidRuns: 0 };
}

let root: string;
beforeEach(() => { root = mkdtempSync(resolve(tmpdir(), 'qa-proposal-')); });
afterEach(() => rmSync(root, { recursive: true, force: true }));

test('keeps exact fixture bytes and expectations independently of the isolated trees', () => {
    const files = proposal(result(), head)!;
    expect(files.inputs[1]).toEqual({ file: 'office-qa/input.json', sha256: sha(data.text) });
    saveProposal(root, files);
    for (const side of ['before', 'after']) {
        const cwd = resolve(root, side);
        mkdirSync(cwd);
        writeProposal(cwd, files);
        expect(readFileSync(resolve(cwd, 'office-qa/input.json'), 'utf8')).toBe(data.text);
        expect(() => writeProposal(cwd, files)).toThrow();
        rmSync(cwd, { recursive: true });
    }
    expect(() => saveProposal(root, files)).toThrow();
    expect(proposalEvidence(root, files).sha256).toBe(sha(JSON.stringify(files)));
    writeFileSync(resolve(root, 'supplemental.json'), '{}');
    expect(() => proposalEvidence(root, files)).toThrow(/changed/);
});

test.each(['../leak.json', '/tmp/data.txt', 'dir/a.json', 'dir\\b.txt', 'PACKAGE.json', 'another.test.mjs',
    'another.js', '.npmrc', 'Input.json', 'a.json\n'])('rejects unsafe names or collisions including %j', name => {
    expect(() => proposal(result([testFile, data, { name, text: '{}' }]), head)).toThrow();
});

test('rejects an unrelated selection, a stale head, commands and oversized bodies', () => {
    const value = result();
    value.evidence[1].path = 'other.test.cjs';
    expect(() => proposal(value, head)).toThrow();
    expect(() => proposal(result(), 'b'.repeat(40))).toThrow();
    const extra = result(), item = extra.evidence[2];
    item.summary = JSON.stringify({ ...JSON.parse(item.summary), command: 'run something' });
    expect(() => proposal(extra, head)).toThrow();
    expect(() => proposal(result([{ ...testFile, text: 'é'.repeat(20000) }]), head)).toThrow();
});

test('never follows a redirected checkout or overwrites an existing directory or symlink', () => {
    const outside = resolve(root, 'outside'), cwd = resolve(root, 'cwd'), redirected = resolve(root, 'other');
    mkdirSync(outside);
    mkdirSync(cwd);
    symlinkSync(outside, redirected);
    symlinkSync(outside, resolve(cwd, 'office-qa'));
    const files = proposal(result(), head)!;
    expect(() => writeProposal(redirected, files)).toThrow();
    expect(() => writeProposal(cwd, files)).toThrow();
    expect(existsSync(resolve(outside, testFile.name))).toBe(false);
    expect(existsSync(resolve(outside, 'office-qa'))).toBe(false);
});
