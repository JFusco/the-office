import { officeCapacity } from '../../../../server/office/projects';
import { scheduledWork } from '../../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../../server/scheduling/scheduler';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { workKey } from '../../../../src/shared';
import { BASE } from './fake-github';
import { fakeBotPR, H1 } from './fake-bot-pr';

export const TIP = '6'.repeat(40), PAGE = 'wiki/journal/2026-11-20-feature.md';
export async function wikiInventoryFixture(disk = false) {
    const f = fakeBotPR('wiki-sync', { onDisk: disk });
    let { store, delivery, engine, job } = f;
    const scheduler = new Scheduler(officeCapacity());
    const tree = { tree: [{ path: PAGE, type: 'blob', mode: '100644', sha: 'c'.repeat(40) }] };
    for (const sha of [H1, BASE, TIP]) f.state.trees[sha] = structuredClone(tree);
    const pump = async () => {
        scheduleStoppedCards(store);
        const entry = { store, engine, conversations: {}, coordinator: {} };
        const items = scheduledWork(entry as any, new Map([[store.project.id, store]])).filter(i =>
            i.work.kind === 'delivery' && i.work.id === job.id || i.work.kind === 'reconciliation' && i.stage === 'reconcile-stopped-card');
        for (const item of items) item.execute = async () => {
            if (item.work.kind === 'delivery') await delivery.step(job);
            else {
                const request = store.state.coordination!.requests!.find(r => r.id === item.work.id)!;
                request.status = 'working'; await runStoppedCardRequest(delivery, request); request.status = 'completed';
            }
        };
        await scheduler.pump([{ store, items }]);
    };
    const redo = () => store.state.coordination!.adoptions!.find(a => a.id === f.adoption.id)!.redos![0];
    const wait = () => redo().sameHead?.inventoryWait;
    const claims = () => store.db.prepare('SELECT id FROM work_claims WHERE work_key=? ORDER BY rowid')
        .all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })).map(r => r.id);
    const observe = () => delivery.observe();
    await observe(); await f.step();
    Object.assign(f.state.runs[0], { status: 'completed', conclusion: 'success', run_attempt: 1 });
    f.state.targetTip = TIP;
    const restart = () => {
        ({ store, delivery, engine } = f.reopen()); store.recover();
        job = delivery.jobs.find(j => j.id === f.job.id)!;
    };
    return { ...f, get store() { return store; }, get delivery() { return delivery; }, get job() { return job; },
        observe, pump, redo, wait, claims, restart, mismatch: async () => { await observe(); await pump(); } };
}
