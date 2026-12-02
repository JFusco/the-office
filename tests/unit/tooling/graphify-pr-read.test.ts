import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const { readRefreshPR } = require('../../../scripts/graphify/read-refresh-pr.cjs');
const { branch, title, body } = require('../../../scripts/graphify/refresh-pr.cjs');

const head = 'a'.repeat(40);
const previousHead = 'b'.repeat(40);
const canonical = {
    state: 'OPEN', headRefOid: head, headRefName: branch, baseRefName: 'main',
    isCrossRepository: false, title, body: `\n${body}\n`,
};
const old = { ...canonical, headRefOid: previousHead };

function reader() {
    return { head, previousHead, read: vi.fn(() => old), wait: vi.fn(async () => {}) };
}

describe('Graphify PR identity read-back', () => {
    it('returns the exact candidate on the last allowed read', async () => {
        const fixture = reader();
        fixture.read.mockReturnValueOnce(old).mockReturnValueOnce(old).mockReturnValueOnce(old)
            .mockReturnValueOnce(canonical);
        await expect(readRefreshPR(fixture)).resolves.toBe(canonical);
        expect(fixture.read).toHaveBeenCalledTimes(4);
        expect(fixture.wait.mock.calls).toEqual([[5_000], [5_000], [5_000]]);
    });

    it('reports both heads and the exhausted budget after four previous-tip reads', async () => {
        const fixture = reader();
        await expect(readRefreshPR(fixture)).rejects.toThrow(
            `headRefOid still shows previous tip ${previousHead} after 4 reads. Expected candidate ${head}.`,
        );
        expect(fixture.read).toHaveBeenCalledTimes(4);
        expect(fixture.wait.mock.calls).toEqual([[5_000], [5_000], [5_000]]);
    });

    it.each([
        ['headRefName', { headRefName: 'other' }],
        ['baseRefName', { baseRefName: 'other' }],
        ['isCrossRepository', { isCrossRepository: true }],
        ['title', { title: 'private marker' }],
        ['body', { body: 'private marker' }],
        ['headRefOid', { headRefOid: 'c'.repeat(40) }],
        ['state', { state: 'MERGED' }],
    ] as const)('reports %s without waiting or disclosing raw metadata', async (field, overrides) => {
        const fixture = reader();
        fixture.read.mockReturnValue({ ...old, ...overrides });
        const result = readRefreshPR(fixture);
        await expect(result).rejects.toThrow(field);
        await expect(result).rejects.not.toThrow('private marker');
        expect(fixture.read).toHaveBeenCalledOnce();
        expect(fixture.wait).not.toHaveBeenCalled();
    });

    it('reports an unrelated head and an edited title from the same read', async () => {
        const fixture = reader();
        const editedTitle = 'private marker';
        fixture.read.mockReturnValue({ ...canonical, headRefOid: 'c'.repeat(40), title: editedTitle });
        const result = readRefreshPR(fixture);
        await expect(result).rejects.toThrow('headRefOid');
        await expect(result).rejects.toThrow('title');
        await expect(result).rejects.not.toThrow(editedTitle);
        expect(fixture.read).toHaveBeenCalledOnce();
        expect(fixture.wait).not.toHaveBeenCalled();
    });

    it('returns the exact head and leaves its state to the publisher', async () => {
        const fixture = reader();
        const merged = { ...canonical, state: 'MERGED' };
        fixture.read.mockReturnValue(merged);
        await expect(readRefreshPR(fixture)).resolves.toBe(merged);
        expect(fixture.wait).not.toHaveBeenCalled();
    });

    it('propagates a provider failure without spending the rest of the read budget', async () => {
        const fixture = reader();
        const failure = new Error('provider read failed');
        fixture.read.mockReturnValueOnce(old).mockImplementationOnce(() => { throw failure; });
        await expect(readRefreshPR(fixture)).rejects.toBe(failure);
        expect(fixture.read).toHaveBeenCalledTimes(2);
        expect(fixture.wait.mock.calls).toEqual([[5_000]]);
    });
});
