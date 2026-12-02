import { vi } from 'vitest';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { Scheduler } from '../../../../server/scheduling/scheduler';
import { scheduledWork, type OfficeEntry } from '../../../../server/scheduling/scheduled-work';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { fakeGitHub, REPOSITORY } from './fake-github';
import type { Engine } from '../../../../server/scheduling/engine';
import type { Store } from '../../../../server/store/store';

export function alertWriterFixture(fixedAt: string | null = '2026-11-25T00:00:00Z') {
    const f = fakeGitHub(5, { onDisk: true });
    const at = '2026-12-02T16:00:00Z';
    let now = Date.parse(at);
    const record = { id: 'dependabot-alert-57', alert: 57, issue: 5, package: 'example', status: 'tracked' as const, at, detail: '' };
    Object.assign(f.state.issue, { body: '<!-- office-dependabot-alert:57 -->', user: {login:'JFusco'}, created_at: '2026-10-01T00:00:00Z' });
    f.store.state.coordination!.alertIssues = [record];
    f.delivery.enqueue('GH-5', 0, undefined, { kind: 'manual', reference: 'fixture:5' }, ['JFusco']);
    const controls = {
        alert: { state: 'fixed', number: 57, html_url: 'https://github.com/' + REPOSITORY + '/security/dependabot/57',
            fixed_at: fixedAt, security_advisory: { withdrawn_at: null } } as Record<string, any>,
        beforeRead: () => {}, fail: '', reads: 0,
    };
    const execute: typeof f.execute = async (bin, args, opts) => {
        if (args[1]?.endsWith('/dependabot/alerts/57')) {
            controls.reads++;
            controls.beforeRead();
            if (controls.fail) throw new Error(controls.fail);
            return JSON.stringify(controls.alert);
        }
        return f.execute(bin, args, opts);
    };
    function connect(store: Store, engine: Engine) {
        vi.spyOn(store.clock, 'now').mockImplementation(() => new Date(now));
        const c = new Coordinator(store, engine, execute as any);
        const delivery = new GitHubDelivery(store, engine, execute as any);
        const job = delivery.jobs.find(j => j.key === 'GH-5')!;
        const worker = vi.spyOn(engine.agents, 'run').mockImplementation(async () => { throw new Error('fixture writer counted'); });
        const ref = { projectId:store.project.id,kind:'delivery' as const,id:job.id };
        const items = () => scheduledWork({store, engine, coordinator:c} as OfficeEntry, new Map([[store.project.id,store]]),store.clock.now())
            .filter(item => item.work.kind === 'delivery');
        const project = () => items().find(item => item.work.id === job.id)!;
        const tick = () => new Scheduler(engine.capacity,store.clock).pump([{store,items:items()}]);
        async function pump(finish = true) {
            const claim = store.claimWork(ref, 'fixture-scheduler', job.stage)!;
            try { await withAssignment(claim, 'delivery', () => c.pump(ref)); }
            finally { if (finish) store.finishClaim(claim.id,'completed'); }
        }
        return {store,engine,delivery,job,worker,project,pump,tick,coordinator:c};
    }
    return { f, record, controls, ...connect(f.store,f.engine),
        advance(ms = 300001) { now += ms; },
        open() { Object.assign(controls.alert,{state:'open',fixed_at:null}); },
        reopen() { const {store,engine} = f.reopen(); const office = connect(store,engine); store.recover(); return office; } };
}
