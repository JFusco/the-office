import { expect, test } from 'vitest';
import { admitImprovement } from '../../../server/knowledge/admit-improvement';
import { improvementConflict, checkExistingWork } from '../../../server/knowledge/improvement-coverage';
import { proposeImprovements, improvementDigest } from '../../../server/knowledge/propose-improvements';
import { improvementManifest, improvementMarker } from '../../../server/knowledge/improvement-publication';
import { learningLesson } from './knowledge-fixture';
import { improvementFixture } from './improvement-fixture';

test('a new action for the same cause stays separate, later evidence preserves a sealed grant', async () => {
    const f = improvementFixture();
    try {
        const add = (change: string) => proposeImprovements(f.store, { kind: 'job', id: 'three' },
            [{ ...f.item, destination: 'project', change, evidenceIds: ['new'] }],
            { new: { ref: 'third', detail: 'third source', kind: 'job', url: '' } });
        add('Different action');
        expect(f.store.state.knowledge!.improvements).toHaveLength(2);
        f.failCreate(); f.found(false);
        await admitImprovement(f.store, f.item.id, f.provider);
        const digest = f.item.digest;
        add(f.item.change); add(f.item.change);
        expect(f.item.corroboration).toHaveLength(1);
        expect(improvementDigest(f.item)).toBe(digest);
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts().creates).toBe(1);
        expect(f.item.status).toBe('uncertain');
        expect(improvementConflict(f.store, { ...f.item, id: 'another' })).toContain(f.item.id);
    } finally { f.close(); }
});

test('read again before dispatch and retain a possibly covered request for review', async () => {
    const f = improvementFixture();
    try {
        let reads = 0;
        f.provider.openItems = async () => ++reads === 1 ? [] : [{ key: 'GH-5', text: f.item.change, url: 'https://example.com/5' }];
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts().creates).toBe(0);
        expect(f.item.status).toBe('needs-input');
        expect(() => checkExistingWork(f.store, f.item, [{ key: '', text: 'x', url: '' }])).toThrow('Incomplete');
    } finally { f.close(); }
});

test('a recurrence after closure retains the receipt and records one private source for coverage review', async () => {
    const f = improvementFixture();
    try {
        Object.assign(f.item, { status: 'closed', providerId: 'GH-88', url: 'https://example.com/88' });
        const before = structuredClone(f.item);
        const proof = { kind: 'job' as const, ref: 'three', detail: 'Private follow-up', url: '' };
        for (let i = 0; i < 2; i++) proposeImprovements(f.store, { kind: 'job', id: 'three' },
            [{ ...f.item, destination: 'project', evidenceIds: ['three'] }], { three: proof });
        expect(f.store.state.knowledge!.improvements).toHaveLength(1);
        expect(f.item).toEqual({ ...before, detail: expect.stringMatching(/recurred after closure.*coverage review/),
            corroboration: [{ incident: 'job:three', evidence: [proof] }] });
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    } finally { f.close(); }
});

test.each([
    ['brain', 'distinct'], ['cec', 'distinct'], ['brain', 'overlapping'], ['brain', 'copied'], ['brain', 'edited'],
])('%s checks a %s action against a saved publication for the same cause', async (project, relation) => {
    const f = improvementFixture(project);
    try {
        const { store, item, provider } = f;
        const change = relation === 'overlapping' ? item.change + ' on acceptance' : 'Archive daily delivery logs';
        const prior = { ...structuredClone(item), id: 'prior', status: 'open' as const, change,
            providerId: project === 'cec' ? 'CEC-42' : 'GH-42', url: 'https://example.com/42' };
        prior.manifest = await improvementManifest(store, prior, provider);
        store.state.knowledge!.improvements!.push(prior);
        const payload = prior.manifest.items[0].operations[0].payload;
        const text = project === 'cec' ? [payload.summary, payload.description, improvementMarker(prior.id)].join('\n')
            : [payload.title, payload.body].join('\n');
        let reads = 0;
        provider.openItems = async () => {
            reads++;
            return [{ key: relation === 'copied' ? 'GH-99' : prior.providerId, url: prior.url,
                text: relation === 'edited' ? text + '\nAdditional provider content' : text }];
        };
        await admitImprovement(store, item.id, provider);
        if (relation === 'distinct') {
            expect(reads).toBe(2);
            expect(item.status).toBe('open');
            expect(f.counts()).toEqual({ creates: 1, assignments: 1 });
        } else {
            expect(item).toMatchObject({ status: 'needs-input', detail: expect.stringContaining(prior.url) });
            expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
        }
    } finally { f.close(); }
});

test('distinct overlapping proposals keep their own evidence and identify the earlier action for review', () => {
    const f = improvementFixture();
    try {
        const { store, item } = f, before = structuredClone(item);
        const add = (id: string, change: string) => {
            const proof = { kind: 'job' as const, ref: id, url: '', detail: id + ' evidence' };
            proposeImprovements(store, { kind: 'job', id }, [{
                ...item, destination: 'project', change, acceptance: ['Run a different acceptance check'], evidenceIds: [id],
            }], { [id]: proof });
            return proof;
        };
        const proof = add('three', item.change + ' before assignment');
        add('four', 'Archive daily delivery logs');
        const [original, related, unrelated] = store.state.knowledge!.improvements!;
        expect(original).toEqual(before);
        expect(related).toMatchObject({ incidents: ['job:three'], evidence: [proof], detail: expect.stringContaining(item.id) });
        expect(unrelated.detail).not.toContain('Compare with');
    } finally { f.close(); }
});

test('an unrelated file in an open item body cannot hide an overlapping headline', () => {
    const f = improvementFixture();
    try {
        const item = { ...f.item, change: 'Regenerate the catalog with pnpm wiki before committing' };
        const row = { key: 'GH-7', url: 'https://example.com/7', text: 'Before committing regenerate the catalog with pnpm wiki\nSee scripts/docs/build.cjs.' };
        expect(() => checkExistingWork(f.store, item, [row])).toThrow(/may cover/);
        expect(() => checkExistingWork(f.store, { ...item, change: 'Document scripts/docs/build.cjs options' }, [row])).not.toThrow();
    } finally { f.close(); }
});

test('a filed lesson in another repository does not cover this improvement', () => {
    const f = improvementFixture();
    try {
        const filed = learningLesson('filed', { statement: f.item.change, repositoryInstruction: {
            status: 'filed', issueUrl: 'https://github.com/example/previous/issues/7',
        } });
        f.store.state.knowledge!.lessons = [filed];
        expect(improvementConflict(f.store, f.item)).toBeUndefined();
        filed.repositoryInstruction!.issueUrl = 'https://github.com/' + f.store.project.repository + '/issues/7';
        expect(improvementConflict(f.store, f.item)).toContain('earlier lesson issue');
    } finally { f.close(); }
});
