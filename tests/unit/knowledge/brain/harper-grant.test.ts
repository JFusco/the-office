import { chmodSync, linkSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { harperGrant } from '../../../../server/knowledge/brain/harper-grant';
import { knowledgeStore } from '../knowledge-fixture';

afterEach(() => { vi.unstubAllEnvs(); });

test('an owner-only project grant and independent service opt-in are both needed', () => {
    vi.stubEnv('OFFICE_HARPER_AUTHORITY_ROOT', undefined);
    const { store, close } = knowledgeStore();
    try {
        const file = join(store.dataRoot, 'harper-inbox.json');
        const { id: project, repository, repo: checkout } = store.project;
        const grantId = randomUUID();
        const data = { version: 1, producer: 'harper', project, repository, checkout, destination: 'brain-private-inbox', destinationSha256: 'c'.repeat(64), mode: 'shadow', grantId };
        const write = (content: string) => writeFileSync(file, content, { mode: 0o600 });
        write(JSON.stringify(data));
        vi.stubEnv('OFFICE_HARPER_INBOX', undefined);
        expect(harperGrant(store)).toBeUndefined();
        vi.stubEnv('OFFICE_HARPER_INBOX', '1');
        const first = harperGrant(store);
        expect(first).toEqual({ binding: expect.stringMatching(/^[a-f0-9]{64}$/), destinationSha256: 'c'.repeat(64), mode: 'shadow', grantId });
        expect(harperGrant(store)).toEqual(first);
        for (const patch of [
            { checkout: 'elsewhere' }, { repository: 'another/target' }, { project: 'other' },
            { destination: 'public' }, { destinationSha256: 'unknown' }, { mode: 'review' }, { producer: 'project-memory' }, { grantId: 'invalid' },
            { token: 'never-in-grant' },
        ]) {
            write(JSON.stringify({ ...data, ...patch }));
            expect(harperGrant(store)).toBeUndefined();
        }
        for (const value of ['{', 'x'.repeat(4097), '{"mode":"live",' + JSON.stringify(data).slice(1)]) {
            write(value);
            expect(harperGrant(store)).toBeUndefined();
        }
        write(JSON.stringify({ ...data, mode: 'live' }));
        expect(harperGrant(store)?.mode).toBe('live');
        chmodSync(file, 0o644);
        expect(harperGrant(store)).toBeUndefined();
        chmodSync(file, 0o600);
        const other = file + '.copy';
        linkSync(file, other);
        expect(harperGrant(store)).toBeUndefined();
        unlinkSync(file);
        symlinkSync(other, file);
        expect(harperGrant(store)).toBeUndefined();
        unlinkSync(file);
        expect(harperGrant(store)).toBeUndefined();
        write(JSON.stringify(data));
        expect(harperGrant(store)?.binding).not.toBe(first!.binding);
        chmodSync(store.dataRoot, 0o755);
        expect(harperGrant(store)).toBeUndefined();
    } finally { close(); }
});
