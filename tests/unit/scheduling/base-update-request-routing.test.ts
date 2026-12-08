import { afterEach, expect, test, vi } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { GitHubDelivery } from '../../../server/delivery/pipeline/github-delivery';
const route=vi.hoisted(()=>({board:false,seen:[] as string[]}));
vi.mock('../../../server/delivery/recovery/board-preflight',async original=>({...await original<typeof import('../../../server/delivery/recovery/board-preflight')>(),reconcileBoardPreflight:async()=>{route.seen.push('board');return route.board;}}));
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});
test.each(['board','fallback'])('base-update %s route preserves mutual exclusion',async target=>{
    const f=fakeGitHub(),job=f.candidate({existingPR:true,pr:156,status:'interrupted',stage:'update-base'});
    route.board=target==='board';route.seen=[];
    const fallback=vi.spyOn(GitHubDelivery.prototype,'reconcileBaseUpdate').mockImplementation(async()=>{route.seen.push('fallback');});
    const request=enqueueRequest(f.store,'reconcile-base-update',job.key,'original-worker');
    await executeRequest(f.store,f.engine,{} as any,request);
    expect(route.seen).toEqual(target==='board'?['board']:['board','fallback']);
    if(target==='board')expect(fallback).not.toHaveBeenCalled();else expect(fallback).toHaveBeenCalledExactlyOnceWith(job.key);
    expect(request.status).toBe('completed');expect(f.state.calls).toEqual([]);
});
