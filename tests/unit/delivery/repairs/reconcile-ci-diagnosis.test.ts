import { instructionEntry } from '../support/instruction-reads';
import { verifyMergeActions } from '../../../../server/delivery/closeout/closeout';
import { qualityScript } from '../../../fixtures/quality-script';
import { mergeRetry } from '../../../fixtures/merge-retry';
import { observeBinaryWrite, type WriteObservation } from '../../../../server/workers/binary-write-observation';
import { logDestination } from '../../../../server/delivery/repairs/workflow-log/destination';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { test, expect, vi } from 'vitest';
import { writeFileSync, readFileSync, openSync, closeSync, writeSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { instructionRead, newHead, oldHead } from '../../../fixtures/ci-repair';

/** Provider and local commands other than the read-only repository instruction read. */
const otherCalls = (calls: { bin: string; args: string[] }[]) => calls.filter(call => !instructionRead(call));
import * as completion from '../../../../server/workers/worker-completion';
import * as cacheEvidence from '../../../../server/delivery/repairs/gh-log-cache-evidence';
import { digest, rootArtifact } from '../../../../server/store/readback-evidence';
import { reconcileCIDiagnosis } from '../../../../server/delivery/repairs/reconcile-ci-diagnosis';

import { replaceWorkerResult, setup } from '../../../fixtures/ci-diagnosis';

function expectOfficeCheckpointPrompt(prompt: string) {
    expect(prompt).toContain('the Office writes completed-output.json and office-checkpoint.json after the worker returns');
    expect(prompt).toContain('A worker call that writes either file is unapproved and must never be classified as owned-diagnostic');
    expect(prompt).not.toContain("that original worker's own completed-output.json");
    expect(prompt).not.toContain('ticket or completed output');
}

test('a completed no-write diagnosis is audited once with actual native and worker identities, then reused durably', async () => {
    const f = setup(); expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(true);
    expect(f.job.ciRecoveryAttemptAt).toBe('2026-11-09T08:00:00Z'); expect(f.job.ciRecoveryNoWriteProof?.originalWorkerId).toBe(f.original.id);
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(true); expect(f.runs()).toBe(1);
    expect(otherCalls(f.calls)).toHaveLength(0);
    // Only the one audit dispatch read the instructions; the saved proof is reused with no read.
    expect(f.calls.filter(c => c.args[0] === 'fetch')).toHaveLength(1);
});
test('closeout accepts an authenticated legacy audit-only proof and rejects a changed artifact', async () => {
    const f = setup();
    f.useNativeFixture();
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).resolves.toBe(true);
    const { calls } = mergeRetry(f);
    f.job.stage = 'closeout';
    const close = () => claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job));
    await expect(close()).resolves.toContain('Merge Actions passed');
    const { evidencePath } = f.job.ciRecoveryNoWriteProof!;
    writeFileSync(evidencePath, readFileSync(evidencePath, 'utf8') + '\n');
    await expect(close()).rejects.toThrow('Saved CI diagnosis reconciliation identity changed');
    expect(calls).toHaveLength(1);
    expect(f.runs()).toBe(1);
});
test.each(['new run', 'existing run'])('recovery and closeout check the original cache lookup scope with a %s', async mode => {
    const f = setup();
    f.useNativeFixture();
    const scanner = { runId: 123, attempt: 1, head: newHead, evidencePath: '/registered/scanner' };
    if (mode === 'existing run') f.job.mergeScannerRetry = scanner;
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job))).resolves.toBe(true);
    const saved = structuredClone(f.job.ciRecoveryNoWriteProof);
    const { calls } = mergeRetry(f);
    f.job.mergeScannerRetry = scanner;
    const caches = [{ path: '/registered/run-log-123-456.zip',
        sha256: 'a'.repeat(64), size: 64, runId: 123, createdAt: f.original.startedAt, modifiedAt: f.original.endedAt }];
    const recover = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, () => caches));
    if (mode === 'new run') await expect(recover()).resolves.toBe(true);
    else await expect(recover()).rejects.toThrow('log-cache evidence changed');
    expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    vi.spyOn(cacheEvidence, 'ghLogCacheEvidence').mockReturnValue(caches);
    f.job.stage = 'closeout';
    const close = () => claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job));
    if (mode === 'new run') await expect(close()).resolves.toContain('Merge Actions passed');
    else await expect(close()).rejects.toThrow('log-cache evidence changed');
    expect(calls).toHaveLength(mode === 'new run' ? 1 : 0);
    expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    expect(f.runs()).toBe(1);
});

test('recovery authenticates the saved reader before its first audit history import', async () => {
    const f = setup();
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    await expect(reconcile()).resolves.toBe(true);
    const saved = structuredClone(f.job.ciRecoveryNoWriteProof)!;
    const reader = f.store.state.workLog!.find(w => w.id === saved.readerWorkerId)!;
    f.store.db.exec('DELETE FROM ci_diagnosis_audits');
    replaceWorkerResult(f.root, reader, { ...f.audit, summary: 'Changed original reader summary' });
    const retained = () => f.store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all();
    await expect(reconcile()).rejects.toThrow('audit evidence changed');
    expect(retained()).toEqual([]);
    replaceWorkerResult(f.root, reader, f.audit);
    await expect(reconcile()).resolves.toBe(true);
    expect(retained()).toEqual([{ reader: reader.id }]);
    expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    expect(f.runs()).toBe(1);
});

test.each(['native session', 'reader verdict', 'log cache'])('closeout rejects changed %s on the first import of an audit-only proof', async changed => {
    const f = setup();
    f.useNativeFixture();
    if (changed === 'log cache') vi.spyOn(cacheEvidence, 'ghLogCacheEvidence').mockReturnValue([{
        path: '/registered/run-log-123-456.zip', sha256: 'b'.repeat(64), size: 64, runId: 123,
        createdAt: f.original.startedAt, modifiedAt: f.original.endedAt }]);
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job))).resolves.toBe(true);
    const saved = structuredClone(f.job.ciRecoveryNoWriteProof)!;
    f.store.db.exec('DELETE FROM ci_diagnosis_audits'); // A proof saved before audit history existed.
    if (changed === 'native session') {
        writeFileSync(f.nativePath, readFileSync(f.nativePath, 'utf8') + '\n' + JSON.stringify({ type: 'event_msg' }));
    } else if (changed === 'reader verdict') {
        const reader = f.store.state.workLog!.find(w => w.id === saved.readerWorkerId)!;
        replaceWorkerResult(f.root, reader, { ...f.audit, outcome: 'blocked', noExternalWrites: false });
    } else {
        vi.spyOn(cacheEvidence, 'ghLogCacheEvidence').mockReturnValue([{ path: '/registered/run-log-123-456.zip',
            sha256: 'a'.repeat(64), size: 64, runId: 123, createdAt: f.original.startedAt, modifiedAt: f.original.endedAt }]);
    }
    const { calls } = mergeRetry(f);
    f.job.stage = 'closeout';
    await expect(claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job))).rejects.toThrow('evidence changed');
    expect(calls).toEqual([]);
    expect(f.store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all()).toEqual([]);
    expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    expect(f.runs()).toBe(1);
    expect(otherCalls(f.calls)).toEqual([]);
});
test('the read-back carries AGENTS.md from the fetched target and names that copy at launch', async () => {
    const f = setup(), execute = f.delivery.execute, audit = f.engine.agents.run;
    f.delivery.execute = (async (program: string, args: string[], options?: any) => {
        if (program === 'git' && args[0] === 'ls-tree') return instructionEntry('# Brain rules\n');
        if (program === 'git' && args[0] === 'show') return '# Brain rules\n';
        return execute(program, args, options);
    }) as typeof execute;
    let launch: { task: string; options: any } | undefined;
    f.engine.agents.run = (async (role, task, schema, options) => { launch = { task, options }; return audit(role, task, schema, options); }) as typeof audit;
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(true);
    const sha = oldHead; // The fixture's fetched target.
    expect(launch!.task).toContain(`<<<AGENTS.md@${sha}\n# Brain rules\n`);
    expect(launch!.options).toMatchObject({ cwd: f.store.project.repo, suppliedInstructions: `AGENTS.md at origin/main ${sha}`, stage: 'ci-recovery-original-readback' });
});
test('a failed instruction read stops the read-back before dispatch, with nothing saved or sent', async () => {
    const f = setup(), execute = f.delivery.execute;
    f.delivery.execute = (async (program: string, args: string[], options?: any) => {
        if (program === 'git' && args[0] === 'fetch') throw new Error('synthetic fetch failure');
        return execute(program, args, options);
    }) as typeof execute;
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).rejects.toThrow('synthetic fetch failure');
    expect(f.runs()).toBe(0); expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    expect(f.store.state.workLog?.some(w => w.stage === 'ci-recovery-original-readback')).toBe(false);
    expect(otherCalls(f.calls)).toEqual([]);
});
test.each(['external', 'blocked'])('a bound %s audit leaves ordinary read-back available without clearing the attempt', async kind => {
    const f = setup();
    if (kind === 'external') f.audit.calls[0].classification = 'external';
    if (kind === 'blocked') f.audit.outcome = 'blocked';
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(false);
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(false);
    expect(f.runs()).toBe(1);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined(); expect(f.job.stage).toBe('ci-recovery'); expect(otherCalls(f.calls)).toHaveLength(0);
});
test.each(['incomplete', 'wrong-input'])('an audit with %s coverage remains a hard evidence failure', async kind => {
    const f = setup();
    if (kind === 'incomplete') f.audit.calls = [];
    if (kind === 'wrong-input') f.audit.calls[0].inputSha256 = 'changed';
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).rejects.toThrow('audit identity');
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
});
test('an interrupted predecessor is not treated as a completed no-write diagnosis', async () => {
    const f = setup(); f.original.status = 'interrupted';
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).toBe(false); expect(f.runs()).toBe(0);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
});
test('a native execution changed after accepted reconciliation invalidates the saved proof', async () => {
    const f = setup(); await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    writeFileSync(f.nativePath, readFileSync(f.nativePath, 'utf8') + '\n' + JSON.stringify({ type: 'event_msg', payload: { type: 'new-record' } }));
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).rejects.toThrow('evidence changed'); expect(f.runs()).toBe(1);
});
test('potential cache facts stay bound to the full audit and are rechecked before persistence and reuse', async () => {
    const f = setup(), cache = { path: '/registered/gh/run-log-123-456.zip', sha256: 'a'.repeat(64), size: 64, runId: 123, createdAt: '2026-11-09T08:00:01Z', modifiedAt: '2026-11-09T08:00:01Z' };
    const original = f.engine.agents.run;
    f.engine.agents.run = async (role, prompt, schema, options) => {
        expect(prompt).toContain('permitted ONLY in');
        expectOfficeCheckpointPrompt(prompt);
        expect(prompt).toContain(cache.sha256); expect(prompt).toContain('facts alone never prove who wrote'); expect(prompt).toContain('Unlisted cache paths');
        return original(role, prompt, schema, options);
    };
    const read = () => [cache];
    expect(await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, read))).toBe(true);
    const saved = JSON.parse(readFileSync(f.job.ciRecoveryNoWriteProof!.evidencePath, 'utf8')); expect(saved.localLogCaches).toEqual([cache]);
    cache.sha256 = 'b'.repeat(64);
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, read))).rejects.toThrow('log-cache evidence changed');
    expect(f.runs()).toBe(1); expect(otherCalls(f.calls)).toHaveLength(0);
});
test.each(['passed', 'blocked'] as const)('cache drift during a %s audit keeps the original attempt blocked', async outcome => {
    const f = setup(); let reads = 0;
    f.audit.outcome = outcome;
    const cache = { path: '/registered/gh/run-log-123-456.zip', sha256: 'a'.repeat(64), size: 64, runId: 123, createdAt: '2026-11-09T08:00:01Z', modifiedAt: '2026-11-09T08:00:01Z' };
    const read = () => [{ ...cache, sha256: ++reads === 1 ? 'a'.repeat(64) : 'b'.repeat(64) }];
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, read));
    await expect(reconcile()).rejects.toThrow('log-cache evidence changed during audit');
    await expect(reconcile()).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed');
    expect(f.runs()).toBe(1);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined(); expect(f.job.ciRecoveryAttemptAt).toBe('2026-11-09T08:00:00Z'); expect(otherCalls(f.calls)).toHaveLength(0);
});

test('a retained audit binds the scanner run even when both cache lookups are empty', async () => {
    const f = setup();
    const scanner = { runId: 123, attempt: 1, head: newHead, evidencePath: '/registered/scanner' };
    f.job.mergeScannerRetry = scanner;
    const run = f.engine.agents.run;
    f.engine.agents.run = async (...args) => {
        const result = await run(...args);
        f.job.mergeScannerRetry = { ...scanner, runId: 124 };
        return result;
    };
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, () => []));
    await expect(reconcile()).rejects.toThrow('log-cache scope changed');
    expect(f.store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all()).toHaveLength(1);
    await expect(reconcile()).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed');
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    f.job.mergeScannerRetry = scanner;
    await expect(reconcile()).resolves.toBe(true);
    expect(f.runs()).toBe(1);
});

test.each(['opaque worker shell','prospective refusal','prelaunch executable refusal','missing archive','archive removed after audit','changed archive','zero calls','unpaired output'])('reconciles %s under the original assignment and full native audit', async mode => {
    const f = setup(), owner = {project:f.store.project.id,repository:f.store.project.repository,job:f.job.id,merge:newHead,
        run:123,attempt:1,invocation:crypto.randomUUID()};
    const paths = logDestination(f.root,owner,true);
    const archive = Buffer.from('synthetic retained archive'), fd = openSync(paths.archive,'wx',0o600);
    let writer: WriteObservation | undefined;
    const observed = observeBinaryWrite(fd,paths.archive,1024,{invocation:owner.invocation,checkDestination:paths.check,completed:r=>{writer=r;}});
    writeSync(fd,archive); observed.wrote(archive); observed.compare(); closeSync(fd); observed.finish(456,true,true,false);
    const prelaunch = mode === 'prelaunch executable refusal';
    const positive = mode !== 'prospective refusal' && !prelaunch;
    const refusal = prelaunch ? 'executable-uncertain' : 'configuration-unavailable';
    const missing = mode === 'missing archive' || mode === 'changed archive';
    const receipt = {version:1, owner, profile:'github.com-raw-attempt-logs-v1',destination:'attempt-logs.zip',
        implicitGhCache:'unobserved',soleWriter:'undetermined',before:'absent',...(positive ? {writer,executable:{name:'gh',sha256:'e'.repeat(64),version:'2.100.0'}} : {}),
        disposition:positive ? 'office-write' as const : 'unknown' as const,reason:positive ? 'observed' : refusal};
    writeFileSync(paths.receipt,JSON.stringify(receipt),{mode:0o600}); if(!positive) rmSync(paths.archive);
    f.job.ciDiagnosticInput={version:1,state:'complete',owner,receiptSha256:digest(receipt),disposition:receipt.disposition};
    f.job.ciDiagnosticAssignment={version:1,at:f.job.ciRecoveryAttemptAt!,inputSha256:digest(f.job.ciDiagnosticInput),claim:f.original.claimId,
        disposition:positive?'excerpts':'gap',reason:positive?'failure-excerpts':refusal};
    const empty = mode === 'zero calls', contradictory = mode === 'unpaired output';
    if (empty || contradictory) {
        const rows = readFileSync(f.nativePath,'utf8').split('\n');
        writeFileSync(f.nativePath, [rows[0], ...(contradictory ? [rows[2]] : []),
            JSON.stringify({type:'event_msg',payload:{type:'task_complete',last_agent_message:'needs-human'}})].join('\n'));
        f.audit.calls = []; f.audit.nativeSha256 = rootArtifact(f.roots.codex,f.nativePath).sha256;
    } else if(positive) {
        // A matching digest on a separate shell ZIP is still no evidence of which process wrote that ZIP.
        writeFileSync(resolve(f.root,'run-log-123-555.zip'),archive);
        const rows = readFileSync(f.nativePath,'utf8').split('\n').map(line=>JSON.parse(line));
        const cmd = JSON.stringify({cmd:'node inspect-project.mjs'}); rows[1].payload.arguments=cmd;
        writeFileSync(f.nativePath,rows.map(r=>JSON.stringify(r)).join('\n'));
        f.audit.calls[0].inputSha256=digest(cmd); f.audit.nativeSha256=rootArtifact(f.roots.codex,f.nativePath).sha256;
    }
    if (mode === 'missing archive') rmSync(paths.archive);
    if (mode === 'changed archive') writeFileSync(paths.archive, Buffer.alloc(archive.length));
    const cacheReader = () => { throw Error('Prospective diagnosis must not read implicit caches'); };
    // The independent model labels this actual shell call read-only. Its evidence never binds
    // the executable or effects of that shell, even when the Office's own input was verified.
    if (!empty && !contradictory) expect(f.audit.calls[0].classification).toBe('read-only');
    const reader = f.engine.agents.run;
    const stages: (string | undefined)[] = [];
    f.engine.agents.run = async (role, prompt, schema, options) => {
        stages.push(options?.stage);
        if ((missing || empty || prelaunch) && options?.stage === 'ci-recovery') {
            expect(options.readOnly).toBe(true);
            expect(prompt).toContain('READ-BACK ONLY');
            if (missing) expect(prompt).toContain('The retained workflow-log excerpts are unavailable (missing-archive-evidence).');
            if (prelaunch) expect(prompt).toContain('Office capture refused its executable before either GitHub CLI launch');
            expect(prompt).toContain('Do not fetch workflow logs again');
            return { outcome: 'needs-human', issue: 0, summary: 'fixture provider read-back', receipts: [] } as any;
        }
        const reason = missing ? 'missing-archive-evidence' : positive ? 'observed' : refusal;
        expect(prompt).toContain(`"observed":"${reason}"`);
        if (prelaunch) expect(prompt).toContain('"captureLaunch":"not-started"');
        if (missing) expect(prompt).toContain('"excerptEvidenceMissing":true');
        expect(prompt).toContain('cannot classify any original worker call');
        expectOfficeCheckpointPrompt(prompt);
        return reader(role,prompt,schema,options);
    };
    if (missing || empty || contradictory || prelaunch) {
        const offline = completion.offlineNativeEvidence;
        vi.spyOn(completion, 'offlineNativeEvidence').mockImplementation((store, work, cwd, _roots, outputs, allowEmpty) => offline(store, work, cwd, f.roots, outputs, allowEmpty));
        f.delivery.verifyPR = async () => ({ ...f.pr, merged_at: '2026-11-09T01:00:00Z', merge_commit_sha: newHead });
        if (prelaunch) {
            const { failure, page } = mergeRetry(f);
            failure.conclusion = 'cancelled';
            page.workflow_runs = [failure];
        }
        const marker = f.job.ciRecoveryAttemptAt;
        await expect(claimedDelivery(f.store, f.job, () => f.delivery.recoverMergeCI(f.job))).rejects.toThrow(contradictory ? 'paired offline' : 'fixture provider read-back');
        expect(stages).toEqual(contradictory ? [] : ['ci-recovery-original-readback', 'ci-recovery']);
        expect(f.job.ciRecoveryAttemptAt).toBe(marker);
        expect(otherCalls(f.calls)).toEqual([]);
    } else {
        const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, cacheReader));
        await expect(reconcile()).resolves.toBe(false);
        if (mode === 'archive removed after audit') {
            rmSync(paths.archive);
            await expect(reconcile()).resolves.toBe(false);
            rmSync(paths.receipt);
            await expect(reconcile()).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed');
        }
    }
    expect(f.runs()).toBe(contradictory ? 0 : 1);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
});


function refusedCapture(mode: string) {
    const f = setup();
    const owner = { project: f.store.project.id, repository: f.store.project.repository, job: f.job.id,
        merge: newHead, run: 123, attempt: 1, invocation: crypto.randomUUID() };
    const paths = logDestination(f.root, owner, true);
    const reason = mode === 'unconfirmed capture' ? 'configuration-unavailable' : 'executable-uncertain';
    const receipt = { version: 1, owner, profile: 'github.com-raw-attempt-logs-v1', destination: 'attempt-logs.zip',
        implicitGhCache: 'unobserved', soleWriter: 'undetermined', before: 'absent', disposition: 'unknown' as const, reason };
    writeFileSync(paths.receipt, JSON.stringify(receipt), { mode: 0o600 });
    f.job.ciDiagnosticInput = { version: 1, state: 'complete', owner,
        receiptSha256: digest(receipt), disposition: receipt.disposition };
    f.job.ciDiagnosticAssignment = { version: 1, at: f.job.ciRecoveryAttemptAt!, inputSha256: digest(f.job.ciDiagnosticInput),
        claim: f.original.claimId, disposition: 'gap', reason };
    return { ...f, paths };
}

test.each(['unchanged', 'changed diagnostic input'])('reuses the original audit after a retry becomes successful with %s evidence', async mode => {
    const f = refusedCapture(mode), { current, failure, page } = mergeRetry(f);
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    page.workflow_runs = [failure];
    await expect(reconcile()).resolves.toBe(false);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    const reader = f.store.state.workLog!.find(w => w.stage === 'ci-recovery-original-readback')!;
    page.workflow_runs = [current];
    if (mode === 'changed diagnostic input') {
        writeFileSync(f.paths.archive, 'late archive');
        await expect(reconcile()).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed');
        expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    } else {
        await expect(reconcile()).resolves.toBe('verified-retry');
        expect(f.job.ciRecoveryNoWriteProof?.readerWorkerId).toBe(reader.id);
    }
    expect(f.runs()).toBe(1);
});

test.each(['valid', 'archive', 'paused', 'bad digest', 'changed retry'])('ordinary recovery with %s proof', async mode => {
    const f = refusedCapture(mode), { current, failure, pr, calls: retryReads } = mergeRetry(f);
    const offline = completion.offlineNativeEvidence;
    vi.spyOn(completion, 'offlineNativeEvidence').mockImplementation((store, work, cwd, _roots, outputs, allowEmpty) =>
        offline(store, work, cwd, f.roots, outputs, allowEmpty));
    if (mode === 'bad digest') f.audit.calls[0].inputSha256 = '1'.repeat(64);
    let reads = 0;
    f.delivery.verifyPR = async () => {
        if (++reads === 2) {
            if (mode === 'archive') writeFileSync(f.paths.archive, 'late');
            if (mode === 'paused') f.store.state.paused = true;
        }
        return pr;
    };
    const recover = () => claimedDelivery(f.store, f.job, () => f.delivery.recoverMergeCI(f.job));
    if (mode === 'valid' || mode === 'changed retry') {
        await recover();
        expect(f.job).toMatchObject({ stage: 'closeout', status: 'queued' });
        const saved = f.job.ciRecoveryNoWriteProof!;
        expect(JSON.parse(readFileSync(saved.evidencePath, 'utf8'))).toMatchObject({ audit: f.audit, retry: { failure } });
        if (mode === 'changed retry') current.updated_at = '2026-11-09T06:00:00Z';
        const close = () => claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job));
        if (mode === 'changed retry') await expect(close()).rejects.toThrow('Saved CI retry');
        else await expect(close()).resolves.toContain('succeeded on retry');
        const repeat = claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
        await expect(repeat).rejects.toThrow(); // Never admit another transition from closeout.
        f.job.stage = 'ci-recovery';
        if (mode === 'changed retry') await expect(recover()).rejects.toThrow('Saved CI retry');
        else await recover();
        expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
        if (mode === 'valid') {
            delete f.job.ciDiagnosticAssignment;
            delete f.job.ciDiagnosticInput;
            const readsBeforeCloseout = retryReads.length;
            await expect(close()).rejects.toThrow('original diagnostic bindings');
            expect(retryReads).toHaveLength(readsBeforeCloseout);
        }
    } else {
        await expect(recover()).rejects.toThrow();
        expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
        expect(f.job.stage).toBe('ci-recovery');
    }
    expect(f.runs()).toBe(1);
    expect(otherCalls(f.calls)).toEqual([]);
});

test.each(['valid', 'unconfirmed capture', 'external call'])('reads a retained publisher audit with %s evidence', async mode => {
    const f = refusedCapture(mode);
    if (mode === 'external call') f.audit.calls[0].classification = 'external';
    const reader = f.putWorker('ci-recovery-original-readback', true, f.audit);
    f.job.ciPublisherRecovery = { head: f.job.head, merge: newHead, request: { failedRun: 123, failedAttempt: 1,
        successorRun: 124, successorAttempt: 1, version: '1.0.0', auditWorker: reader.id } };
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    if (mode === 'valid') {
        await expect(reconcile()).resolves.toBe(true);
        expect(f.job.ciRecoveryNoWriteProof?.readerWorkerId).toBe(reader.id);
        f.job.stage = 'closeout';
        const close = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots, undefined, 'closeout'));
        await expect(close()).resolves.toBe(true);
        replaceWorkerResult(f.root, reader, { ...f.audit, summary: 'Changed reader evidence' });
        await expect(close()).rejects.toThrow('audit evidence changed');
    } else if (mode === 'unconfirmed capture') {
        await expect(reconcile()).rejects.toThrow('verified pre-launch capture refusal');
        expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    } else {
        await expect(reconcile()).resolves.toBe(false);
        expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    }
    expect(f.runs()).toBe(0);
    expect(otherCalls(f.calls)).toHaveLength(0);
});

test('publisher recovery requires the selected reader’s retained input binding', async () => {
    const f = refusedCapture('valid'), { failure, page } = mergeRetry(f);
    page.workflow_runs = [failure];
    const reconcile = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    await expect(reconcile()).resolves.toBe(false);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    const reader = f.store.state.workLog!.find(w => w.stage === 'ci-recovery-original-readback')!;
    f.job.ciPublisherRecovery = { head: f.job.head, merge: newHead, request: { failedRun: 123, failedAttempt: 1,
        successorRun: 124, successorAttempt: 1, version: '1.0.0', auditWorker: reader.id } };
    const original = JSON.parse(readFileSync(resolve(f.root, 'sessions', f.original.id, 'result.json'), 'utf8')).result;
    replaceWorkerResult(f.root, f.original, { ...original, summary: 'Changed original diagnosis' });
    await expect(reconcile()).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed');
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    replaceWorkerResult(f.root, f.original, original);
    await expect(reconcile()).resolves.toBe(true);
    expect(f.job.ciRecoveryNoWriteProof?.readerWorkerId).toBe(reader.id);
    expect(f.runs()).toBe(1);
});

test.each(['valid', 'script changed', 'input changed', 'invalid audit'])('script retry with %s at closeout', async mode => {
    const f = refusedCapture('valid'), retry = qualityScript(f);
    const offline = completion.offlineNativeEvidence;
    vi.spyOn(completion, 'offlineNativeEvidence').mockImplementation((store, work, cwd, _roots, outputs, allowEmpty) =>
        offline(store, work, cwd, f.roots, outputs, allowEmpty));
    if (mode === 'invalid audit') f.audit.calls[0].inputSha256 = '1'.repeat(64);
    const recover = () => claimedDelivery(f.store, f.job, () => f.delivery.recoverMergeCI(f.job));
    if (mode === 'invalid audit') {
        await expect(recover()).rejects.toThrow();
        expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
        expect(f.job.stage).toBe('ci-recovery');
    } else {
        await recover();
        expect(f.job).toMatchObject({ stage: 'closeout', status: 'queued' });
        const saved = structuredClone(f.job.ciRecoveryNoWriteProof!);
        expect(JSON.parse(readFileSync(saved.evidencePath, 'utf8'))).toMatchObject({
            audit: f.audit, retry: { failure: retry.failure, publication: { scriptBlob: retry.script.sha } },
        });
        if (mode === 'script changed') retry.update(retry.script, 'set -eu\ntest -f package.json');
        if (mode === 'input changed') retry.files[2].sha = 'e'.repeat(40);
        const close = () => claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job));
        if (mode === 'valid') await expect(close()).resolves.toContain('succeeded on retry');
        else await expect(close()).rejects.toThrow('Saved CI retry');
        f.job.stage = 'ci-recovery';
        if (mode === 'valid') await recover();
        else await expect(recover()).rejects.toThrow('Saved CI retry');
        expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    }
    expect(f.runs()).toBe(1);
    expect(otherCalls(f.calls)).toEqual([]);
});
