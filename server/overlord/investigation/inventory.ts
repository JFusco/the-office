import { bindAction, outboxText } from './outbox-evidence';
import { homedir } from 'node:os';
import type { Store } from '../../store/store';
import type { HumanAction } from '../../../src/shared';
import { outboxCoverage } from '../../incidents/sources/outbox-coverage';
import { digest } from '../repair-case';
import { redactEvidence } from '../../incidents/redact-evidence';
import type { Lead } from './sources';

/** Join only explicit source identities. A ticket can have independent time,
 * cleanup or communication work. Outbox projections do not authorize writes. */
export function supplement(store: Store, existing: Lead[], actions: HumanAction[], owner: (key: string) => string) {
    const result = [...existing], projectId = store.project.id;
    const add = (kind: string, id: string, key: string, signal: string, revision: unknown) => {
        if (result.some(r => r.work.kind === kind && r.work.id === id)) return;
        const work = { projectId, kind, id };
        const thread = digest([projectId,kind,id].join(':'));
        const episode = digest([thread, revision]), status = key ? owner(key) : 'unknown';
        const safe = redactEvidence(signal.replaceAll(homedir(), '<home>')).slice(0, 1200);
        const continuity = digest([episode, key, safe]);
        result.push({ work, rows: [], signals: [safe], id: thread, episode, evidence: digest([continuity, status]),
            owner: status, key, ticketRunId: undefined, checkpointId: undefined, continuity, deliveryLane: kind === 'delivery' });
    };
    for (const j of store.state.coordination?.jobs ?? []) {
        if (!['blocked', 'interrupted'].includes(j.status)) continue;
        add('delivery', j.id, j.key, j.detail, [j.stop, j.stage, j.status, j.head, j.detail, j.steps?.at(-1)]);
    }
    const covered = new Set(result.map(({ work }) => [projectId, work.kind, work.id].join('/')));
    for (const a of actions) {
        if (a.status !== 'open') continue;
        if (outboxCoverage(store.state, projectId, a.id, covered) || result.some(({ work, checkpointId }) => {
            const id = work.id;
            if (work.kind === 'delivery') return a.id === 'ticket-job:' + id || a.id === 'merge-approval:' + id;
            if (work.kind === 'conversation') return a.id === 'message:' + id || a.id === 'question:' + id;
            if (work.kind === 'provider' || work.kind === 'outbox') return a.id === id;
            if (work.kind === 'maintenance' && (a.id === 'maintenance-blocker:' + id ||
                checkpointId && a.id === 'checkpoint:' + checkpointId)) return true;
            return a.id === work.kind + ':' + id;
        })) continue;
        // Do not copy conversation details into the investigation log.
        const kind = [store.project.provider, 'assignment-listener', 'intake'].includes(a.id) ? 'provider' : 'outbox';
        add(kind, a.id, a.ticket, outboxText(a.title), [a.title, a.ticket, digest([a.detail, a.nextAction])]);
    }
    // Incident leads can arrive before the outbox. Bind both paths to the same current evidence.
    return result.map(lead => {
        if (!['provider', 'outbox'].includes(lead.work.kind)) return lead;
        const action = actions.find(a => a.status === 'open' && a.id === lead.work.id);
        if (!action) return lead;
        const actionBinding = bindAction(store, action);
        return { ...lead, actionBinding, evidence: digest([lead.evidence, actionBinding.revision]),
            continuity: digest([lead.continuity, actionBinding.revision]) };
    });
}
