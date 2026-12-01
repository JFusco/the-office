import { afterEach, expect, test } from 'vitest';
import { closingPull } from '../../../../../server/delivery/recovery/owner-completion/closing-pull';
import { settledWrites } from '../../../../../server/delivery/recovery/owner-completion/settled-writes';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test('the original parked board move and comment both require their own verified receipts', async () => {
    const {f,job,work} = closedImplementation(), pull = (await closingPull(f.delivery,job))!;
    const route = {project:'board',item:'item',field:'status',source:'doing',block:'block'};
    job.stoppedCard = {id:'card',stop:stoppedAt(job),stage:'implement',phase:'commented',repository:f.store.project.repository,reason:job.detail,route};
    const base = {work:{projectId:f.store.project.id,kind:'delivery' as const,id:job.id},attemptId:job.id,
        authorization:'office-harness' as const,expectedState:{},status:'verified' as const,createdAt:work.startedAt,
        dispatchedAt:work.startedAt,verifiedAt:work.endedAt,error:'',elapsedMs:null};
    const id = 'harness:' + job.id + ':stopped-card:card:';
    f.store.putEffect({...base,id:id + 'block',operation:'github-project-status',target:'board:item',
        payload:{project:'board',item:'item',field:'status',option:'block'},receipt:{item:'item',option:'block',revision:'1'}});
    const comment = {...base,id:id + 'comment',operation:'github-issue-comment',target:pull.issue,
        payload:{},receipt:{id:33,url:pull.issue + '#issuecomment-33'}};
    f.store.putEffect(comment);
    expect(settledWrites(f.store,job,pull,[])).toHaveLength(2);
    f.store.putEffect({...comment,receipt:null});
    expect(() => settledWrites(f.store,job,pull,[])).toThrow('stopped card');
});
