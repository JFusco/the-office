import { afterEach, expect, test } from 'vitest';
import type { EffectIntent } from '../../../../../src/shared';
import { settledOriginalBoard, settledWrites } from '../../../../../server/delivery/recovery/owner-completion/settled-writes';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation, closedVerdict } from './fixture';

afterEach(cleanupFakes);

test('the original parked board move and comment both require their own verified receipts', () => {
    const {f,job,work} = closedImplementation();
    const route = {project:'board',item:'item',field:'status',source:'doing',block:'block'};
    job.stoppedCard = {id:'card',stop:stoppedAt(job),stage:'implement',phase:'commented',repository:f.store.project.repository,reason:job.detail,route};
    const base = {work:{projectId:f.store.project.id,kind:'delivery' as const,id:job.id},attemptId:job.id,
        authorization:'office-harness' as const,expectedState:{},status:'verified' as const,createdAt:work.startedAt,
        dispatchedAt:work.startedAt,verifiedAt:work.endedAt,error:'',elapsedMs:null};
    const id = 'harness:' + job.id + ':stopped-card:card:';
    f.store.putEffect({...base,id:id + 'block',operation:'github-project-status',target:'board:item',
        payload:{project:'board',item:'item',field:'status',option:'block'},receipt:{item:'item',option:'block',revision:'1'}});
    const comment = {...base,id:id + 'comment',operation:'github-issue-comment',target:f.issueUrl,
        payload:{},receipt:{id:33,url:f.issueUrl + '#issuecomment-33'}};
    f.store.putEffect(comment);
    expect(() => settledOriginalBoard(f.store,job,f.issueUrl)).not.toThrow();
    expect(settledWrites(f.store,job)).toHaveLength(2);
    f.store.putEffect({...comment,receipt:null});
    expect(() => settledOriginalBoard(f.store,job,f.issueUrl)).toThrow('stopped card');
});

function effect(f: ReturnType<typeof closedVerdict>['f'], fields: Partial<EffectIntent>): EffectIntent {
    return { id:'subject', work:{projectId:f.store.project.id,kind:'issue',id:'5'}, attemptId:'other', operation:'github-issue-comment', target:f.issueUrl,
        authorization:'office-harness', payload:{}, expectedState:{}, status:'verified', createdAt:'2026-12-05T19:00:00Z', dispatchedAt:'2026-12-05T19:00:01Z',
        verifiedAt:'2026-12-05T19:00:02Z', receipt:null, error:'', elapsedMs:null, ...fields } as EffectIntent;
}

test('verified writes, a refusal before dispatch and a write read back as never landed are settled', () => {
    const { f, job } = closedVerdict();
    f.store.putEffect(effect(f, { id:'assign', operation:'github-issue-assign' }));
    f.store.putEffect(effect(f, { id:'refused', status:'rejected', dispatchedAt:'' }));
    f.store.putEffect(effect(f, { id:'absent', status:'rejected', notLandedAt:'2026-12-05T19:10:00Z' }));
    f.store.putEffect(effect(f, { id:'unsent-push', operation:'git-push', status:'rejected', dispatchedAt:'' }));
    f.store.putEffect(effect(f, { id:'unsent-rewrite', operation:'ci-commit-messages', status:'rejected', dispatchedAt:'' }));
    expect(settledWrites(f.store, job).map(e => e.id).sort()).toEqual(['absent','assign','refused','unsent-push','unsent-rewrite']);
});

test.each([
    ['an uncertain write', { status:'uncertain' }, 'Missing settled Effect'],
    ['a dispatched refusal', { status:'rejected' }, 'Missing settled Effect'],
    ['a prepared write', { status:'prepared', dispatchedAt:'' }, 'Missing settled Effect'],
    ['a verified push', { operation:'git-push' }, 'Office publication or merge must be accounted for'],
    ['a push read back as never landed', { operation:'git-push', status:'rejected', notLandedAt:'2026-12-05T19:10:00Z' }, 'Office publication or merge must be accounted for'],
    ['a verified commit-message rewrite', { operation:'ci-commit-messages' }, 'Office publication or merge must be accounted for'],
    ['a commit-message rewrite read back as never landed', { operation:'ci-commit-messages', status:'rejected', notLandedAt:'2026-12-05T19:10:00Z' }, 'Office publication or merge must be accounted for'],
    ['a verified pull request', { operation:'github-pr-create' }, 'Office publication or merge must be accounted for'],
    ['a verified merge', { operation:'github-merge' }, 'Office publication or merge must be accounted for'],
] as const)('%s on the ticket is not settled', (_name, fields, reason) => {
    const { f, job } = closedVerdict();
    f.store.putEffect(effect(f, fields as Partial<EffectIntent>));
    expect(() => settledWrites(f.store, job)).toThrow(reason);
});

test('a job with no branch or worktree does not take in another ticket\'s writes', () => {
    const { f, job } = closedVerdict();
    f.store.putEffect(effect(f, { id:'other', status:'uncertain', work:{projectId:f.store.project.id,kind:'delivery',id:'another-job'}, target:'https://github.com/JFusco/cms-field-vocabulary/issues/9',
        payload:{ branch:'', worktree:'' } }));
    expect(settledWrites(f.store, job)).toEqual([]);
});
