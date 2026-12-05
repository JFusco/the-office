import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect,test } from 'vitest';
import { Store } from '../../../../../server/store/store';
import { digest, sha } from '../../../../../server/store/readback-evidence';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { Engine } from '../../../../../server/scheduling/engine';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { captureWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/capture';
import { inspectWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/inspect';
import { logDestination } from '../../../../../server/delivery/repairs/workflow-log/destination';
import { logFixture } from './fixture';

test.each(['reserved','archive','receipt','referenced','later attempt','PM marker'])('reopens the owning store at the %s boundary without adopting or repeating a read',async boundary => {
    const f = logFixture();
    if (boundary === 'PM marker') {
        await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    } else {
        const paths = logDestination(f.root, f.owner, true);
        f.job.ciDiagnosticInput = { version: 1, state: 'reserved', owner: f.owner };
        if (boundary === 'archive') writeFileSync(paths.archive, f.archive, { mode: 0o600 });
        if (['receipt', 'referenced', 'later attempt'].includes(boundary)) {
            const ref = await captureWorkflowLog(f.delivery, f.owner);
            if (boundary !== 'receipt') f.job.ciDiagnosticInput = ref;
        }
    }
    const reference = structuredClone(f.job.ciDiagnosticInput);
    const assignment = structuredClone(f.job.ciDiagnosticAssignment);
    const marker = f.job.ciRecoveryAttemptAt;
    const getCount = f.gets.length, promptCount = f.prompts.length;
    expect(getCount).toBe(['reserved', 'archive'].includes(boundary) ? 0 : 1);
    f.store.save();
    const db = join(f.root,'reopened.sqlite');
    f.store.db.prepare('VACUUM INTO ?').run(db);
    const reopened = new Store(db,f.store.project,f.root);
    try {
        const engine = new Engine(reopened);
        engine.agents.run = f.engine.agents.run;
        const delivery = new GitHubDelivery(reopened, engine, f.delivery.execute);
        const job = delivery.jobs.find(j => j.id === f.job.id)!;
        delivery.api = f.delivery.api;
        delivery.verifyPR = f.delivery.verifyPR;
        if (boundary === 'later attempt') f.run.run_attempt = 2;
        const input = inspectWorkflowLog(reopened,job);
        expect(input.reason).toBe(reference?.state === 'complete' ? 'observed' : 'incomplete-reservation');
        await expect(claimedDelivery(reopened, job, () => delivery.recoverMergeCI(job))).rejects.toThrow('fixture diagnosis');
        expect(job.ciDiagnosticInput).toEqual(reference);
        expect(f.gets).toHaveLength(getCount);
        expect(f.prompts).toHaveLength(promptCount + 1);
        const prompt = f.prompts[promptCount];
        if (boundary === 'PM marker') {
            expect(marker).toBeTruthy();
            expect(f.readOnly[promptCount]).toBe(true);
            expect(prompt).toContain('READ-BACK ONLY');
            expect(job.ciRecoveryAttemptAt).toBe(marker);
            expect(job.ciDiagnosticAssignment).toEqual(assignment);
        } else {
            expect(f.readOnly[promptCount]).toBe(false);
            const reason = boundary === 'referenced' ? 'failure-excerpts' : boundary === 'later attempt' ? 'stale-attempt' : 'incomplete-reservation';
            expect(job.ciDiagnosticAssignment).toMatchObject({ at: job.ciRecoveryAttemptAt, inputSha256: digest(reference),
                reason, disposition: boundary === 'referenced' ? 'excerpts' : 'gap' });
            expect(prompt).toContain(reason);
            expect(prompt.includes('Unique failed-step line from ZIP')).toBe(boundary === 'referenced');
        }
    } finally { reopened.close(); }
});

test.each(['replacement', 'nonzero exit'])('compares retained named evidence without reinterpreting %s', async scenario => {
    const f = logFixture();
    const paths = logDestination(f.root, f.owner, true);
    if (scenario === 'replacement') f.events.beforeCompare = path => {
        renameSync(path, path + '.original');
        writeFileSync(path, 'replacement', { mode: 0o600 });
    };
    else f.events.getFailed = true;
    const ref = await captureWorkflowLog(f.delivery, f.owner);
    if (ref.state !== 'complete') throw new Error('Expected a terminal receipt');
    f.job.ciDiagnosticInput = ref;
    const reason = scenario === 'replacement' ? 'conflicting-identity' : 'command-failed';
    const receipt = f.receipt(f.owner);
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason });
    if (scenario === 'replacement') {
        expect(receipt.writer.named.identity.ino).not.toBe(receipt.writer.final.ino);
        rmSync(paths.archive);
    } else {
        expect(receipt.writer.named.sha256).toBe(receipt.writer.sha256);
        writeFileSync(paths.archive, Buffer.alloc(f.archive.length));
    }
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason, drift: 'retained-writer-evidence-differs' });
    delete receipt.writer.named;
    const legacy = JSON.stringify(receipt);
    writeFileSync(paths.receipt, legacy);
    ref.receiptSha256 = sha(legacy);
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason });
    expect(f.gets).toHaveLength(1);
});

test.each(['missing','changed','swapped','refusal'])('inspects %s archive/receipt evidence locally according to disposition', async scenario => {
    const f = logFixture(), paths = logDestination(f.root,f.owner,true);
    if(scenario === 'refusal') f.delivery.execute = async () => { throw new Error('synthetic failure'); };
    const ref = await captureWorkflowLog(f.delivery,f.owner);
    if(ref.state !== 'complete') throw Error();
    f.job.ciDiagnosticInput = ref;
    if(scenario === 'missing') rmSync(paths.archive);
    if(scenario === 'changed') writeFileSync(paths.archive,Buffer.alloc(f.archive.length));
    if(scenario === 'swapped') {
        const other = await captureWorkflowLog(f.delivery,{...f.owner,invocation:crypto.randomUUID()});
        if(other.state !== 'complete') throw Error();
        const bytes = readFileSync(logDestination(f.root,other.owner).receipt,'utf8');
        writeFileSync(paths.receipt,bytes); ref.receiptSha256 = sha(bytes);
    }
    const count = f.gets.length;
    expect(inspectWorkflowLog(f.store,f.job).reason).toBe(scenario === 'refusal' ? 'command-failed' : scenario === 'swapped' ? 'receipt-mismatch' : 'missing-archive-evidence');
    expect(f.gets).toHaveLength(count);
});

test.each(['none', 'changed receipt', 'archive', 'archive symlink'])('reads back a prelaunch refusal with %s', async change => {
    const f = logFixture();
    f.events.writableAncestor = true;
    f.delivery.execute = async () => { throw new Error('The executable must never launch'); };
    const ref = await captureWorkflowLog(f.delivery, f.owner);
    expect(ref).toMatchObject({ state: 'complete', disposition: 'unknown' });
    f.job.ciDiagnosticInput = ref;
    const paths = logDestination(f.root, f.owner);
    if (change === 'changed receipt') writeFileSync(paths.receipt, readFileSync(paths.receipt, 'utf8') + '\n');
    if (change === 'archive') writeFileSync(paths.archive, 'unexpected', { mode: 0o600 });
    if (change === 'archive symlink') symlinkSync(join(f.root, 'absent'), paths.archive);
    const expected = change === 'none' ? { reason: 'executable-uncertain', captureLaunch: 'not-started' } :
        change === 'changed receipt' ? { reason: 'missing-receipt-evidence' } :
        { reason: 'executable-uncertain', drift: 'archive-present-after-refusal' };
    expect(inspectWorkflowLog(f.store, f.job)).toEqual(expected);
    expect(f.gets).toEqual([]);
});

test('an executable profile that changes after the version launch retains its refusal without a prelaunch fact', async () => {
    const f = logFixture();
    f.events.afterVersion = () => { f.events.writableAncestor = true; };
    f.job.ciDiagnosticInput = await captureWorkflowLog(f.delivery, f.owner);
    expect(f.receipt(f.owner).executable).toBeDefined();
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason: 'executable-uncertain' });
});

test.skipIf(process.platform !== 'darwin').each(['archive', 'receipt'] as const)('rejects a retained %s with an ACL grant despite private mode bits', async artifact => {
    const f = logFixture();
    f.job.ciDiagnosticInput = await captureWorkflowLog(f.delivery, f.owner);
    expect(inspectWorkflowLog(f.store, f.job).reason).toBe('observed');
    const path = logDestination(f.root, f.owner)[artifact];
    execFileSync('/bin/chmod', ['+a', 'group:everyone allow read', path], { timeout: 2000 });
    expect(lstatSync(path).mode & 0o777).toBe(0o600);
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason: `missing-${artifact}-evidence` });
    expect(f.gets).toHaveLength(1);
});
