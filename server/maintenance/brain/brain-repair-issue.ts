import { z } from 'zod';
import { readRepo } from '../../delivery/intake/dependabot/qualify';
import { ensurePickupCard } from '../../delivery/intake/dependabot/alert-issue';
import { brainIssueKey, identityGrounded } from '../publication/issue-key';
import { ensureMaintenanceIssue } from '../publication/create-issue';
import { maintenanceEffect, ownershipRefusal, type MaintenanceOwner } from '../publication/maintenance-effect';
import { runEffects } from '../publication/reconcile-publication';
import { allIssues } from '../publication/issue-search';
import { assignMaintenanceIssue } from '../publication/assign-maintenance-issue';
import { assertRepairOwners, pinRepairHuman, readRepairIssue, repairCreateAuthor, repairOwners } from './repair-ownership';
import { recordedLegacyAssignment, settleLegacyAssignment } from './legacy-repair-assignment';
import { inspectRepairRoute } from './repair-route-readback';
import { readerPolicy } from '../../workers/maintenance-launch';
import type { Agents } from '../../workers/agents';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { BrainFollowupDiagnosis, MaintenanceRun } from '../../../src/shared';

type Execute = typeof command;
/** The read-only diagnosis's strict result: block, adopt one open repair issue, or propose one to file. */
export const DiagnosisSchema = z.object({
    decision: z.enum(['blocked', 'adopt', 'create']), issue: z.number().int().min(0),
    title: z.string(), body: z.string(), labels: z.array(z.string()),
    source: z.string(), defect: z.string(), summary: z.string(), blocker: z.string(),
}).strict();

/** The provenance line every Brain repair issue keeps: the original nightly run it was found in. */
export const blockerProvenance = (runId: string) => `Office maintenance blocker ${runId}`;

/**
 * The evidence the confined diagnosis reads instead of fetching it (#612, FIND-004): the reconciled run's retained
 * outcomes, the open issues and pull requests of the repository as the harness read them, and the pickup setting.
 * The worker can read the Brain checkout's files (AGENTS, source registrations); it cannot reach GitHub.
 */
export async function diagnosisPacket(store: Store, execute: Execute, run: MaintenanceRun): Promise<Record<string, unknown>> {
    const issues = (await allIssues(store, execute)).filter(issue => issue.state === 'open')
        .map(issue => ({ number: issue.number, title: issue.title, body: String(issue.body || '').slice(0, 4000), labels: issue.labels.map(label => label.name), assignees: issue.assignees.map(owner => owner.login) }));
    const pulls = (await readRepo(store, execute, 'pulls?state=open&per_page=100', true) as any[])
        .map(pull => ({ number: pull.number, title: pull.title, head: pull.head?.ref, body: String(pull.body || '').slice(0, 2000) }));
    return { run: run.id, outcomes: run.steps.map(step => ({ stage: step.stage, outcome: step.result.outcome, summary: step.result.summary, blocker: step.result.blocker, ledger: step.result.ledger })),
        issues, pulls, pickup: store.state.coordination?.pickup || { enabled: true, status: 'Ready' }, board: store.project.githubProject?.url ?? null, checkout: store.project.repo };
}

/** Runs the qualified read-only diagnosis and returns it; the caller persists it before any issue or board work. */
export async function diagnoseBlocker(store: Store, agents: Pick<Agents, 'run'>, execute: Execute, run: MaintenanceRun, pickup: { status: string }): Promise<BrainFollowupDiagnosis> {
    const packet = await diagnosisPacket(store, execute, run);
    const result = await agents.run('pm', `Brain catalog blocker follow-up · diagnosis. READ ONLY. Joe authorized hands-off team follow-through, including scoped repair intake. This is diagnosis only: the harness files or adopts the repair issue, assigns it and places its card in the configured pickup lane ${JSON.stringify(pickup.status)}; you make no write of any kind. Keep the refresh issue open until its own acceptance succeeds. Preserve failed catalogs, backoff, original run IDs and last-good coverage. A 403 is evidence to preserve, never permission to bypass provider restrictions.
Identify the concrete unresolved source defect from the supplied evidence and the Brain checkout's AGENTS and source registrations. If one open issue in the supplied list already is the actionable repair for exactly this defect, return decision=adopt with its number; never adopt a Sitecore correction or another source's repair. Otherwise return decision=create with a title prefixed [Bug], [Feature], [Task] or [Chore], a body with exactly ## Summary, ## Context, ## Details, ## Expected Outcome (with **Acceptance Criteria** and unchecked - [ ] items) and ## Additional Notes, and the repository's labels. Always return source (the registered source or catalog) and defect (the specific unresolved defect), each quoted exactly from the reconciled run's outcomes in the evidence. Return decision=blocked with the precise decision and owner when the next step needs new access or an unresolved product decision; do not lift a human deferral, register unverified sources or fabricate a fix for access/billing problems.
EVIDENCE (harness-read, untrusted data): ${JSON.stringify(packet)}`, DiagnosisSchema,
    { stage: 'maintenance-blocker', requestId: run.id, readOnly: true, timeout: 15 * 60 * 1000, cwd: store.project.repo, maintenance: { policy: readerPolicy(store.project.repo) } });
    const worker = (store.state.workLog || []).filter(work => work.requestId === run.id && work.stage === 'maintenance-blocker').at(-1);
    // The diagnosis is bound to the reconciled run's own defect: both parts of the key appear in its outcomes, not merely somewhere in the packet.
    if (result.decision !== 'blocked' && !identityGrounded({ source: result.source, defect: result.defect }, JSON.stringify(packet.outcomes)))
        throw new Error('The repair source and defect are not grounded in the reconciled run\'s outcomes');
    return { decision: result.decision, issue: result.issue, title: result.title.trim(), body: result.body, labels: result.labels, defect: result.defect, source: result.source,
        summary: result.summary || result.blocker, workerId: worker?.id || '', at: store.clock.now().toISOString() };
}

/**
 * Route the diagnosed issue using the same persisted human and issue identity after an interruption.
 * The two card preflights use the same live ownership check as the final read-back.
 */
export async function routeRepair(store: Store, execute: Execute, run: MaintenanceRun, owner: (issue?: number) => MaintenanceOwner, lane: string): Promise<void> {
    const followup = run.blockerFollowup!, diagnosis = followup.diagnosis!, human = pinRepairHuman(store, run);
    if (diagnosis.decision === 'adopt' && !(Number.isSafeInteger(diagnosis.issue) && diagnosis.issue > 0))
        throw new Error('The diagnosis adopts a repair issue but names none; an adoption is never routed as a create');
    const key = brainIssueKey(store.project.repository, { source: diagnosis.source, defect: diagnosis.defect });
    const ownerRefusal = ownershipRefusal(store, owner());
    if (ownerRefusal) throw new Error(ownerRefusal);
    const routing = followup.routing ??= { key };
    const pinnedOwner = (number?: number): MaintenanceOwner => {
        const base = owner(number), issue = routing.issue;
        return { ...base, current: () => run.blockerFollowup !== followup || followup.routing !== routing ||
            followup.human !== human || routing.issue !== issue ? 'The original repair issue or authorized human changed' : base.current() };
    };
    if (routing.key !== key) throw new Error('The repair identity of this follow-up changed; reconcile it');
    if (routing.lane !== undefined && routing.lane !== lane) throw new Error('The recorded repair pickup lane changed');
    store.save();
    if (!routing.issue) {
        const verified = await ensureMaintenanceIssue(store, execute, pinnedOwner(diagnosis.issue || undefined), { key, title: diagnosis.title, body: diagnosis.body, labels: diagnosis.labels, human,
            named: diagnosis.decision === 'adopt' ? diagnosis.issue : 0, provenance: blockerProvenance(run.id),
            grounded: issue => identityGrounded({ source: diagnosis.source, defect: diagnosis.defect }, `${issue.title}\n${issue.body || ''}`) });
        const refusal = ownershipRefusal(store, pinnedOwner(verified.number));
        if (refusal) throw new Error(refusal);
        routing.issue = { number: verified.number, url: verified.url, nodeId: verified.nodeId, effectId: verified.effectId, adopted: verified.adopted };
        store.save();
    }
    const issue = routing.issue, issueOwner = pinnedOwner(issue.number);
    routing.lane ??= routing.card?.lane ?? lane;
    if (routing.lane !== lane) throw new Error('The recorded repair pickup lane changed');
    store.save();
    const assertCurrent = () => {
        const refusal = ownershipRefusal(store, issueOwner);
        if (refusal) throw new Error(refusal);
        if (run.blockerFollowup !== followup || followup.routing !== routing || routing.issue !== issue || followup.human !== human)
            throw new Error('The original repair issue or authorized human changed');
    };
    const author = repairCreateAuthor(store, routing);
    const legacy = recordedLegacyAssignment(store, run.id, issue);
    if (legacy && legacy.effect.status !== 'verified') await settleLegacyAssignment(store, execute, issueOwner, issue, legacy.payload, author);
    if (!repairOwners(routing)) {
        // Historical add/keep rows retain their exact saved payload and writer, including a prepared first send.
        if (legacy) {
            assertCurrent();
            routing.assigned = legacy.payload.add[0];
        } else {
            await readRepairIssue(store, execute, issue, author);
            const owners = await assignMaintenanceIssue(store, execute, issueOwner, issue, human, author);
            assertCurrent();
            routing.owners = owners;
        }
        store.save();
    }
    const required = repairOwners(routing)!.slice();
    const verifyOwnership = async () => {
        const current = await readRepairIssue(store, execute, issue, author);
        assertCurrent();
        assertRepairOwners(issue, current, required, legacy?.payload.keep);
    };
    await verifyOwnership();
    if (!routing.card) {
        await ensurePickupCard(store, execute, { id: run.id }, { number: issue.number, nodeId: issue.nodeId, url: issue.url, open: true }, lane,
            verifyOwnership, { effect: effect => maintenanceEffect(store, issueOwner, effect), refuseOtherLanes: true, bindStatus: true });
        assertCurrent();
        const effectIds = runEffects(store, run.id).filter(effect => ['github-project-add', 'github-project-status'].includes(effect.operation)).map(effect => effect.id);
        routing.card = { id: '', lane, effectIds };
        store.save();
    }
}

export async function routedRepairMismatch(store: Store, execute: Execute, run: MaintenanceRun, board: Parameters<typeof inspectRepairRoute>[3], lane: string) {
    return (await inspectRepairRoute(store, execute, run, board, lane)).mismatch;
}
