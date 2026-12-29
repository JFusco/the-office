import { fakeBotPR, H1, H2 } from './fake-bot-pr';
import { adoptDependencyBot } from '../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../server/delivery/intake/dependency-bots/pin-courier';
import type { PullInventory } from '../../../../server/delivery/intake/shared-pr-inventory';

/** A verified Renovate request and a new head with only the textual link to the original tracker. */
export async function pinReplacement(onDisk = false) {
    const f = fakeBotPR('pin-courier', { onDisk });
    let at = Date.parse('2026-11-26T00:00:00Z');
    f.store.clock = { now: () => new Date(at), monotonic: () => at };
    f.store.putEffect({ id: `harness:adoption-200:pr-body:200:${H1}`, work: { projectId: f.store.project.id, kind: 'delivery', id: 'adoption-200' }, attemptId: 'adoption-200', operation: 'github-pr-body', target: f.pr.html_url, authorization: 'office-harness', payload: { issue: 5 }, expectedState: { key: `pr-body:200:${H1}` }, status: 'verified', createdAt: '', dispatchedAt: '2026-11-25T00:00:00Z', verifiedAt: '2026-11-25T00:00:01Z', receipt: { head: H1 }, error: '', elapsedMs: 0 });
    await f.observe(); await f.step();
    f.publish(H2, { checks: 'pass' });
    Object.assign(f.pr, { editor: { __typename: 'Bot', login: 'pin-courier', databaseId: 351979519 }, lastEditedAt: '2026-11-26T00:00:00Z' });
    f.state.nativeLinks[200] = false;
    const poll = (inventory?: PullInventory) => adoptDependencyBot(f.store, f.execute, f.delivery.jobs, f.store.state.coordination!.pickup!, pinCourier, inventory);
    return { ...f, poll, redo: f.adoption.redos![0], advance: (seconds: number) => { at += seconds * 1000; } };
}
