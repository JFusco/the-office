import { afterEach, expect, test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { cleanupFakes } from '../../support/fake-github';
import { digest, sha } from '../../../../../server/store/readback-evidence';
import { nativeFixture } from './native-fixture';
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
