import { appendFileSync, copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { expect, test, vi } from 'vitest';
import { checkRestore } from '../../../server/release/check-restore';
import { releaseCommand } from '../../../server/release/release-command';
import { Store } from '../../../server/store/store';
import { Effects } from '../../../server/store/effects';
import { ControlStore } from '../../../server/store/control-store';
import { recoverySet } from './restore-fixture';

test.each(['row', 'parts', 'both'] as const)('isolated store upgrade twice from %s, including a retired project', async shape => {
    const set = await recoverySet(shape);
    const original = readFileSync(set.path), backup = readFileSync(set.file), files = readdirSync(set.directory);
    const result = checkRestore(set);
    expect(result).toMatchObject({ status: 'verified', operation: 'deploy-fixture', gaps: [] });
    expect(checkRestore(set)).toEqual(result);
    expect(readFileSync(set.path).equals(original)).toBe(true);
    expect(readFileSync(set.file).equals(backup)).toBe(true);
    expect(readdirSync(set.directory)).toEqual(files);
});

test('a real store conflict refuses both candidates before migrations', async () => {
    const set = await recoverySet('conflict'), original = readFileSync(set.path), backup = readFileSync(set.file);
    const result = checkRestore(set);
    expect(result.status).toBe('failed');
    expect(result.gaps.join()).toContain('two copies that disagree');
    expect(readFileSync(set.path).equals(original)).toBe(true);
    expect(readFileSync(set.file).equals(backup)).toBe(true);
});

test('a provider outage keeps the original intent and cannot dispatch again after recovery', async () => {
    const dispatch = vi.fn(async () => { throw Error('outage after send'); });
    const action = { id: 'sent', work: { projectId: 'sample', kind: 'issue' as const, id: 'fixture' }, attemptId: 'test',
        operation: 'github-issue-create', target: 'example/synthetic', authorization: 'fixture', payload: {}, expectedState: null,
        preflight: async () => {}, dispatch, verify: async () => false };
    const set = await recoverySet('parts', async store => {
        await expect(new Effects(store).execute(action)).rejects.toThrow();
        expect(store.getEffect(action.id)?.status).toBe('uncertain');
    });
    const execute = vi.fn(async () => { throw Error('no provider'); });
    expect(await releaseCommand(['check-restore', set.directory], execute, set.dataRoot, () => {})).toBe(0);
    const isolated = resolve(set.dataRoot, 'synthetic-restart.sqlite');
    copyFileSync(set.file, isolated);
    for (let n = 0; n < 2; n++) {
        const restored = new Store(isolated, set.project, resolve(set.dataRoot, 'synthetic-restart'));
        try {
            restored.recover(true);
            await expect(new Effects(restored).execute(action)).rejects.toThrow();
            expect(restored.getEffect(action.id)?.status).toBe('uncertain');
        } finally { restored.close(); }
    }
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(execute).not.toHaveBeenCalled();
});

test('the saved history prefix and identities allow later appends and refuse missing or changed bytes', async () => {
    const set = await recoverySet();
    const dep = set.inventory.dependencies.find(d => d.kind === 'archive');
    expect(dep).toMatchObject({ owner: 'sample', records: 1, idsSha256: expect.stringMatching(/^[a-f0-9]{64}$/) });
    appendFileSync(set.history, '{"id":"report-b"}\n');
    const grown = readFileSync(set.history);
    expect(checkRestore(set).status).toBe('verified');
    expect(readFileSync(set.history)).toEqual(grown);
    writeFileSync(set.history, '{"id":"report-c"}\n');
    expect(checkRestore(set).status).toBe('failed');
    rmSync(set.history);
    expect(checkRestore(set).status).toBe('failed');
    symlinkSync(set.file, set.history);
    expect(checkRestore(set).status).toBe('failed');
});

test('a monthly symlink present before capture leaves an explicit history gap', async () => {
    const set = await recoverySet('parts', undefined, ({ history }) => {
        symlinkSync(history, resolve(dirname(history), 'it-reports-2026-12.jsonl'));
    });
    expect(set.inventory.dependencies.some(dep => dep.path.endsWith('it-reports-2026-12.jsonl'))).toBe(false);
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: [
        expect.stringContaining('Unsupported monthly history entry'),
    ] });
});

test.each(['retired', 'absent', 'future revision'])('Office citations use the copied control store when the lesson is %s', async condition => {
    const retired = { id: 'office-lesson', scope: 'office' as const, status: 'retired' as const, revision: 2 };
    const set = await recoverySet('parts', store => {
        const selected = [{ id: retired.id, scope: 'office', revision: condition === 'future revision' ? 3 : 1 }];
        Object.assign(store.state.knowledge!, { exposures: [{ id: 'assignment', selected }],
            officeLessons: condition === 'retired' ? [] : [{ ...retired, status: 'active', revision: 4 }] });
    }, ({ control }) => {
        if (condition === 'absent') return;
        const store = new ControlStore(control);
        try { store.updateKnowledge(knowledge => Object.assign(knowledge, { lessons: [retired] })); }
        finally { store.close(); }
    });
    expect(set.inventory.databases.map(entry => entry.name)).toEqual(['sample', 'office-control']);
    const report = checkRestore(set);
    if (condition === 'retired') expect(report).toMatchObject({ status: 'verified', gaps: [] });
    else expect(report).toMatchObject({ status: 'unverified', gaps: [expect.stringContaining('lesson citation office-lesson')] });
});

test('missing evidence and a damaged database surface independently, with no response from a provider', async () => {
    let artifact = '';
    const set = await recoverySet('parts', store => {
        mkdirSync(resolve(store.dataRoot, 'evidence'));
        artifact = resolve(store.dataRoot, 'evidence', 'bound.json');
        writeFileSync(artifact, '{}');
        Object.assign(store.state, { fixture: { evidencePath: artifact } });
    });
    expect(checkRestore(set).status).toBe('verified');
    rmSync(artifact);
    writeFileSync(set.file, 'bad copy');
    const report = checkRestore(set);
    expect(report.status).toBe('failed');
    expect(report.gaps.join()).toContain('bound.json');
    expect(report.gaps.join()).toContain('SQLite copy');
});

test('retain legacy sets as unverified even with intact database copies', async () => {
    const set = await recoverySet('row');
    const { operation, databases, at, archives } = set.inventory;
    writeFileSync(set.inventoryFile, JSON.stringify({ version: 1, operation, databases, at, archives }));
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: [expect.stringContaining('Legacy')] });
});
