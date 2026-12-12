import { execFileSync } from 'node:child_process';
import { fstatSync, lstatSync, readdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { Engine } from '../../../../../server/scheduling/engine';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { instructionRead } from '../../../../fixtures/ci-repair';
import { Store } from '../../../../../server/store/store';
import { digest } from '../../../../../server/store/readback-evidence';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { expect,test,vi } from 'vitest';
import { captureWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/capture';
import { inspectWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/inspect';
import * as destination from '../../../../../server/delivery/repairs/workflow-log/destination';
import * as acl from '../../../../../server/delivery/repairs/workflow-log/executable-acl';
import { logFixture } from './fixture';

test.each(['preexisting','config drift','binary drift','replaceable ancestry','scoped override','missing observation','provider refusal'])('records %s without an affirmative attribution', async kind => {
    const f = logFixture(), paths = destination.logDestination(f.root,f.owner,true);
    if (kind === 'preexisting') writeFileSync(paths.archive,'existing');
    if (kind === 'config drift') f.events.afterVersion = () => writeFileSync(f.config,'version: 1\nchanged: true\n');
    if (kind === 'binary drift') f.events.afterVersion = () => { renameSync(f.binary,f.binary+'.old'); writeFileSync(f.binary,'replaced',{mode:0o500}); };
    if (kind === 'replaceable ancestry') f.events.afterVersion = () => { f.events.writableAncestor = true; };
    if (kind === 'scoped override') f.events.beforeLaunch = (_cmd, env) => { env.GH_HOST = 'elsewhere.invalid'; };
    if (kind === 'missing observation') f.delivery.execute = async () => 'gh version 2.100.0';
    if (kind === 'provider refusal') f.delivery.execute = async (_p,_a,o) => { o?.onGitHubRefusal?.('private refusal fixture'); throw Error('private refusal fixture'); };
    const record = await captureWorkflowLog(f.delivery,f.owner), receipt = f.receipt(f.owner);
    expect(record).toMatchObject({state:'complete',disposition:'unknown'});
    expect(receipt.reason).toBe(({ preexisting:'destination-pre-existed', 'config drift':'profile-changed','binary drift':'executable-uncertain','replaceable ancestry':'executable-uncertain',
        'scoped override':'profile-changed','missing observation':'observation-incomplete','provider refusal':'provider-refused' })[kind]);
    expect(f.gets).toEqual([]);
    const raw = readFileSync(paths.receipt,'utf8');
    for(const secret of ['PRIVATE_FIXTURE','private refusal fixture',f.root,'Unique failed-step line from ZIP']) expect(raw).not.toContain(secret);
    if (kind === 'preexisting') {
        expect(receipt.before).toBe('present');
        expect(readFileSync(paths.archive,'utf8')).toBe('existing');
    }
});

test('a later exclusive-create collision preserves the initial absence and the competing bytes', async () => {
    const f = logFixture(), paths = destination.logDestination(f.root, f.owner, true);
    f.events.afterVersion = () => writeFileSync(paths.archive, 'competing bytes', { flag: 'wx', mode: 0o600 });
    const ref = await captureWorkflowLog(f.delivery, f.owner);
    expect(ref).toMatchObject({ state: 'complete', disposition: 'unknown' });
    const receipt = f.receipt(f.owner);
    expect(receipt).toMatchObject({ before: 'absent', disposition: 'unknown', reason: 'destination-create-collision' });
    expect(receipt.writer).toBeUndefined();
    expect(readFileSync(paths.archive, 'utf8')).toBe('competing bytes');
    expect(f.gets).toEqual([]);
});

test.skipIf(process.platform !== 'darwin')('retains a pre-dispatch inherited ACL refusal for the current PM and after reopening', async () => {
    const f = logFixture(), parent = f.artifactRoot;
    // Prove the refusal came from the inherited ACL despite the new invocation directory's private mode.
    execFileSync('/bin/chmod', ['+a', 'group:everyone allow read,execute,file_inherit,directory_inherit', parent], { timeout: 2000 });
    let claim: string | undefined;
    const runPM = f.engine.agents.run;
    f.engine.agents.run = async (role, prompt, schema, options) => {
        claim = currentAssignment()?.claim.id;
        return runPM(role, prompt, schema, options);
    };
    const execute = vi.spyOn(f.delivery, 'execute');
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    const ref = f.job.ciDiagnosticInput;
    if (ref?.state !== 'refused') throw new Error('Expected the reservation to record the privacy refusal');
    expect(ref.owner).toEqual({ ...f.owner, invocation: expect.stringMatching(/^[0-9a-f-]{36}$/) });
    expect(ref.reason).toBe('unsafe-destination');
    const dir = join(parent, 'workflow-log-' + ref.owner.invocation);
    expect(lstatSync(dir).mode & 0o777).toBe(0o700);
    expect(execFileSync('/bin/ls', ['-lde', dir], { encoding: 'utf8', timeout: 2000 })).toContain('inherited allow');
    expect(readdirSync(dir)).toEqual([]);
    expect(execute.mock.calls.filter(([bin, args]) => !instructionRead({ bin, args }))).toEqual([]); expect(f.gets).toEqual([]);
    expect(f.prompts).toHaveLength(1); expect(f.prompts[0]).toContain('gap, unsafe-destination');
    expect(claim).toBeTruthy();
    expect(f.job.ciDiagnosticAssignment).toMatchObject({ claim, at: f.job.ciRecoveryAttemptAt,
        disposition: 'gap', reason: 'unsafe-destination', inputSha256: digest(ref) });
    const db = join(f.root,'refused.sqlite');
    f.store.db.prepare('VACUUM INTO ?').run(db);
    const reopened = new Store(db,f.store.project,f.root);
    try {
        const job = reopened.state.coordination?.jobs?.find(j => j.id === f.job.id);
        if (!job) throw new Error('Expected the original diagnosis after reopening');
        expect(job.ciDiagnosticInput).toEqual(ref);
        expect(job.ciDiagnosticAssignment).toEqual(f.job.ciDiagnosticAssignment);
        expect(inspectWorkflowLog(reopened,job)).toEqual({reason:'unsafe-destination'});
    } finally { reopened.close(); }
});

test.each(['EACCES', 'ETIMEDOUT', 'malformed'] as const)('a %s directory ACL observation leaves the original reservation incomplete after reopening', async failure => {
    const f = logFixture();
    const read = vi.fn((nodes: { path: string }[]) => {
        if (failure === 'malformed') return nodes.map(() => 'not-an-acl-record').join('\n') + '\n';
        throw Object.assign(new Error('fixture ACL reader ' + failure), { code: failure });
    });
    const hasAclGrants = acl.hasAclGrants;
    vi.spyOn(acl, 'hasAclGrants').mockImplementationOnce(nodes => hasAclGrants(nodes, read, 'darwin'));
    const execute = vi.spyOn(f.delivery, 'execute');
    if (failure === 'malformed') await expect(f.recover()).rejects.toThrow('Invalid system ACL observation');
    else await expect(f.recover()).rejects.toMatchObject({ code: failure });

    const ref = f.job.ciDiagnosticInput;
    if (ref?.state !== 'reserved') throw new Error('Expected an incomplete reservation');
    const dir = join(f.artifactRoot, 'workflow-log-' + ref.owner.invocation);
    const { dev, ino, mode } = lstatSync(dir);
    expect(mode & 0o777).toBe(0o700);
    expect(read).toHaveBeenCalledWith(expect.arrayContaining([{ path: realpathSync(dir), dev, ino }]));
    expect(readdirSync(dir)).toEqual([]);
    expect(execute.mock.calls.filter(([bin, args]) => !instructionRead({ bin, args }))).toEqual([]);
    expect(f.gets).toEqual([]);
    expect(f.prompts).toEqual([]);
    expect(f.job.ciRecoveryAttemptAt).toBeUndefined();
    expect(f.job.ciDiagnosticAssignment).toBeUndefined();

    const db = join(f.root, 'incomplete.sqlite');
    f.store.db.prepare('VACUUM INTO ?').run(db);
    const reopened = new Store(db, f.store.project, f.root);
    try {
        const job = reopened.state.coordination?.jobs?.find(j => j.id === f.job.id);
        if (!job) throw new Error('Expected the original reservation after reopening');
        expect(job.ciDiagnosticInput).toEqual(ref);
        expect(inspectWorkflowLog(reopened, job)).toEqual({ reason: 'incomplete-reservation' });
        expect(job.ciRecoveryAttemptAt).toBeUndefined();
        expect(job.ciDiagnosticAssignment).toBeUndefined();
    } finally { reopened.close(); }
});

test.each(['before GET', 'directory during compare', 'archive during compare'] as const)(
    'a single ACL timeout %s survives cleanup and later authorized recovery uses only a gap', async point => {
        const f = logFixture();
        const hasAclGrants = acl.hasAclGrants;
        const expectedGets = point === 'before GET' ? 0 : 1;
        let armed = false, failures = 0, writerFd: number | undefined;
        const read = (nodes: {path: string}[]) => {
            const archive = nodes.some(n => n.path.endsWith('/attempt-logs.zip'));
            if (armed && archive === (point === 'archive during compare')) {
                armed = false; failures++;
                throw Object.assign(new Error('fixture transient ACL timeout'), { code: 'ETIMEDOUT' });
            }
            return nodes.map(() => 'absent').join('\n') + '\n';
        };
        vi.spyOn(acl, 'hasAclGrants').mockImplementation(nodes => hasAclGrants(nodes, read, 'darwin'));
        f.events.afterVersion = () => { armed = point === 'before GET'; };
        f.events.beforeCompare = (_path, fd) => { writerFd = fd; armed = point !== 'before GET'; };
        const execute = vi.spyOn(f.delivery, 'execute');
        await expect(f.recover()).rejects.toMatchObject({code:'ETIMEDOUT'});
        expect(failures).toBe(1);
        expect(execute.mock.calls.filter(([,args]) => args[0] === 'api')).toHaveLength(expectedGets);
        expect(f.gets).toHaveLength(expectedGets);
        if (expectedGets) {
            expect(writerFd).toBeTypeOf('number');
            expect(() => fstatSync(writerFd!)).toThrow(expect.objectContaining({code:'EBADF'}));
        }
        const ref = f.job.ciDiagnosticInput;
        if (ref?.state !== 'reserved') throw new Error('Expected the original incomplete reservation');
        const dir = join(f.artifactRoot, 'workflow-log-' + ref.owner.invocation);
        expect(readdirSync(dir)).toEqual(expectedGets ? ['attempt-logs.zip'] : []);
        if (expectedGets) expect(readFileSync(join(dir, 'attempt-logs.zip'))).toEqual(f.archive);
        expect(f.job.ciRecoveryAttemptAt).toBeUndefined(); expect(f.job.ciDiagnosticAssignment).toBeUndefined();
        expect(f.prompts).toEqual([]);

        const db = join(f.root,'after-timeout.sqlite');
        f.store.db.prepare('VACUUM INTO ?').run(db);
        const reopened = new Store(db, f.store.project, f.root);
        try {
            const engine = new Engine(reopened);
            engine.agents.run = f.engine.agents.run;
            const delivery = new GitHubDelivery(reopened, engine, f.delivery.execute);
            delivery.api = f.delivery.api; delivery.verifyPR = f.delivery.verifyPR;
            const job = delivery.jobs.find(j => j.id === f.job.id)!;
            expect(inspectWorkflowLog(reopened,job)).toEqual({reason:'incomplete-reservation'});
            await expect(claimedDelivery(reopened, job, () => delivery.recoverMergeCI(job))).rejects.toThrow('fixture diagnosis');
            expect(job.ciDiagnosticInput).toEqual(ref);
            expect(job.ciDiagnosticAssignment).toMatchObject({disposition:'gap', reason:'incomplete-reservation', inputSha256:digest(ref)});
            expect(f.prompts).toHaveLength(1); expect(f.prompts[0]).toContain('gap, incomplete-reservation');
            expect(f.prompts[0]).not.toContain('Unique failed-step line from ZIP');
            expect(execute.mock.calls.filter(([,args]) => args[0] === 'api')).toHaveLength(expectedGets);
            expect(f.gets).toHaveLength(expectedGets);
            expect(readdirSync(dir)).toEqual(expectedGets ? ['attempt-logs.zip'] : []);
        } finally { reopened.close(); }
    });

test.each([true, false])('complete privacy observations retain the normal receipt and PM assignment when the GET succeeds=%s', async success => {
    const f = logFixture(); f.events.getFailed = !success;
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    const ref = f.job.ciDiagnosticInput;
    if (ref?.state !== 'complete') throw new Error('Expected a complete receipt');
    expect(f.receipt(ref.owner)).toMatchObject({disposition:success ? 'office-write' : 'unknown', reason:success ? 'observed' : 'command-failed'});
    expect(f.job.ciDiagnosticAssignment).toMatchObject({disposition:success ? 'excerpts' : 'gap',reason:success ? 'failure-excerpts' : 'command-failed'});
    expect(f.gets).toHaveLength(1); expect(f.prompts).toHaveLength(1);
});
