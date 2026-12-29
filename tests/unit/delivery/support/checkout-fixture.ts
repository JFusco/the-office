import { fakeGitHub } from './fake-github';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import type { SessionBridge } from '../../../../server/workers/session-bridge';
import { Coordinator } from '../../../../server/scheduling/coordination';

export function checkoutFixture(onDisk = false) {
    const f = fakeGitHub(5, { onDisk });
    const inventory = { refs: new Set<string>(), session: 'clear', unavailable: false, reads: 0, before: (): void | Promise<void> => {} };
    const execute: Execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            inventory.reads++;
            await inventory.before();
            if (inventory.unavailable) throw Error('Git failed in /private/owner/secret');
            return [...inventory.refs].filter(p => p.startsWith('codex/5-')).map(p => 'refs/heads/' + p).join('\n');
        }
        return f.execute(program, args, options);
    };
    const bridge = {
        forProject: (_: unknown, key: string) => ({
            key, project: f.store.project.id, fresh: inventory.session !== 'expired',
            complete: inventory.session !== 'unavailable', ownership: { status: inventory.session },
        }),
    } as unknown as SessionBridge;
    const office = new Coordinator(f.store, f.engine, execute);
    office.sessionBridge = bridge;
    office.activate();
    office.state.listener.nextCheckAt = '2099-01-01T00:00:00Z';
    f.delivery.execute = execute;
    f.delivery.sessionBridge = bridge;
    const reserve = () => inventory.refs.add('codex/5-private-investigation');
    return { ...f, office, execute, inventory, reserve, bridge };
}
