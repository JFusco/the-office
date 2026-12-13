import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { brainFixture } from '../../browser/brain-fixture';
import * as retrieval from '../../../server/knowledge/retrieval';

let root: string;
beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'office-browser-fixture-'));
    vi.stubEnv('TMPDIR', root);
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    rmSync(root, { recursive: true, force: true });
});

test.each([false, true])('the synthetic knowledge server starts and cleans up with published=%s', async published => {
    const fixture = brainFixture(published);
    try {
        expect(readdirSync(root)).toHaveLength(1);
        const url = new URL('http://fixture.test/api/knowledge/search?q=schema');
        for (const project of ['cec', 'brain', 'cms-field-vocabulary']) {
            const response = await fixture.read(url, project);
            expect(response?.status).toBe(200);
            const results = await response!.json();
            expect(results.technicalStatus).toBe(published ? 'available' : 'unavailable');
            expect(results.technical).toHaveLength(published ? 1 : 0);
            expect(results.office.map((hit: { title: string }) => hit.title))
                .toEqual(project === 'cec' ? ['Confirm schema versions before mapping changes'] : []);
        }
    } finally { fixture.close(); }
    fixture.close();
    expect(readdirSync(root)).toEqual([]);
});

test('a failed initial lookup leaves no browser fixture directory', () => {
    vi.spyOn(retrieval, 'officeSearch').mockImplementationOnce(() => { throw new Error('fixture lookup failed'); });
    expect(() => brainFixture()).toThrow('fixture lookup failed');
    expect(readdirSync(root)).toEqual([]);
});
