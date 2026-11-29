import { SettlementProposalSchema } from '../../../src/contracts/stale-state';
import type { EvidencePacket, Incident } from '../../../src/contracts/incidents';
import { declaredWithin } from '../../office/http/declared-length';
import { json } from '../../office/http/responses';
import { sanitizeObject } from '../../office/security';
import type { IncidentLedger } from '../incident-ledger';
import { settleStaleState } from '../settle-stale-state';
import { readSettlement, type SettlementWorld } from './candidates';
import { staleStateSettlementGate, type SettlementGate } from './gate';
import { SettlementPartial } from './outcome';

export interface SettlementRouteContext {
    offices: { incidents: IncidentLedger };
    /** Never supplied by the live service, so the shipped gate, which is closed, applies. */
    settlementGate?: SettlementGate;
    /** The stores, fresh observation and process check a settlement reads; supplied only with an open gate. */
    settlementWorld?: Omit<SettlementWorld, 'ledger' | 'now'>;
    now?: () => Date;
}

const LIMIT = 1024 * 1024;

/**
 * `GET /api/incidents/<id>/settlement` reads what the Office would settle for each open subject
 * now; `POST` settles a stale incident as the repair runner proposes (see settle-stale-state.ts).
 * Both answer 403 while the gate is closed, which it is in this release, before the body, the
 * release, any project or the ledger is read. The deployment fence's gate refuses the `POST` like
 * any other write. A refusal before any write is 409; a settlement that stopped after a commit is
 * 409 with what it committed and what it refused.
 */
export async function settlementRoute(req: Request, id: string, context: SettlementRouteContext, packetOf: (incident: Incident) => EvidencePacket): Promise<Response> {
    const gate = (context.settlementGate ?? staleStateSettlementGate)();
    if (!gate.open) return json({ error: 'Stale-state settlement is disabled in this release', gate: { open: false, reason: gate.reason } }, 403);
    if (req.method !== 'GET' && req.method !== 'POST') return json({ error: 'GET or POST required' }, 405);
    if (!context.settlementWorld) return json({ error: 'This Office has no project inventory to settle' }, 404);
    const world: SettlementWorld = { ...context.settlementWorld, ledger: context.offices.incidents, now: context.now ?? (() => new Date()) };
    const incident = world.ledger.get(id);
    if (!incident) return json({ error: 'No such incident' }, 404);
    if (req.method === 'GET') return json(sanitizeObject({ candidates: readSettlement(world, incident, packetOf(incident).digest).candidates }));
    if (!declaredWithin(req, LIMIT)) return json({ error: `A settlement needs a Content-Length of 1 to ${LIMIT} bytes` }, req.headers.get('content-length') === null ? 411 : 413);
    const text = await req.text(), parsed = SettlementProposalSchema.safeParse((() => { try { return JSON.parse(text); } catch { return undefined; } })());
    if (!parsed.success) return json({ error: 'Expected {eventId, expectedRevision, packet, reason, basis, settlements}' }, 400);
    try { return json(sanitizeObject(settleStaleState(world, id, parsed.data, packetOf))); }
    catch (error) {
        if (error instanceof SettlementPartial) return json(sanitizeObject({ error: error.message, partial: error.partial }), 409);
        // A refusal, a reused event ID or a ledger conflict: nothing more was written.
        return json(sanitizeObject({ error: error instanceof Error ? error.message : String(error) }), 409);
    }
}
