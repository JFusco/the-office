import type { InFlightOperations } from '../../office/in-flight-operations';
import type { Store } from '../../store/store';
import { command } from '../../workers/process';
import { deliverRequest } from './harper-dispatch';
import { lifetime, readRequest, senderEnabled } from './harper-source';

// Run at most one bounded request after coordination. Keep the deployment
// fence aware of the work without making delivery wait for the receiver.
export class HarperTick {
    private active = false;
    private nextProject = 0;
    constructor(private execute = command) {}

    start(stores: Map<string, Store>, operations: InFlightOperations, fenced: () => boolean) {
        if (this.active || process.env.OFFICE_HARPER_SEND !== '1') return;
        const brain = stores.get('brain');
        if (!brain) return;
        const allowed = () => !fenced() && !brain.state.paused && !brain.state.draining;
        this.active = true;
        const run = async () => operations.run(async () => {
            if (!allowed()) return;
            const projects = [...stores.values()];
            for (let i = 0; i < projects.length; i++) {
                const index = (this.nextProject + i) % projects.length;
                const store = projects[index];
                try {
                    if (!senderEnabled(store)) continue;
                    const now = store.clock.now().getTime();
                    const due = store.db.prepare(`SELECT request FROM harper_inbox_delivery d JOIN harper_inbox_requests r USING(request)
                        WHERE project=? AND d.after<=? AND r.created>? AND (status IS NULL OR status='pending')
                        ORDER BY d.after, r.created LIMIT 12`).all(store.project.id, now, now - lifetime);
                    for (const row of due) {
                        const requestId = String(row.request);
                        let request;
                        try { request = readRequest(store, requestId); } catch { continue; }
                        if (!request || !allowed()) continue;
                        // Persist the next read before the first await. A
                        // crash leaves either unsent work or a durable Effect.
                        const reserved = store.db.prepare('UPDATE harper_inbox_delivery SET after=? WHERE request=? AND after<=?')
                            .run(now + 30 * 60 * 1000, requestId, now);
                        if (reserved.changes !== 1) continue;
                        this.nextProject = index + 1;
                        return deliverRequest(store, brain.project, request, allowed, this.execute);
                    }
                } catch { /* Unavailable local project storage cannot block another project. */ }
            }
        });
        return run().catch(() => { /* Effects retain uncertainty. Do not echo the child or retry a send. */ })
            .finally(() => { this.active = false; });
    }
}
