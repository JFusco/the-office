import { vi } from 'vitest';
import { auditFixture, link, merge, repo, runId } from '../workflow-audit/fixture';
import * as policy from '../../../../../server/delivery/recovery/cache-disposition/decision';
import { workerFileDigest } from '../../../../../server/delivery/recovery/cache-disposition/retained';
import { historyInventory } from '../../../../../server/delivery/recovery/cache-disposition/inventory';
import { jobFingerprint } from '../../../../../server/delivery/recovery/cache-disposition/original';
import { endCacheInvestigation } from '../../../../../server/delivery/recovery/cache-disposition/apply';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import type { Execute } from '../../../../../server/delivery/board/project-graphql';

export async function fixture(cacheRuns = [runId]) {
    const f = auditFixture();
    f.store.project.githubProject = { owner:'JFusco', number:11, url:'https://github.com/users/JFusco/projects/11' };
    f.writeNative({cacheLogRuns:cacheRuns});
    const audit = await f.audit();
    const binding = { audit: audit.id, stopAt: f.job.stop!.at, jobDigest: jobFingerprint(f.job),
        inventoryDigest: historyInventory(f.store, f.job), filesDigest: workerFileDigest(f.store, f.job), cacheRuns };
    const approve = () => vi.spyOn(policy, 'approvedDecision').mockReturnValue(binding);
    const body = { action:'end-workflow-cache-investigation', key:'GH-39', workflowDisposition:{ job:f.job.id, audit:audit.id, stopAt:binding.stopAt } };
    const responses = {
        issue:{number:39, html_url:'https://github.com/' + repo + '/issues/39', state:'closed', state_reason:'completed'},
        pull:{number:37, html_url:link, merged:true, merged_at:'2026-11-30T03:33:08Z', state:'closed', merge_commit_sha:merge, base:{ref:'main',repo:{full_name:repo}}},
        fields:{user:{projectV2:{id:'project',fields:{nodes:[{id:'field',name:'Status',options:[{id:'done',name:'Done'}]}],pageInfo:{hasNextPage:false}}}}},
        items:{node:{items:{nodes:[{id:'item',content:{__typename:'Issue',number:39,repository:{nameWithOwner:repo}}}],pageInfo:{hasNextPage:false}}}},
        card:{node:{id:'item',fieldValues:{nodes:[{optionId:'done',field:{id:'field'}}],pageInfo:{hasNextPage:false}}}},
    };
    const execute = vi.fn<Execute>(async (program,args,options) => {
        if (program !== 'gh' || !options?.readOnly || options.probeGitHubQuota !== false) throw new Error('Unexpected provider operation');
        if (args[1] === 'graphql') {
            const {query} = JSON.parse(options.input!);
            if (!query.startsWith('query(')) throw new Error('Only fixed queries are allowed');
            const data = query.includes('fields(first') ? responses.fields : query.includes('items(first') ? responses.items : responses.card;
            return JSON.stringify({data});
        }
        if (args.slice(0,5).join(' ') !== 'api --hostname github.com --method GET') throw new Error('Unexpected command');
        if (args[5] === 'repos/' + repo + '/issues/39') return JSON.stringify(responses.issue);
        if (args[5] === 'repos/' + repo + '/pulls/37') return JSON.stringify(responses.pull);
        throw new Error('Unexpected endpoint');
    });
    const owner = vi.fn(async () => ({ complete:true, fresh:true, ownership:{status:'clear'} }));
    const apply = () => {
        f.engine.implementationOwnership = owner;
        return endCacheInvestigation(new GitHubDelivery(f.store, f.engine, execute), body, 'accessibility-standards', () => false, f.nativeRoots);
    };
    return {f, audit, body, binding, approve, execute, responses, owner, apply};
}
