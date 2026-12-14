import { actionFacts } from './action-facts';
import { planningOwner } from './action-planning';
import type { Store } from '../store/store';
import type { SessionBridge } from '../workers/session-bridge';
import { isDeepStrictEqual } from 'node:util';
import { activeDisplayRepair, DISPLAY_PROBE, DISPLAY_PROJECT, displayIncident, isDisplayRecovery, knownDisplay } from './display-check';
import { readDisplay } from './display-installation';
import { recoveryBreakdown } from './repair/recovery-breakdown';
import { z } from 'zod';
import type { Incident } from '../../src/contracts/incidents';
import { DATA, ROOT } from '../office/config';
import { declaredWithin } from '../office/http/declared-length';
import { releaseIdentity, type ReleaseIdentity } from '../office/release-identity';
import { command } from '../workers/process';
import { readDisplayFix } from '../overlord/display-proposal';
import { CitationSchema, sourceVersions } from './cited-sources';
import { DISMISSAL_CITATIONS, dismissalRequest } from './dismissal';
import { evidencePacket, PACKET_EVENTS } from './evidence-packet';
import { readFix } from './fix-identity';
import type { IncidentLedger } from './incident-ledger';
import { recordIncidentEvent, REPAIR_SUBJECTS, replayed, requireIdleDisplay, SubjectFixSchema, type ResolvedWrite, type WriteRequest } from './record-event';
import { assessResumes } from './repair/assess-resumes';
import { resumeAdmitted } from './repair/resume-arrivals';
import { NEVER_ENABLED, type ResumeControl } from './repair/resume-control';
import { readRepairIssue } from './repair-issue';
import { json } from '../office/http/responses';
import { sanitizeObject } from '../office/security';

export interface IncidentsRouteContext {
    /** `resumes`: the switch for automatic repair resumes; a context without one reads as never enabled and accepts no change. */
    offices: { incidents: IncidentLedger; resumes?: ResumeControl; stores?(): ReadonlyMap<string, Store>;
        sessions?: Pick<SessionBridge, 'forProject'>; fenced?(): boolean };
    /** The code this service loaded at start-up: its hash and every file's hash. */
    loadedRevision?: { hash: string; manifest: readonly { path: string; hash: string }[] };
    /** The release identity as it reads now; the service's own records when not given. */
    release?: () => ReleaseIdentity;
    dataRoot?: string;
    execute?: typeof command;
    now?: () => Date;
}

function liveDisplay(context: IncidentsRouteContext) {
    const loaded = context.loadedRevision, dataRoot = context.dataRoot ?? DATA;
    if (!loaded || context.offices.fenced?.() || context.offices.stores?.().has(DISPLAY_PROJECT) !== false) return null;
    return readDisplay(dataRoot, loaded, context.release ?? (() => releaseIdentity({ root: ROOT, dataRoot, loadedHash: loaded.hash })));
}

/** The evidence packet of an incident as the ledger and the running release stand now. */
function packetOf(incident: Incident, context: IncidentsRouteContext) {
    const loadedHash = context.loadedRevision?.hash ?? '';
    return evidencePacket({ incident, history: context.offices.incidents.history(incident.id, PACKET_EVENTS), loadedHash, release: context.release?.() ?? releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash }) });
}

const LIMIT = 1024 * 1024, SWITCH_LIMIT = 4096;
const Write = z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('repair-started'), eventId: z.string(), expectedRevision: z.number().int().min(1), issue: z.number().int().min(1) }).strict(),
    z.object({ kind: z.literal('fix-bound'), eventId: z.string(), expectedRevision: z.number().int().min(1), reference: z.string().trim().min(1).max(200), bindings: z.array(SubjectFixSchema).max(REPAIR_SUBJECTS) }).strict(),
    z.object({ kind: z.literal('dismissed'), eventId: z.string(), expectedRevision: z.number().int().min(1), reason: z.string().min(1).max(4000).refine(reason => reason.trim().length > 0), packet: z.string().regex(/^[0-9a-f]{64}$/), cited: z.array(CitationSchema).min(1).max(DISMISSAL_CITATIONS) }).strict(),
]);

/**
 * `POST /api/incidents/<id>/events`: records that a repair started, binds a fix, or dismisses the
 * incident as a false positive. The request is checked against the ledger first, so a repeated
 * send returns what was saved without reading GitHub again. Then the issue, commit or pull request
 * is read back, or, for a dismissal, the evidence packet and the cited files are compared with
 * what the Office holds and runs now; the event is recorded with what was established. Returns
 * the saved event, the revision it produced and the incident; on a repeated send the incident is
 * as it stands now.
 */
async function writeEvent(req: Request, id: string, context: IncidentsRouteContext): Promise<Response> {
    if (!declaredWithin(req, LIMIT)) return json({ error: `Incident events need a Content-Length of 1 to ${LIMIT} bytes` }, req.headers.get('content-length') === null ? 411 : 413);
    const body = await req.text(), parsed = Write.safeParse((() => { try { return JSON.parse(body); } catch { return undefined; } })());
    if (!parsed.success) return json({ error: 'Expected repair-started {eventId, expectedRevision, issue}, fix-bound {eventId, expectedRevision, reference, bindings} or dismissed {eventId, expectedRevision, reason, packet, cited}' }, 400);
    const { incidents } = context.offices, execute = context.execute ?? command, write = parsed.data;
    const incident = incidents.get(id);
    if (!incident) return json({ error: 'No such incident' }, 404);
    // A dismissal's reason is kept as evidence only, in its stored form; the digest of what was sent tells a repeat from a different verdict.
    const request: WriteRequest = write.kind === 'repair-started' ? { kind: write.kind, issue: write.issue }
        : write.kind === 'fix-bound' ? { kind: write.kind, reference: write.reference, bindings: write.bindings }
        : { kind: write.kind, ...dismissalRequest(write) };
    const prior = replayed(incidents, id, write.eventId, write.expectedRevision, request);
    if (prior) return json(sanitizeObject(prior));
    const requireDisplay = () => {
        if (request.kind === 'dismissed' || !isDisplayRecovery(incident)) return;
        const proof = liveDisplay(context);
        if (!knownDisplay(proof) || proof.result !== 'failed' ||
            !displayIncident(incident, proof.release.commit, proof.probe ?? DISPLAY_PROBE))
            throw Error('The original Office display failure is no longer confirmed.');
        return proof;
    };
    const before = requireDisplay();
    if (before && request.kind === 'repair-started') requireIdleDisplay(incidents);
    const resolved: ResolvedWrite = request.kind === 'repair-started' ? { kind: request.kind, request, issue: await readRepairIssue(request.issue, execute) }
        : request.kind === 'fix-bound' ? { kind: request.kind, request, fix: before
            ? await readDisplayFix(request.reference, before.release.commit, execute, before.probe ?? DISPLAY_PROBE)
            : await readFix(request.reference, execute) }
        : { kind: request.kind, request, facts: { loadedHash: context.loadedRevision?.hash ?? '', versions: sourceVersions(context.loadedRevision?.manifest ?? []), packet: packetOf(incident, context).digest } };
    if (!isDeepStrictEqual(before, requireDisplay())) throw Error('The running Office release changed during repair admission.');
    const saved = recordIncidentEvent(incidents, id, write.eventId, write.expectedRevision, resolved, (context.now ?? (() => new Date()))());
    return json(sanitizeObject(saved));
}

const SwitchChange = z.discriminatedUnion('enabled', [
    z.object({ enabled: z.literal(false), reason: z.string().max(2000).optional() }).strict(),
    z.object({ enabled: z.literal(true), expectedRevision: z.number().int().min(0), reason: z.string().max(2000).optional() }).strict(),
]);

/**
 * `/api/incidents/resumes`: `GET` reads the switch for automatic repair resumes; `POST` pauses
 * them, which is always accepted, or enables them at the revision the caller read. It changes
 * only whether new repair resumes are admitted: no project is paused or resumed by it.
 */
async function resumeSwitch(req: Request, context: IncidentsRouteContext): Promise<Response> {
    const control = context.offices.resumes;
    if (req.method === 'GET') return json({ resumes: control?.read() ?? NEVER_ENABLED });
    if (req.method !== 'POST') return json({ error: 'GET or POST required' }, 405);
    if (!control) return json({ error: 'This Office has no resume switch' }, 404);
    if (!declaredWithin(req, SWITCH_LIMIT)) return json({ error: `A resume switch change needs a Content-Length of 1 to ${SWITCH_LIMIT} bytes` }, req.headers.get('content-length') === null ? 411 : 413);
    const body = await req.text(), parsed = SwitchChange.safeParse((() => { try { return JSON.parse(body); } catch { return undefined; } })());
    if (!parsed.success) return json({ error: 'Expected {enabled: false, reason?} or {enabled: true, expectedRevision, reason?}' }, 400);
    const now = (context.now ?? (() => new Date()))(), change = parsed.data;
    return json({ resumes: change.enabled ? control.enable(change.expectedRevision, change.reason, now) : control.pause(change.reason, now) });
}

/**
 * `/api/incidents` lists the ledger; `open=1` keeps incidents with a subject still stopped and
 * `research=1` those eligible for investigation and not dismissed. `/api/incidents/<id>` returns
 * one incident with its event history and, once its fix is found in the running release, how
 * each bound subject stands for a resume; `/api/incidents/<id>/evidence` its evidence packet. All
 * three only read. `/api/incidents/<id>/events` accepts the three events a person may record;
 * nothing else about an incident can be written from outside.
 */
export async function incidentsRoute(req: Request, url: URL, context: IncidentsRouteContext): Promise<Response | undefined> {
    if (url.pathname !== '/api/incidents' && !url.pathname.startsWith('/api/incidents/')) return undefined;
    if (url.pathname === '/api/incidents/resumes') return resumeSwitch(req, context);
    const events = /^\/api\/incidents\/(inc-[0-9a-f]{16})\/events$/.exec(url.pathname);
    if (events) return req.method === 'POST' ? writeEvent(req, events[1], context) : json({ error: 'POST required' }, 405);
    if (req.method !== 'GET') return json({ error: 'GET required' }, 405);
    const { incidents } = context.offices;
    if (url.pathname === '/api/incidents') {
        const open = url.searchParams.get('open') === '1', research = url.searchParams.get('research') === '1';
        const records = open ? incidents.current().sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0) : incidents.list();
        const listed = records.filter(incident => !research || (incident.research.eligible && incident.state !== 'dismissed'));
        const stores = open && context.offices.stores?.();
        if (!stores) return json(sanitizeObject({ incidents: listed }));
        const now = (context.now ?? (() => new Date()))();
        const display = listed.some(i => i.cause.source === 'display-check') ? liveDisplay(context) : null;
        const active = display && records.find(activeDisplayRepair);
        const owner = planningOwner(stores, context.offices.sessions);
        return json(sanitizeObject({ incidents: listed.map(incident => ({ ...incident,
            actionFacts: actionFacts(incident, stores, now, active && active.id !== incident.id ? null : display, owner) })) }));
    }
    const evidence = /^\/api\/incidents\/(inc-[0-9a-f]{16})\/evidence$/.exec(url.pathname);
    if (evidence) {
        const incident = incidents.get(evidence[1]);
        // Returned as hashed: the packet has already had credentials removed from every string.
        return incident ? json({ packet: packetOf(incident, context) }) : json({ error: 'No such incident' }, 404);
    }
    const id = url.pathname.slice('/api/incidents/'.length), incident = /^inc-[0-9a-f]{16}$/.test(id) ? incidents.get(id) : null;
    if (!incident) return json({ error: 'No such incident' }, 404);
    const eventsForIncident = incidents.events(id);
    const resumes = assessResumes(incident, context.offices.resumes?.read() ?? NEVER_ENABLED, undefined, subject => resumeAdmitted(incidents, incident, subject));
    return json(sanitizeObject({ incident, events: eventsForIncident, resumes, recovery: recoveryBreakdown(incident, resumes, eventsForIncident) }));
}
