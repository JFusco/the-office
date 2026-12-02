import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { expect,test } from 'vitest';
import { captureWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/capture';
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
    if (kind === 'preexisting') expect(readFileSync(paths.archive,'utf8')).toBe('existing');
});
