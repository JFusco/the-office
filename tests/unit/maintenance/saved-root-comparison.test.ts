import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { sha } from '../../../server/store/readback-evidence';

test('reads the full pair of registered HTML root passages from a digest-bound private packet', () => {
    const dataRoot = mkdtempSync(join(tmpdir(), 'saved-root-pair-'));
    try {
        const before = 'a'.repeat(4_544_331), after = 'b'.repeat(4_552_276);
        const ids = ['semantics.hidden-inert'], root = join(dataRoot, 'runs', 'test-run');
        const record = {
            issue: 79, node: 'issue-node', marker: '<!-- official-source:' + sha('marker') + ' -->',
            source: 'https://html.spec.whatwg.org/', id: sha('id'), bodyHash: sha('body'), locators: { '': ids },
            scan: null, originalScan: null, originalRun: null, accepted: null, ineligible: null,
            baselineIneligible: null, retrievalFailure: false,
            comparison: { reviewed: null, observed: null, gaps: [], links: null,
                scopes: [{ fragment: '', ids, reviewed: before, observed: after, changed: true }] },
        };
        const packet = { version: 1, officeRun: 'test-run', latest: { run: 1, attempt: 1, revision: '1'.repeat(40) }, issues: [record] };
        mkdirSync(root, { recursive: true });
        const json = JSON.stringify(packet);
        writeFileSync(join(root, 'source-comparisons.json'), json, { mode: 0o600 });
        const saved = savedSourceEvidence({ dataRoot }, { id: 'test-run', sourceComparison: { sha256: sha(json), gaps: [] } });
        expect(saved?.issues[0].comparison.scopes[0].reviewed?.length).toBe(before.length);
        expect(saved?.issues[0].comparison.scopes[0].observed?.length).toBe(after.length);
    } finally { rmSync(dataRoot, { recursive: true, force: true }); }
});
