import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { inspectSupersededBase } from '../../../../../server/delivery/recovery/superseded-base/assess';
import { original } from '../../../../../server/delivery/recovery/attributed-writer/original';
import { sha } from '../../../../../server/store/readback-evidence';
import { retainedBytes, retainedWriter } from '../../../../../server/delivery/recovery/superseded-base/retained-writer';
import { savedStop } from '../../../../../server/delivery/recovery/superseded-base/disposition';
import { historicalChecks } from '../../../../../server/delivery/recovery/superseded-base/historical-checks';
import { at, fixture, reads, refs, type Fixture } from './fixture';

vi.mock(import('../../../../../server/delivery/recovery/attributed-writer/original'), async load => {
    const actual = await load();
    return { ...actual, original: { ...actual.original } };
});

vi.mock(import('../../../../../server/workers/worker-completion'), async load => {
    const actual = await load();
    return {
        ...actual,
        offlineNativeEvidence: (...[store, worker, cwd, , outputs]: Parameters<typeof actual.offlineNativeEvidence>) =>
            actual.offlineNativeEvidence(store, worker, cwd, {
                claude: join(store.dataRoot, 'claude-rollouts'), codex: join(store.dataRoot, 'codex-rollouts'),
            }, outputs),
    };
});

test('reports the checked older merge, saved stop and spent release while keeping the stale PR conflict separate', async () => {
    const f = fixture(), reader = reads(f);
    const episode = {
        project: f.project.id, repository: f.project.repository, job: f.job.id, key: f.job.key, pr: f.job.pr,
        worker: f.worker.id, claim: f.worker.claimId!, session: f.worker.sessionId, oldHead: refs.accepted,
        head: refs.merge, targetHead: refs.checked, routeSha256: f.worker.writerRouteSha256!,
    };
    Object.assign(original, episode);
    const response = await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(response).toMatchObject({
        kind: 'stopped-base-assessment', accepted: refs.accepted, published: refs.accepted,
        historical: { transport: 'completed', merge: { head: refs.merge, acceptedParent: refs.accepted, targetParent: refs.checked,
            checks: { level: 'sealed-report', count: 1 } } },
        stop: { attributionRefused: true, uncertainEffect: false },
        adoption: { target: refs.checked, state: 'superseded-target' },
        target: { tip: refs.current, local: 'present', relationship: 'advanced', checks: 'requires-current-target-checks' },
        provider: { publishedReadback: 'matching', ownership: 'matching',
            pr: { head: refs.accepted, base: refs.checked, snapshotConflict: true, currentConflict: null } },
        allowance: { conflictRefresh: { charged: 0, applicable: false }, writerRestart: { release: 'consumed', applicable: false } },
    });
    expect(reader.calls.filter(([, args]) => args.includes(f.job.prUrl)).length).toBe(0);
    expect(reader.calls.every(([, , options]) => options?.readOnly)).toBe(true);

    Object.assign(original, { session: 'different' });
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({ adoption: null });
});

test('separates the legacy error object, checked parent, present provider ancestry and exhausted allowance', async () => {
    const f = fixture('legacy'), reader = reads(f);
    reader.state.fallback = true;
    const response = await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(response).toMatchObject({
        kind: 'stopped-base-assessment',
        historical: { merge: { targetParent: refs.checked, checks: { level: 'historical-report' } } },
        stop: { kind: 'uncertain-effect', uncertainEffect: true, object: { sha: refs.missing, local: 'missing', targetRelationship: 'advanced' } },
        provider: { link: true, ownership: 'matching' },
        target: { tip: refs.current, local: 'missing', relationship: 'advanced' },
        allowance: { conflictRefresh: { charged: 3, exhausted: true, applicable: false } },
    });
    expect(savedStop({ ...f.job, detail: f.job.detail + ' unrelated' }).object).toBeNull();
    expect(reader.calls.filter(([, args]) => args.includes('graphql'))).toHaveLength(2);
});

test('retains previous proof when ownership, PR link or live refs change', async () => {
    const f = fixture(), reader = reads(f);
    reader.state.owner = 'unrelated';
    reader.state.fallback = true;
    reader.state.incompleteLink = true;
    reader.state.mergeable = null;
    let uses = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++uses === 2) reader.state.tip = refs.other;
    };
    const result = await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(result).toMatchObject({
        kind: 'stopped-base-assessment', historical: { merge: { targetParent: refs.checked } },
        provider: { refChanged: true, ownership: 'changed', link: null, publishedReadback: 'matching',
            pr: { number: 321, snapshotConflict: null, currentConflict: null } },
        target: { tip: null, relationship: 'indeterminate' },
    });
});

test('rejects an unbound checkout and withholds results depending on a changed effective origin', async () => {
    const f = fixture(), reader = reads(f);
    reader.state.origin = 'https://github.com/different/fixture.git';
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        checkoutBound: false, historical: { merge: null }, target: { tip: null },
    });
    expect(reader.calls.some(([program]) => program === 'gh')).toBe(false);

    reader.state.origin = 'https://github.com/example/fixture.git';
    let origins = 0;
    reader.state.onRead = args => {
        if (args[0] === 'remote' && ++origins === 2) reader.state.origin = 'https://github.com/different/fixture.git';
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        checkoutBound: false, historical: { merge: null }, target: { tip: null },
    });
});

test('declines newer or ambiguous subjects before calling Git or GitHub', async () => {
    const f = fixture(), reader = reads(f);
    expect(await inspectSupersededBase(f.store, f.job.key, { ...f.packet, worker: crypto.randomUUID() }, reader.execute))
        .toEqual({ kind: 'invalid-subject' });
    f.store.state.coordination!.jobs!.push({ ...f.job, id: crypto.randomUUID() });
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toEqual({ kind: 'invalid-subject' });
    expect(reader.calls).toEqual([]);
});

test('withholds check credit on altered files and parentage on an unbound first parent', async () => {
    const f = fixture(), reader = reads(f);
    const { writer } = retainedWriter(f.store, f.job, f.worker);
    expect(writer?.result?.commit).toBe(refs.merge);
    writeFileSync(f.checkPath, 'changed');
    expect(historicalChecks(f.store, f.job, f.worker, writer)).toMatchObject({ level: 'unavailable' });
    reader.state.acceptedParent = refs.other;
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        historical: { transport: 'completed', merge: null }, target: { tip: refs.current, relationship: 'indeterminate' },
    });
    writeFileSync(join(f.session, 'execution-completion.json'), '{}');
    expect(retainedWriter(f.store, f.job, f.worker).transport).toBeNull();
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        historical: { transport: 'unavailable' }, provider: { publishedReadback: 'matching' },
    });
});

test('preserves stop and provider observations when the selected worker lacks completion metadata', async () => {
    const f = fixture(), reader = reads(f);
    f.worker.executionStatus = undefined;
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        kind: 'stopped-base-assessment', stop: { attributionRefused: true },
        historical: { transport: 'unavailable', transportGap: 'original-completion-unavailable', merge: null },
        provider: { publishedReadback: 'matching' },
    });
});

test.each(['before inspection', 'during the second provider pass'] as const)(
    'preserves the sealed completion when the assignment is removed %s', async when => {
        const f = fixture(), reader = reads(f);
        const removeAssignment = () => unlinkSync(join(f.session, 'assignment.json'));
        if (when === 'before inspection') {
            removeAssignment();
        } else {
            let passes = 0;
            reader.state.onRead = args => {
                if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++passes === 2) removeAssignment();
            };
        }
        expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
            accepted: null, historical: { transport: 'completed', transportGap: null, outcome: 'passed',
                inputEvidence: 'unavailable', merge: null },
            stop: { attributionRefused: true }, provider: { publishedReadback: 'matching', link: true },
            target: { tip: refs.current, relationship: 'indeterminate' },
        });
    },
);

test.each(['blocked', 'failed'] as const)('preserves the completed transport and %s verdict independently', async outcome => {
    const f = fixture(), reader = reads(f);
    const resultPath = join(f.session, 'result.json'), receiptPath = join(f.session, 'execution-completion.json');
    const saved = JSON.parse(readFileSync(resultPath, 'utf8'));
    saved.result.outcome = f.worker.status = outcome;
    const bytes = JSON.stringify(saved);
    const receipt = JSON.parse(readFileSync(receiptPath, 'utf8'));
    writeFileSync(resultPath, bytes);
    writeFileSync(receiptPath, JSON.stringify({ ...receipt, resultSha256: sha(bytes) }));

    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        historical: { transport: 'completed', transportGap: null, outcome,
            merge: { checks: { level: 'unavailable', count: 0 } } },
        stop: { attributionRefused: true }, provider: { publishedReadback: 'matching', link: true },
    });
});

test('rechecks parentage and stop object availability after the second provider pass', async () => {
    const f = fixture('legacy'), reader = reads(f);
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++passes === 2) {
            reader.state.checkedObjectUnavailable = true;
            reader.state.stopObjectPresent = true;
        }
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        checkoutBound: true, accepted: refs.accepted, historical: { transport: 'completed', merge: null },
        stop: { object: { sha: refs.missing, local: 'unavailable', targetRelationship: 'advanced' } },
        target: { tip: refs.current, relationship: 'indeterminate' },
    });
});

test.each(['sealed', 'legacy'] as const)('rejects a first parent inconsistent with the original %s worker input', async shape => {
    const f = fixture(shape), reader = reads(f);
    f.job.head = reader.state.acceptedParent = refs.other;
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        accepted: null, historical: { transport: 'completed', merge: null },
        target: { relationship: 'indeterminate' }, provider: { publishedReadback: 'matching' },
    });
});

test('retains the independently checked merge when a related request appears during the second pass', async () => {
    const f = fixture(), reader = reads(f);
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++passes === 2) {
            const requests = f.store.state.coordination!.requests!;
            requests.push({ ...requests[0], id: crypto.randomUUID(), status: 'queued' });
        }
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        kind: 'stopped-base-assessment', subjectChanged: true, activeWork: null, unsettledEffects: null,
        stop: { attributionRefused: true, uncertainEffect: null },
        historical: { merge: { head: refs.merge, targetParent: refs.checked, checks: { level: 'sealed-report', count: 1 } } },
        provider: { publishedReadback: 'matching' },
    });
});

function nativeCheck(f: Fixture, command: string, output: unknown) {
    const directory = join(f.store.dataRoot, 'codex-rollouts', ...at.slice(0, 10).split('-'));
    mkdirSync(directory, { recursive: true });
    const file = join(directory, 'rollout-' + f.worker.sessionId + '.jsonl');
    const call_id = 'fixture-check';
    const records = [
        { type: 'session_meta', payload: { id: f.worker.sessionId, cwd: f.job.worktree } },
        { type: 'response_item', payload: { type: 'function_call', call_id, name: 'functions.exec_command',
            arguments: JSON.stringify({ cmd: command, workdir: f.job.worktree }) } },
        { type: 'response_item', payload: { type: 'function_call_output', call_id, output } },
    ];
    writeFileSync(file, records.map(record => JSON.stringify(record)).join('\n'));
}

test('credits native execution only when terminal success binds both HEADs and the sealed log digest', async () => {
    const f = fixture(), reader = reads(f);
    const redirected = "git rev-parse HEAD && pnpm run verify:ci > '" + f.checkPath + "' 2>&1";
    const command = redirected + " && shasum -a 256 < '" + f.checkPath + "' && git rev-parse HEAD";
    const digest = retainedBytes(f.store.dataRoot, f.checkPath).file.sha256;
    const output = refs.merge + '\n' + digest + '  -\n' + refs.merge + '\n';
    const valid = { exit_code: 0, output };
    function check(level: string, count = 1) {
        return expect(inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).resolves.toMatchObject({
            historical: { merge: { checks: { level, count } } },
        });
    }
    nativeCheck(f, command, JSON.stringify(valid));
    await check('terminal-execution');
    for (const status of ['Process exited with code 0\nFinal output:', 'Exit code: 0\nOriginal token count: 3\nOutput:']) {
        nativeCheck(f, command, 'Chunk ID: 123\nWall time: 0.1 seconds\n' + status + '\n' + output);
        await check('terminal-execution');
    }
    for (const terminal of [
        JSON.stringify({ ...valid, exit_code: 1 }),
        JSON.stringify({ ...valid, session_id: 'still-running' }),
        JSON.stringify({ ...valid, output: output.replace(refs.merge, refs.current) }),
        'Process running with session ID 123\nOutput:\n' + output,
    ]) {
        nativeCheck(f, command, terminal);
        await check('sealed-report');
    }
    nativeCheck(f, redirected + ' && git rev-parse HEAD', JSON.stringify({ ...valid, output: refs.merge + '\n' + refs.merge }));
    await check('sealed-report');

    nativeCheck(f, command, JSON.stringify(valid));
    writeFileSync(f.checkPath, 'replacement log');
    await check('unavailable', 0);
    const resultPath = join(f.session, 'result.json'), receiptPath = join(f.session, 'execution-completion.json');
    const result = JSON.parse(readFileSync(resultPath, 'utf8')), receipt = JSON.parse(readFileSync(receiptPath, 'utf8'));
    result.checks[0].file = retainedBytes(f.store.dataRoot, f.checkPath).file;
    const resealed = JSON.stringify(result);
    writeFileSync(resultPath, resealed);
    writeFileSync(receiptPath, JSON.stringify({ ...receipt, resultSha256: sha(resealed) }));
    await check('sealed-report');
});


test('retains the older exact saved step when its assignment predates the candidate field', async () => {
    const f = fixture('legacy'), reader = reads(f);
    const path = join(f.session, 'assignment.json');
    const assignment = JSON.parse(readFileSync(path, 'utf8'));
    delete assignment.candidate;
    writeFileSync(path, JSON.stringify(assignment));
    const response = await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(response).toMatchObject({ accepted: refs.accepted, published: refs.accepted,
        historical: { inputEvidence: 'legacy-publication', merge: { acceptedParent: refs.accepted,
            targetParent: refs.checked, checks: { level: 'historical-report' } } },
        target: { relationship: 'advanced' }, stop: { uncertainEffect: true },
    });
    f.job.steps.pop();
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        accepted: null, historical: { transport: 'completed', inputEvidence: 'unavailable', merge: null },
        provider: { publishedReadback: 'matching' },
    });
});

test('a changed check log withholds check credit and preserves the reverified merge and ancestry', async () => {
    const f = fixture(), reader = reads(f);
    let targets = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++targets === 2) writeFileSync(f.checkPath, 'changed during inspection');
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        accepted: refs.accepted, historical: { transport: 'completed',
            merge: { head: refs.merge, acceptedParent: refs.accepted, targetParent: refs.checked, checks: { level: 'unavailable', count: 0 } } },
        target: { relationship: 'advanced' },
    });
});

test('a changed release grant withholds the stale allowance independently from history', async () => {
    const f = fixture(), reader = reads(f);
    let targets = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/git/ref/heads/main')) && ++targets === 2) delete f.job.repairRelease;
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        subjectChanged: true, allowance: { writerRestart: { release: 'unavailable' } },
        historical: { merge: { targetParent: refs.checked, checks: { level: 'sealed-report' } } },
        target: { relationship: 'advanced' },
    });
});
