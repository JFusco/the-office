import type { Store } from '../../store/store';
import { sanitizeObject } from '../../office/security';
import { latest } from './journal';

/** Health deliberately excludes commands, transcripts, session identifiers and private workspace locations. */
export function reportInvestigations(store: Store) {
    return sanitizeObject(latest(store).map(e => ({
        id: e.id, subject: e.key || e.work.kind + ' ' + e.work.id, first: e.first, at: e.at,
        stage: e.rows.map(r => r.stage).join(', ') || e.work.kind, state: e.state,
        owner: e.owner === 'owned' ? 'Current session owner' : e.handoffId && e.state === 'waiting' ? 'Morgan and Overlord' : 'Overlord',
        ...(e.intervention && { action: e.intervention.action, receipt: e.intervention.receipt }),
        finding: e.finding, next: e.pendingAdvice && e.state === 'waiting' ? 'Team brief pending. ' + e.next : e.next, nextAt: e.nextAt, rows: e.rows.length,
    })));
}
