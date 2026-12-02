import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, renameSync, rmdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { expect,test } from 'vitest';
import { captureWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/capture';
import { inspectWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/inspect';
import { logDestination } from '../../../../../server/delivery/repairs/workflow-log/destination';
import { logFixture } from './fixture';

test.each(['preexisting','config drift','binary drift','replaceable ancestry','scoped override','missing observation','provider refusal'])('records %s without an affirmative attribution', async kind => {
    const f = logFixture(), paths = logDestination(f.root,f.owner,true);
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
    const f = logFixture(), paths = logDestination(f.root, f.owner, true);
    f.events.afterVersion = () => writeFileSync(paths.archive, 'competing bytes', { flag: 'wx', mode: 0o600 });
    const ref = await captureWorkflowLog(f.delivery, f.owner);
    expect(ref).toMatchObject({ state: 'complete', disposition: 'unknown' });
    const receipt = f.receipt(f.owner);
    expect(receipt).toMatchObject({ before: 'absent', disposition: 'unknown', reason: 'destination-create-collision' });
    expect(receipt.writer).toBeUndefined();
    expect(readFileSync(paths.archive, 'utf8')).toBe('competing bytes');
    expect(f.gets).toEqual([]);
});

test.skipIf(process.platform !== 'darwin')('refuses an inherited ACL before writing logs and reads a private receipt', async () => {
    const f = logFixture();
    f.job.ciDiagnosticInput = await captureWorkflowLog(f.delivery, f.owner);
    expect(inspectWorkflowLog(f.store, f.job)).toEqual({ reason: 'observed', bytes: f.archive });
    const owner = { ...f.owner, invocation: crypto.randomUUID() };
    const paths = logDestination(f.root, owner, true);
    const dir = dirname(paths.archive), parent = dirname(dir), probe = join(dir, 'acl-probe');
    rmdirSync(dir);
    execFileSync('/bin/chmod', ['+a', 'group:everyone allow read,execute,file_inherit,directory_inherit', parent], { timeout: 2000 });
    mkdirSync(dir, { mode: 0o700 });
    writeFileSync(probe, '', { mode: 0o600 });
    expect(lstatSync(dir).mode & 0o777).toBe(0o700);
    expect(lstatSync(probe).mode & 0o777).toBe(0o600);
    for (const path of [dir, probe])
        expect(execFileSync('/bin/ls', ['-lde', path], { encoding: 'utf8', timeout: 2000 })).toContain('inherited allow');
    await expect(captureWorkflowLog(f.delivery, owner)).rejects.toThrow('Unsafe workflow-log directory ACL');
    expect(f.gets).toHaveLength(1);
    expect(existsSync(paths.archive)).toBe(false);
    expect(existsSync(paths.receipt)).toBe(false);
});
