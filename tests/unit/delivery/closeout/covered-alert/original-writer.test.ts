import { afterEach, expect, test } from 'vitest';
import { readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { cleanupFakes } from '../../support/fake-github';
import { digest, sha } from '../../../../../server/store/readback-evidence';
import { nativeFixture } from './native-fixture';
import { providerFixture } from './provider-fixture';
import rows from './historical-identities.json';
afterEach(cleanupFakes);

test('the ten saved original result identities stay distinct from generated native fixture bytes', () => {
    expect(digest(rows.map((r) => [r.issue, r.alert, r.job, r.pm, r.outbox, r.run, r.session, r.resultDigest]))).toBe(
        '4152a27d834d73975ae7033b02da67863e66129e6de3d4815be4af691e3267af'
    );
    for (const row of rows) {
        const f = nativeFixture(row.issue, row);
        expect(f.source()).toMatchObject({
            worker: row.run,
            session: row.session,
            resultDigest: sha(f.raw),
            pr: 110,
            accepted: false
        });
        expect(row.pm).toBe('delivery:' + row.job);
        expect(row.outbox).toBe('ticket-job:' + row.job);
    }
});
test('binds an accepted open PR to its saved head and rejects substituted native result bytes', () => {
    const f = nativeFixture(114, undefined, true);
    expect(f.source()).toMatchObject({ pr: 109, accepted: true, observedOpen: true });
    writeFileSync(
        f.native,
        f.records
            .slice(0, -1)
            .map((r) => JSON.stringify(r))
            .join('\n')
    );
    expect(f.source).toThrow();
});

test.each(['removed check', 'replaced check', 'modified check', 'different result', 'different writer'])(
    'a valid completion seal cannot hide a %s before assessment',
    async (change) => {
        const f = providerFixture(true);
        expect(f.source().accepted).toBe(true);
        if (change === 'removed check') unlinkSync(f.checkPath);
        if (change === 'replaced check') {
            const path = f.checkPath + '.new';
            writeFileSync(path, readFileSync(f.checkPath));
            renameSync(path, f.checkPath);
        }
        if (change === 'modified check') writeFileSync(f.checkPath, '{}');
        if (change === 'different result') f.seal(envelope => { envelope.result.summary = 'Another result'; });
        if (change === 'different writer') f.seal(envelope => { envelope.writerRouteSha256 = 'f'.repeat(64); });
        expect(f.assess).toThrow(/sealed worker/);
        await expect(f.poll()).rejects.toThrow(/sealed worker/);
        expect(f.job.status).toBe('blocked');
        expect(f.writes).toEqual([]);
    }
);

test('reads the current sealed pr-read observation and refuses a changed retained file', () => {
    const f = nativeFixture(114, undefined, 'pr-read');
    expect(f.source()).toMatchObject({ pr: 109, accepted: true, observedOpen: true });
    writeFileSync(f.outputs + '/existing-pr.json', '{}');
    expect(f.source).toThrow(/sealed worker/);
});
