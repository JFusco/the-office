import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { stopped } from '../recovery-fixture';

export function claimed() {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    const job = { id: blocked[0].work.id, key: 'GH-42', status: 'blocked', steps: [], candidateCleanup: { status: 'pending' } };
    store.state.coordination = { jobs: [job], checkpoints: [], requests: [] } as never;
    store.state.knowledge!.enabled = true;
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    return { store, job, entry };
}
