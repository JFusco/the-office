import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { learningDigest } from '../../../server/knowledge/learning-events';
import { sha256 } from '../../../server/release/restore-files';
import { expect, test } from 'vitest';
import { checkRestore } from '../../../server/release/check-restore';
import { recoverySet } from './restore-fixture';

test('unavailable evidence and out-of-tree bindings produce gaps without reading arbitrary files', async () => {
    const set = await recoverySet('parts', store => {
        Object.assign(store.state, { fixture: [{ evidencePath: '/not-owned/packet' }, { evidencePath: 'evidence/missing.json' }] });
    });
    const report = checkRestore(set);
    expect(report.status).toBe('unverified');
    expect(report.gaps.join()).toContain('outside project storage');
    expect(report.gaps.join()).toContain('missing.json');
    expect(set.inventory.dependencies.some(d => d.path.includes('not-owned'))).toBe(false);
});

test('a lesson outliving the retrospective display binds its packet, while old inline lessons need none', async () => {
    let path = '';
    const set = await recoverySet('parts', store => {
        const proof = { kind: 'job', ref: 'job:case', detail: 'Accepted job', url: '' };
        const extra = { kind: 'job', ref: 'job:later', detail: 'Later job', url: '' };
        const lesson = { id: 'case', sourceRetrospectiveId: 'accepted', status: 'active', scope: 'project', revision: 2, evidence: [proof, extra] };
        const sourceSubject = { kind: 'job', id: 'case' };
        Object.assign(store.state.knowledge!, {
            consumed: ['accepted', 'old', 'expired'],
            expiredPackets: [learningDigest('expired')],
            lessons: [{ ...lesson, sourceSubject }, { ...lesson, id: 'legacy', sourceRetrospectiveId: 'old' },
                { ...lesson, id: 'expired', status: 'retired', sourceSubject, sourceRetrospectiveId: 'expired' }],
        });
        const dir = resolve(store.dataRoot, 'retrospectives', learningDigest('accepted'));
        mkdirSync(dir, { recursive: true });
        path = resolve(dir, 'facts.json');
        writeFileSync(path, JSON.stringify({ trigger: { id: 'accepted' }, job: sourceSubject, catalog: { [proof.ref]: proof } }));
    });
    expect(checkRestore(set)).toMatchObject({ status: 'verified', gaps: [] });
    rmSync(path);
    expect(checkRestore(set)).toMatchObject({ status: 'failed', gaps: [expect.stringContaining('facts.json')] });
});

test.each(['missing subject', 'wrong subject', 'missing evidence', 'changed evidence'])('an accepted packet with %s cannot verify', async defect => {
    const set = await recoverySet('parts', store => {
        const sourceSubject = { kind: 'job', id: 'case' };
        const first = { kind: 'job', ref: 'job:case', detail: 'Job proof', url: '' };
        const second = { kind: 'step', ref: 'step:case:0', detail: 'Step proof', url: '' };
        Object.assign(store.state.knowledge!, {
            consumed: ['accepted'],
            lessons: [{ id: 'lesson', status: 'active', scope: 'project', revision: 1, sourceSubject,
                sourceRetrospectiveId: 'accepted', evidence: [first, second] }],
        });
        const dir = resolve(store.dataRoot, 'retrospectives', learningDigest('accepted'));
        mkdirSync(dir, { recursive: true });
        const job = defect === 'wrong subject' ? { ...sourceSubject, id: 'another-job' } : sourceSubject;
        const catalog = { [first.ref]: first, ...(defect !== 'missing evidence' && {
            [second.ref]: defect === 'changed evidence' ? { ...second, detail: 'changed' } : second,
        }) };
        writeFileSync(resolve(dir, 'facts.json'), JSON.stringify({
            trigger: { id: 'accepted' }, ...(defect !== 'missing subject' && { job, catalog }),
        }));
    });
    const report = checkRestore(set);
    expect(report.status).toBe('unverified');
    expect(report.gaps.join()).toContain(defect.endsWith('subject') ? 'packet subject mismatch' : 'packet evidence catalog mismatch');
});

test('saved feature, assessment and issued review bindings each require their own evidence', async () => {
    const paths: string[] = [];
    const set = await recoverySet('parts', store => {
        function artifact(local: string) {
            const path = resolve(store.dataRoot, local);
            mkdirSync(dirname(path), { recursive: true });
            writeFileSync(path, '{}');
            paths.push(path);
            return path;
        }
        const evidence = (name: string) => ({
            artifact: artifact('assessments/sample/GH-1/' + name + '.json'), sha256: sha256('{}'),
            evidenceDigest: sha256('evidence'), capturedAt: new Date(0).toISOString(), coverage: 'complete',
        });
        Object.assign(store.state, { features: [{ evidence: evidence('feature'), handoff: { evidence: evidence('handoff') } }] });
        store.db.prepare('INSERT INTO feature_assessments(id,project_id,ticket_key,body) VALUES (?,?,?,?)')
            .run('assessment', 'sample', 'GH-1', JSON.stringify({ evidence: evidence('assessment') }));
        const manifest = { path: artifact('sessions/review/technical-review-assignment.json'), sha256: sha256('{}'), bytes: 2 };
        const insert = store.db.prepare('INSERT INTO technical_review_attempts(project,id,job,claim,created_at,manifest) VALUES (?,?,?,?,?,?)');
        insert.run('sample', 'issued', 'job', 'claim', '', JSON.stringify(manifest));
        insert.run('sample', 'unissued', 'job', 'claim', '', null);
    });
    expect(set.inventory.dependencies.filter(dep => dep.kind === 'evidence')).toEqual(paths.map(path => expect.objectContaining({
        owner: 'sample', path: relative(set.dataRoot, path), sha256: sha256('{}'),
    })));
    expect(checkRestore(set)).toMatchObject({ status: 'verified', gaps: [] });
    for (const path of paths) {
        rmSync(path);
        expect(checkRestore(set)).toMatchObject({ status: 'failed', gaps: [expect.stringContaining(relative(set.dataRoot, path))] });
        writeFileSync(path, '{}');
    }
    const manifest = paths.at(-1)!;
    writeFileSync(manifest, '[]');
    expect(checkRestore(set)).toMatchObject({ status: 'failed', gaps: [expect.stringContaining('technical-review-assignment.json')] });
});

test('a separately saved assessment with a mismatched evidence hash prevents verification at capture', async () => {
    const set = await recoverySet('parts', store => {
        const artifact = resolve(store.dataRoot, 'assessments/sample/GH-1/mismatch.json');
        mkdirSync(dirname(artifact), { recursive: true });
        writeFileSync(artifact, 'changed');
        store.db.prepare('INSERT INTO feature_assessments(id,project_id,ticket_key,body) VALUES (?,?,?,?)')
            .run('assessment', 'sample', 'GH-1', JSON.stringify({ evidence: { artifact, sha256: sha256('original') } }));
    });
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: [expect.stringContaining('evidence hash or size differs')] });
});

test('a pending frozen packet requires its trigger identity and stored digest', async () => {
    const set = await recoverySet('parts', store => {
        const pending = ['mismatched-trigger', 'mismatched-hash'].map(id => {
            const dir = resolve(store.dataRoot, 'retrospectives', learningDigest(id));
            mkdirSync(dir, { recursive: true });
            const packet = { trigger: { id: id === 'mismatched-trigger' ? 'wrong' : id } };
            writeFileSync(resolve(dir, 'facts.json'), JSON.stringify(packet));
            return { id, packetDigest: id === 'mismatched-trigger' ? learningDigest(packet) : sha256('wrong') };
        });
        Object.assign(store.state.knowledge!, { pending });
    });
    const report = checkRestore(set);
    expect(report.status).toBe('unverified');
    for (const id of ['mismatched-trigger', 'mismatched-hash']) expect(report.gaps.join()).toContain(learningDigest(id));
});

test('repository goal evidence is embedded text, never an instruction to open a local path', async () => {
    for (const text of ['saved', 'changed']) {
        const set = await recoverySet('parts', store => {
            Object.assign(store.state.azure, { goalDocuments: [{ projectId: 'sample', path: '/docs/goal.md', text, sha256: sha256('saved') }] });
        });
        const report = checkRestore(set);
        expect(report.status).toBe(text === 'saved' ? 'verified' : 'unverified');
        expect(report.gaps.join()).not.toContain('outside project');
    }
});
