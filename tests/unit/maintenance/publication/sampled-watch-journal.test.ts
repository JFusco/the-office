import { afterEach, expect, test, vi } from 'vitest';
import { chmodSync, copyFileSync, existsSync, linkSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, truncateSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readSampledJournal, resumeSampledJournal, SAMPLED_WATCH_FILE, startSampledJournal, type SampledJournalResult, type SampledJournalWriter } from '../../../../server/maintenance/publication/sampled-watch-journal';

const io = vi.hoisted(() => ({ failSync: false, shortWrite: false }));
vi.mock('node:fs', async load => {
    const fs = await load<typeof import('node:fs')>();
    return {
        ...fs,
        fsyncSync(fd: number) {
            if (io.failSync) { io.failSync = false; throw new Error('injected sync failure'); }
            fs.fsyncSync(fd);
        },
        writeSync(fd: number, bytes: Buffer) {
            if (!io.shortWrite) return fs.writeSync(fd, bytes);
            io.shortWrite = false;
            return fs.writeSync(fd, bytes, 0, 1);
        },
    };
});

const binding = { attemptId: 'attempt-1', cloneId: 'clone-1', policyDigest: 'a'.repeat(64) };
const generations = ['0000000000000001', '0000000000000002'];
const empty: SampledJournalResult = { complete: true, linked: [], ended: [], unknown: false };
const roots: string[] = [];
afterEach(() => {
    io.failSync = io.shortWrite = false;
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function fixture() {
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'sampled-watch-')));
    roots.push(root);
    writeFileSync(join(root, 'office-editor-clone'), binding.cloneId, { mode: 0o600 });
    const path = join(root, SAMPLED_WATCH_FILE);
    return { root, path, start: () => startSampledJournal(root, binding), read: () => readSampledJournal(root, binding) };
}

function bracket(writer: SampledJournalWriter, phase: 'baseline' | 'preparing' | 'running' | 'returned', result = empty) {
    writer.begin(phase);
    writer.finish(result);
}

function spawn(writer: SampledJournalWriter) { writer.native('spawned', 'worker-31', true); }
function returned(writer: SampledJournalWriter) {
    writer.native('exited', 'worker-31', true);
    writer.native('drained', 'worker-31', true);
    writer.native('returned', 'worker-31', true);
}

function sealed() {
    const f = fixture(), writer = f.start();
    bracket(writer, 'baseline');
    spawn(writer);
    bracket(writer, 'running');
    returned(writer);
    bracket(writer, 'returned');
    writer.close();
    return { ...f, digest: f.read().journalSha256 };
}

test('samples persist their complete identity, ordered evidence and debts for distinct generations of the same PID', () => {
    const f = fixture(), writer = f.start();
    expect(f.start).toThrow();
    expect(f.read).toThrow();
    bracket(writer, 'baseline', { ...empty, linked: [generations[0]] });
    spawn(writer);
    bracket(writer, 'running', { ...empty, linked: [generations[1]], ended: [generations[0]] });
    returned(writer);
    bracket(writer, 'returned', { ...empty, ended: [generations[1]] });
    writer.close();
    const first = f.read();
    expect(first).toMatchObject({ samples: 3, failedSamples: 0, baselineComplete: true, returnedSamples: 1,
        nativeWorkerId: 'worker-31', nativeComplete: true, completedRunningSamples: 1, coverageWithinBounds: true,
        cleanReturned: true, unknown: false, possibleHolders: 2, remaining: [] });
    const guard = resumeSampledJournal(f.root, binding, first.journalSha256);
    expect(f.read).toThrow();
    bracket(guard, 'returned');
    guard.close();
    expect(f.read()).toMatchObject({ samples: 4, cleanReturned: true, remaining: [], possibleHolders: 2 });
    expect(f.read().journalSha256).not.toBe(first.journalSha256);
    expect(() => resumeSampledJournal(f.root, binding, first.journalSha256)).toThrow();
});

test('a failed baseline, later partial scan and post-return unknown persist through a new guard bracket', () => {
    const f = fixture(), writer = f.start();
    bracket(writer, 'baseline', { ...empty, complete: false });
    bracket(writer, 'preparing', { ...empty, complete: false, linked: [generations[0]] });
    writer.native('refused', '', false);
    bracket(writer, 'returned', { ...empty, unknown: true, ended: [generations[0]] });
    writer.close();
    const { journalSha256 } = f.read(), resumed = resumeSampledJournal(f.root, binding, journalSha256);
    bracket(resumed, 'returned');
    resumed.close();
    expect(f.read()).toMatchObject({ samples: 4, baselineComplete: false, failedSamples: 2, returnedSamples: 2,
        unknown: true, remaining: [], possibleHolders: 1, cleanReturned: false });
});

test.each(['attemptId', 'cloneId', 'policyDigest'] as const)('a receipt and resume reject a different %s', field => {
    const f = sealed(), other = { ...binding, [field]: field === 'policyDigest' ? 'b'.repeat(64) : 'other' };
    expect(() => readSampledJournal(f.root, other, f.digest)).toThrow();
    expect(() => resumeSampledJournal(f.root, other, f.digest)).toThrow();
    expect(f.read().journalSha256).toBe(f.digest);
});

test('the old receipt stays consumed when a guard crashes during a bracket, even if only the old file prefix survives', () => {
    const f = sealed(), size = readFileSync(f.path).length;
    expect(() => resumeSampledJournal(f.root, binding, 'b'.repeat(64))).toThrow();
    const guard = resumeSampledJournal(f.root, binding, f.digest);
    guard.begin('returned');
    expect(() => resumeSampledJournal(f.root, binding, f.digest)).toThrow();
    expect(f.read).toThrow();
    expect(() => guard.close()).toThrow();
    truncateSync(f.path, size);
    expect(() => readSampledJournal(f.root, binding, f.digest)).toThrow();
    expect(() => resumeSampledJournal(f.root, binding, f.digest)).toThrow();
});

test('a resumed guard cannot republish the previous receipt without a fresh returned bracket', () => {
    const f = sealed(), guard = resumeSampledJournal(f.root, binding, f.digest);
    expect(() => guard.close()).toThrow();
    expect(f.read).toThrow();
});

test.each(['empty start', 'repeated baseline', 'unseen end', 'ended twice', 'weak key', 'too many holders', 'incomplete ending', 'phase reversal'] as const)(
    'an invalid bracket permanently prevents settlement (%s)', failure => {
        const f = fixture(), writer = f.start();
        if (failure !== 'empty start') bracket(writer, 'baseline', { ...empty, linked: [generations[0]] });
        if (failure !== 'empty start') spawn(writer);
        if (failure === 'ended twice') bracket(writer, 'running', { ...empty, ended: [generations[0]] });
        if (failure === 'phase reversal') { returned(writer); bracket(writer, 'returned'); }
        expect(() => {
            if (failure === 'empty start') writer.begin('running');
            else if (failure === 'repeated baseline') writer.begin('baseline');
            else if (failure === 'phase reversal') writer.begin('running');
            else if (failure === 'weak key') bracket(writer, 'running', { ...empty, linked: ['42@Sun Nov 29 23:00:00 2026'] });
            else if (failure === 'too many holders') bracket(writer, 'running', { ...empty, linked: Array.from({ length: 257 }, (_, i) => (i + 1).toString(16).padStart(16, '0')) });
            else bracket(writer, 'running', { ...empty, complete: failure !== 'incomplete ending', ended: [failure === 'unseen end' ? generations[1] : generations[0]] });
        }).toThrow();
        expect(() => writer.begin('returned')).toThrow();
        expect(f.read).toThrow();
        expect(f.start).toThrow();
    });

test.each(['symlink', 'hard link', 'same bytes, new inode', 'permissive mode', 'changed marker', 'oversize', 'torn row', 'changed row', 'replayed finish'] as const)(
    'a checkpoint with %s supplies no receipt', damage => {
        const f = sealed(), original = readFileSync(f.path, 'utf8'), old = f.path + '.original';
        if (damage === 'symlink' || damage === 'same bytes, new inode') {
            renameSync(f.path, old);
            if (damage === 'symlink') symlinkSync(old, f.path);
            else copyFileSync(old, f.path);
        } else if (damage === 'hard link') linkSync(f.path, old);
        else if (damage === 'permissive mode') chmodSync(f.path, 0o644);
        else if (damage === 'changed marker') writeFileSync(join(f.root, 'office-editor-clone'), 'replacement');
        else if (damage === 'oversize') truncateSync(f.path, 1024 * 1024 + 1);
        else if (damage === 'torn row') truncateSync(f.path, Buffer.byteLength(original) - 1);
        else if (damage === 'changed row') writeFileSync(f.path, original.replace('true,[],[],false', 'false,[],[],false'));
        else writeFileSync(f.path, original + original.split('\n')[2] + '\n');
        expect(f.read).toThrow();
        expect(() => resumeSampledJournal(f.root, binding, f.digest)).toThrow();
    });

test.each(['short append', 'failed begin sync', 'failed seal sync', 'replaced during watch'] as const)(
    'the writer stays failed after %s and recovery receives no complete receipt', fault => {
        const f = fixture(), writer = f.start();
        bracket(writer, 'baseline');
        if (fault === 'failed seal sync') { spawn(writer); returned(writer); bracket(writer, 'returned'); }
        if (fault === 'short append') io.shortWrite = true;
        if (fault === 'failed begin sync' || fault === 'failed seal sync') io.failSync = true;
        if (fault === 'replaced during watch') {
            renameSync(f.path, f.path + '.old');
            copyFileSync(f.path + '.old', f.path);
        }
        expect(() => fault === 'failed seal sync' ? writer.close() : writer.begin('preparing')).toThrow();
        expect(() => writer.begin('returned')).toThrow();
        expect(f.read).toThrow();
    });

test('an unsafe clone marker or root refuses the first creation', () => {
    const f = fixture(), marker = join(f.root, 'office-editor-clone');
    chmodSync(f.root, 0o755);
    expect(f.start).toThrow();
    chmodSync(f.root, 0o700);
    renameSync(marker, marker + '.old');
    symlinkSync(marker + '.old', marker);
    expect(f.start).toThrow();
    unlinkSync(marker);
    linkSync(marker + '.old', marker);
    expect(f.start).toThrow();
    expect(existsSync(f.path)).toBe(false);
});
