import { afterEach, expect, test, vi } from 'vitest';
import { fixture } from './fixture';
import { deliveryReads } from '../../../../../server/delivery/recovery/cache-disposition/delivered';
import { command } from '../../../../../server/workers/process';
import { GitHubCalls } from '../../../../../server/github/github-calls';

afterEach(() => vi.restoreAllMocks());

test.each(['reopened','wrong merge','wrong option','duplicate card','partial fields'] as const)('refuses external delivery with %s',async reason => {
    const {f,apply,responses:r,approve} = await fixture(); approve();
    if (reason === 'reopened') r.issue.state = 'open';
    if (reason === 'wrong merge') r.pull.merge_commit_sha = '0'.repeat(40);
    if (reason === 'wrong option') r.card.node.fieldValues.nodes[0].optionId = 'ready';
    if (reason === 'duplicate card') r.items.node.items.nodes.push(r.items.node.items.nodes[0]);
    if (reason === 'partial fields') r.fields.user.projectV2.fields.pageInfo.hasNextPage = true;
    await expect(apply()).rejects.toThrow(); expect(f.store.state.workflowCacheDisposition).toBeUndefined();
});

test('one deadline caps actual dispatches and discards late board evidence', async () => {
    const {f,execute} = await fixture(); let t = 0;
    const observed:number[] = [];
    const read = deliveryReads(f.store,async (program,args,opts) => {
        observed.push(opts!.timeout!); expect(opts!.probeGitHubQuota).toBe(false);
        const result = await execute(program,args,opts);
        if (observed.length === 2) t = 89_980;
        if (observed.length === 3) t = 90_001;
        return result;
    }, () => t);
    await expect(read(f.job.mergeCommit!)).rejects.toThrow('deadline');
    expect(observed).toEqual([15_000,15_000,20]);
});

test('the metered board refusal performs no auxiliary quota probe or further read', async () => {
    const {f,execute} = await fixture(); const calls:string[][] = [];
    const meter = new GitHubCalls(async (program,args,opts) => {
        calls.push(args);
        if (args[1] === 'graphql') throw new Error('gh: API rate limit exceeded (HTTP 403)');
        return execute(program,args,opts);
    });
    await expect(meter.bind(() => deliveryReads(f.store,command)(f.job.mergeCommit!))).rejects.toThrow();
    expect(calls.map(a => a[1] === 'graphql' ? 'board' : a[5])).toEqual(['repos/JFusco/accessibility-standards/issues/39','repos/JFusco/accessibility-standards/pulls/37','board']);
});
