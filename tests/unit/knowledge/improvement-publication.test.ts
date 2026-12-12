import { test, expect } from 'vitest';
import { improvementManifest, improvementMarker } from '../../../server/knowledge/improvement-publication';
import { improvementDigest, proposeImprovements } from '../../../server/knowledge/propose-improvements';
import { improvementFixture } from './improvement-fixture';
for (const project of ['brain', 'cec']) test(`${project}: fixed provider operations retain provenance and assignment`, async () => {
    const f = improvementFixture(project);
    try {
        const { digest, incidents, evidence } = structuredClone(f.item);
        const proof = { kind: 'job' as const, ref: 'later', detail: 'Private later source from the same incident', url: '' };
        for (let i = 0; i < 2; i++) proposeImprovements(f.store, { kind: 'job', id: 'one' },
            [{ ...f.item, destination: 'project', evidenceIds: ['later'] }], { later: proof });
        expect(f.item).toMatchObject({ incidents, evidence, digest });
        expect(f.item.corroboration).toEqual([{ incident: 'job:one', evidence: [proof] }]);
        expect(improvementDigest(f.item)).toBe(digest);
        const manifest = await improvementManifest(f.store, f.item, f.provider);
        const create = manifest.items[0].operations[0].payload;
        expect(create[project === 'brain' ? 'body' : 'description']).not.toContain(proof.detail);
        expect(manifest.items[0].operations.map(item => item.kind)).toEqual(['create', 'assign']);
        expect(JSON.stringify(manifest.items[0].operations[0].payload)).toContain(improvementMarker(f.item.id));
        expect(JSON.stringify(manifest)).toContain(f.item.regression);
    } finally { f.close(); }
});
