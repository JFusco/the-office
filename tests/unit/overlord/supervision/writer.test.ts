import { expect, test } from 'vitest';
import { stopped } from '../recovery-fixture';
import { coordination } from '../../../../server/scheduling/coordination';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { assertSupervisedWriter, completedWriter } from '../../../../server/overlord/supervision/writer';

test.each(['implement','update-base'] as const)('a supervised %s request cannot become a different recovery', stage => {
    const { store } = stopped();
    const state = store.state.coordination = coordination();
    state.jobs = [{ id:'original', key:'GH-11', stage, steps:[], detail:'Stopped', head:'', status:'blocked', repairReason:'conflicts' } as never];
    const job = state.jobs[0];
    store.state.workLog = [{ id:'saved', requestId:job.id, ticket:job.key, stage:'github-' + stage,
        quotaWriter:true, status:'completed', executionStatus:'completed' } as never];
    const request = enqueueRequest(store, stage === 'implement' ? 'reconcile-implementation' : 'reconcile-base-update', job.key, 'saved');
    request.supervisedWriter = completedWriter(store, job);
    expect(request.supervisedWriter).toBeDefined();
    expect(() => assertSupervisedWriter(store, request)).not.toThrow();
    store.state.workLog = [];
    expect(() => assertSupervisedWriter(store, request)).toThrow('original supervised writer changed');
});
