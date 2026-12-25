import { alertScanHealth } from '../../delivery/intake/dependabot/alert-scan-health';
import { workResults } from './work-results';
import { officeDiagnostics } from '../../scheduling/office-diagnostics';
import { defaultProjectId } from '../projects';
import { triageAssignableUsers } from '../../triage/assignable-users';
import { quotaCheck } from '../../github/quota-hold';
import { command } from '../../workers/process';
import { codeGraphBlob, projectCodeGraph } from './project-code-graph';
import { Offices } from '../../scheduling/offices';
import { referencedQAArtifact } from '../../qa/report-access';
import { DATA, ROOT } from '../config';
import { releaseIdentity } from '../release-identity';
import { knowledgeRoute } from '../../knowledge/routes';
import { implementationContinuationRoute } from '../../jira-azure/implementation-continuation/routes';
import { refreshUntilComplete } from '../../workers/bounded-session-refresh';
import { serviceBusy } from '../service-busy';
import { assertQuestionVisibility } from '../../features/questions/command-visibility';
import { featureRoute } from '../../features/routes';
import { previewTimeScope } from '../../time/time-scope';
import { projectReadiness } from '../readiness';
import { diagnosticSnapshot } from '../../it/diagnostic-snapshot';
import { goalHistory } from '../../leadership/goal-reviews';
import { resolve, extname } from 'node:path';
import { validTicket } from '../projects';
import { saveGoal } from '../../leadership/goals';
import { timeReport } from '../../../src/timing/timing';
import { containedFile } from '../../jira-azure/workflow';
import { redactedText, sanitizeObject } from '../security';
import type { ServiceContext, RequestContext } from './context';
import { json, jsonText, fileResponse } from './responses';

/** Read and write API routes other than office commands. */
export async function apiRoute(req: Request, url: URL, context: ServiceContext & RequestContext): Promise<Response | undefined> {
    if (url.pathname === '/api/work-results') return workResults(req, context.project, context.store, Date.now());
    const { offices, serviceHealth, itSpecialist, loadedRevision, snapshotText, project, store, engine, conversations, coordinator } = context;
    const continuation = await implementationContinuationRoute(req, url, store);
    if (continuation) return continuation;
    const knowledge = await knowledgeRoute(req, url, offices.stores(), project);
    if (knowledge) return knowledge;
    const features = url.pathname.startsWith('/api/features') ? await featureRoute(req, url, store, engine.features, new Map([...offices.entries].map(([id, entry]) => [id, entry.store])), id => assertQuestionVisibility(store,id,url.searchParams.get('officeWide')==='1')) : undefined;
    if (features) return features;
    if (url.pathname === '/api/service-health') {
        if (req.method !== 'GET')
            return json({ error: 'GET required' }, 405);
        const report = await serviceHealth.report([...offices.entries.values()].map(e => e.store.state)), inventory = offices.sessions.forProject(store);
        const sessionNextStep = store.project.id === 'brain' || store.project.id === 'cms-field-vocabulary'
            ? 'Optional chat context is unavailable. Brain/CMS delivery still requires its registered authority and all current work/provider checks. Other workflows retain their existing ownership checks.'
            : 'Ellis checks session visibility; Morgan investigates a persistent inventory failure. This is separate from your login. Implementation ownership remains unverified until the inventory succeeds.';
        return json({ ...report, loadedHash: loadedRevision.hash, readiness: [...offices.entries.values()].map(entry => projectReadiness(entry, offices.projection(entry), Date.now(), offices.sessions.forProject(entry.store))), dailyCTO: offices.control.summaries()[0] || null, services: [...report.services, ...inventory.sources.map((source, index) => ({ id: `sessions:${index}`, name: source.name, status: source.ok && inventory.fresh ? 'connected' : 'unknown', detail: source.detail, checkedAt: inventory.observedAt || '', checkedLabel: 'Last session inventory read', expiresAt: inventory.observedAt ? new Date(Date.parse(inventory.observedAt) + 150000).toISOString() : undefined, nextStep: sessionNextStep }))], it: diagnosticSnapshot(store) });
    }
    if (url.pathname === '/api/assignable-users') {
        if (req.method !== 'GET') return json({ error: 'GET required' }, 405);
        return json(await triageAssignableUsers(store, coordinator?.execute ?? command, quotaCheck(store.project, engine.quota)));
    }
    if (url.pathname === '/api/projects')
        return json({ defaultProjectId, projects: await Promise.all(offices.summaries().map(async summary => ({
            ...summary, hasCodeGraph: Boolean(await codeGraphBlob(offices.get(summary.id).store.project)),
        }))) });
    if (url.pathname === '/api/code-graph') return projectCodeGraph(req.method, store.project);
    if (url.pathname === '/api/health') {
        const health = {
            ok: true, loadedHash: loadedRevision.hash, serviceInstanceId: offices.serviceInstanceId, pid: process.pid,
            busy: serviceBusy(offices.capacity, offices.entries.values()) || itSpecialist.running || offices.operations.count > 0,
            fence: offices.fence.read(),
        };
        if (req.method === 'GET' && url.searchParams.get('deployment') === '1') return json(health);
        const now = new Date();
        const alertScans = [...offices.entries.values()].map(entry => alertScanHealth(entry.store, now)).filter(Boolean);
        return json({ ...health, alertScans, release: releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash }), startedAt: store.state.startedAt, readiness: [...offices.entries.values()].map(entry => projectReadiness(entry, offices.projection(entry), Date.now(), offices.sessions.forProject(entry.store))), dailyCTO: offices.control.summaries()[0] || null, mode: store.state.paused ? 'paused' : 'running', uptime: process.uptime(), repairResumes: offices.resumes.read(), github: offices.githubCalls?.report() ?? null, storeTimings: [...offices.entries.values()].map(e => ({ project: e.store.project.id, ...e.store.timings.report() })), stepTimings: offices.stepTimings?.report() ?? null, loopDelay: context.loopDelay?.report() ?? null, projects: [...offices.entries.values()].map(e => ({ id: e.store.project.id, busy: e.engine.busy, workers: e.store.state.workLog?.filter(w => w.status === 'running').length || 0, polling: !!e.coordinator?.polling })) });
    }
    if (url.pathname === '/api/office' && url.searchParams.get('diagnostics') === '1')
        return req.method === 'GET' ? json(sanitizeObject({ diagnostics: officeDiagnostics(offices, project) })) : json({ error: 'GET required' }, 405);
    if (url.pathname === '/api/office')
        return jsonText(snapshotText(project, 'a request'));
    if (url.pathname === '/api/sessions') {
        if (req.method !== 'GET')
            return json({ error: 'GET required' }, 405);
        const key = url.searchParams.get('ticket') || '';
        if (key && !validTicket(store.project, key))
            return json({ error: 'Invalid ticket key' }, 400);
        if (url.searchParams.get('diagnostics') === '1')
            return json(offices.sessions.ownershipDiagnostics(store, key));
        // Workers bound this read at 15 seconds; a slow live inventory must not outlast it.
        await refreshUntilComplete(offices.sessions);
        return json(sanitizeObject(offices.sessions.forProject(store, key, url.searchParams.get('requestId') || '')));
    }
    if (url.pathname === '/api/time') {
        const ticket = url.searchParams.get('ticket') || '';
        if (ticket && !validTicket(store.project, ticket))
            return json({ error: 'Invalid ticket key' }, 400);
        return json(sanitizeObject({ summary: timeReport(store.state, ticket), workers: (store.state.workLog || []).filter(w => !ticket || w.ticket === ticket), builds: (store.state.ciHistory || []).filter(b => !ticket || b.linkedTickets?.includes(ticket)) }));
    }
    if (url.pathname === '/api/time/scope-preview') {
        if (req.method !== 'GET')
            return json({ error: 'GET required' }, 405);
        return json(sanitizeObject(previewTimeScope(store)));
    }
    if (url.pathname === '/api/goals/history') {
        if (req.method !== 'GET')
            return json({ error: 'GET required' }, 405);
        return json({ applications: goalHistory(store, url.searchParams.get('goalId') || '', Number(url.searchParams.get('limit') || 50), url.searchParams.get('before') || '') });
    }
    if (url.pathname === '/api/daily-cto') {
        if (req.method !== 'GET')
            return json({ error: 'GET required' }, 405);
        const id = url.searchParams.get('id');
        return json(id ? { report: offices.control.get(id) || null } : { reports: offices.control.list(Number(url.searchParams.get('limit') || 50), url.searchParams.get('before') || '') });
    }
    if (url.pathname === '/api/goals') {
        if (req.method !== 'POST')
            return json({ error: 'POST required' }, 405);
        const text = await req.text();
        if (text.length > 30000)
            return json({ error: 'Goal is too large' }, 413);
        return json(saveGoal(store, JSON.parse(text)));
    }
    if (url.pathname === '/api/events') {
        let timer: ReturnType<typeof setInterval>;
        let listener: () => void;
        let unsubscribePreferences = () => { };
        let unsubscribeQuestions = () => { };
        const stop = () => { clearInterval(timer); store.listeners.delete(listener); unsubscribePreferences(); unsubscribeQuestions(); };
        const stream = new ReadableStream({ start(c) {
                const send = () => {
                    try {
                        c.enqueue(new TextEncoder().encode(`id: ${store.state.revision}\nevent: snapshot\ndata: ${snapshotText(project, 'a push')}\n\n`));
                    }
                    catch {
                        stop();
                    }
                };
                const after = Number(req.headers.get('last-event-id') || 0);
                for (const event of store.replay(after))
                    c.enqueue(new TextEncoder().encode(`id: ${event.id}\nevent: office-event\ndata: ${JSON.stringify(event)}\n\n`));
                listener = send;
                store.listeners.add(listener);
                // Preferences are office-wide: every project's stream receives a write immediately.
                unsubscribePreferences = offices.preferences.subscribe(() => send());
                unsubscribeQuestions = offices.questionEvents().subscribe(() => send());
                send();
                timer = setInterval(send, 10000);
                req.signal.addEventListener('abort', () => {
                    stop();
                    try {
                        c.close();
                    }
                    catch { }
                }, { once: true });
            }, cancel() { stop(); } });
        return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no' } });
    }
    if (url.pathname === '/api/artifact') {
        const p = url.searchParams.get('path') || '';
        if (!containedFile(p, resolve(store.dataRoot, 'runs')) && !(containedFile(p, resolve(store.dataRoot, 'ticket-work')) && referencedQAArtifact(store.state, p)))
            return json({ error: 'Artifact is not inside a recorded office run' }, 403);
        if (!['.png', '.jpg', '.jpeg', '.webp', '.md', '.json', '.txt'].includes(extname(p)))
            return json({ error: 'Unsupported artifact type' }, 415);
        return fileResponse(p, { 'Cache-Control': 'private, max-age=30', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox" });
    }
    if (url.pathname === '/api/messages') {
        // Projected now, not as last saved: a repair wait can begin, end or expire between events.
        if (req.method === 'GET') {
            return jsonText(redactedText({
                messages: store.state.messages,
                outbox: Offices.currentWriterOutbox(offices, store),
            }));
        }
        if (req.method !== 'POST')
            return json({ error: 'POST required' }, 405);
        if (Number(req.headers.get('content-length') || 0) > 30000)
            return json({ error: 'Message is too large' }, 413);
        const body = await req.text();
        if (body.length > 30000)
            return json({ error: 'Message is too large' }, 413);
        const message = conversations.enqueue(JSON.parse(body));
        return json({ accepted: true, id: message.id, status: message.status }, 202);
    }
    return undefined;
}
