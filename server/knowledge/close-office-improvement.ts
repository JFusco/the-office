import { z } from 'zod';
import { workKey } from '../../src/shared';
import type { Incident } from '../../src/contracts/incidents';
import { repairSubject } from '../incidents/subject-digest';
import { inHistoryOf } from '../incidents/commit-ancestry';
import { readFix } from '../incidents/fix-identity';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { ReleaseIdentity } from '../office/release-identity';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { openHandoff } from './handoff-admission';
import { improvementDigest, unpublished } from './propose-improvements';

const intent = z.object({
    id: z.string().uuid(), repository: z.string().min(1), digest: z.string().regex(/^[a-f0-9]{64}$/),
    incident: z.string().regex(/^(maintenance|job):[a-f0-9-]{36}$/), completion: z.string().min(1).max(80),
    pullRequest: z.number().int().positive().safe(), commit: z.string().regex(/^[a-f0-9]{40}$/),
    reason: z.string().trim().min(1).max(600),
}).strict();

const referral = intent.omit({ completion: true }).extend({
    checkpoint: z.string().uuid(), repair: z.string().regex(/^inc-[a-f0-9]{16}$/),
    issue: z.number().int().positive().safe(),
});
type Referral = z.infer<typeof referral>;
type Decision = z.infer<typeof intent> | Referral;
type ReadIncident = (id: string) => Incident | null;

/** A referral settles only routing. It never certifies completion of an interrupted checkpoint. */
function referred(store: Store, input: Referral, read: ReadIncident) {
    const [kind, id] = input.incident.split(':');
    const runs = store.state.maintenance?.runs.filter(run => run.id === id || run.checkpointId === input.checkpoint) ?? [];
    const checkpoints = store.state.coordination?.checkpoints.filter(c => c.runId === id || c.id === input.checkpoint) ?? [];
    const run = runs[0], checkpoint = checkpoints[0], last = run?.steps.at(-1);
    if (kind !== 'maintenance' || runs.length !== 1 || run.id !== id || run.checkpointId !== input.checkpoint ||
        run.status !== 'reconciled' || run.retirement || last?.stage !== 'maintenance-readback' ||
        last.result.outcome !== 'passed' || last.result.receipts.some(r => !r.verified || r.uncertain) ||
        checkpoints.length !== 1 || checkpoint.runId !== id || checkpoint.id !== input.checkpoint || checkpoint.status !== 'blocked')
        return false;
    const incident = read(input.repair);
    const repair = incident?.repair, fix = incident?.fixes?.at(-1);
    const subjects = incident?.subjects.filter(s => s.status === 'open') ?? [];
    const subject = subjects[0];
    if (incident?.id !== input.repair || incident.state !== 'deployed' || incident.cause.source !== 'improvement' ||
        subjects.length !== 1 || subject.projectId !== store.project.id || subject.kind !== 'improvement' ||
        subject.id !== input.id || subject.episode !== input.digest || subject.stage !== 'needs-input' || subject.unsettledEffect ||
        repair?.issue.repository !== OFFICE_REPOSITORY || repair.issue.number !== input.issue ||
        repair.issue.url !== `https://github.com/${OFFICE_REPOSITORY}/issues/${input.issue}` ||
        !fix?.deployed || !fix.onMain || !fix.pullRequest?.merged ||
        fix.pullRequest.number !== input.pullRequest || fix.commit !== input.commit) return false;
    const expected = repairSubject(subject);
    return repair.subjects.length === 1 && fix.bindings.length === 1 && fix.bindings[0].disposition === 'no-route' &&
        [repair.subjects[0], fix.bindings[0]].every(row => row.subject === expected.subject && row.digest === expected.digest);
}

/** A reconciliation alone proves only what happened to earlier writes. Require completed work. */
function completed(store: Store, kind: string, id: string, completion: string) {
    const { coordination, maintenance } = store.state;
    if (kind === 'job') {
        const jobs = coordination?.jobs?.filter(j => j.id === id) ?? [];
        const job = jobs[0];
        return jobs.length === 1 && job.status === 'completed' && job.stage === 'closeout' &&
            job.mergeCommit === completion && /^[a-f0-9]{40}$/.test(completion) &&
            job.prUrl === `https://github.com/${store.project.repository}/pull/${job.pr}` && job.pr > 0;
    }
    const runs = maintenance?.runs.filter(run => run.id === id || run.checkpointId === completion) ?? [];
    const checkpoints = coordination?.checkpoints.filter(c => c.runId === id || c.id === completion) ?? [];
    const run = runs[0], checkpoint = checkpoints[0];
    return runs.length === 1 && run.id === id && run.checkpointId === completion && !run.retirement &&
        (run.status === 'completed' || run.status === 'reconciled') && checkpoints.length === 1 &&
        checkpoint.id === completion && checkpoint.runId === id && checkpoint.status === 'completed';
}

function pending(store: Store, input: Decision, read: ReadIncident) {
    const { state, project } = store;
    const items = state.knowledge?.improvements?.filter(i => i.id === input.id) ?? [];
    const item = items[0];
    if (state.mode === 'demo' || state.paused || state.draining || project.provider !== 'github' ||
        project.repository !== input.repository || state.project?.repository !== input.repository ||
        state.project.id !== project.id || items.length !== 1 || item.origin !== 'work' ||
        item.destination !== 'office-harness' || item.status !== 'needs-input' || item.officeResolution || item.officeReferral ||
        item.repository !== undefined && item.repository !== input.repository ||
        item.digest !== input.digest || improvementDigest(item) !== input.digest ||
        item.corroboration?.length || item.incidents.length !== 1 || item.incidents[0] !== input.incident)
        throw Error('Expected one unchanged Office recommendation awaiting routing in this project.');

    const [kind, id] = input.incident.split(':');
    const projectId = project.id, effects = unsettledEffects(store);
    const issue = workKey({ projectId, kind: 'issue', id: item.id });
    const original = workKey({ projectId, kind: kind === 'job' ? 'delivery' : 'maintenance', id });
    const claims = store.activeClaims();
    if (!unpublished(store, item) ||
        effects.attempts.has(id) || effects.attempts.has(item.id) || effects.workKeys.has(original) ||
        claims.some(c => [issue, original].includes(workKey(c.work))) ||
        !('completion' in input ? completed(store, kind, id, input.completion) : referred(store, input, read)))
        throw Error('Original work needs completion or a verified repair referral, with no recommendation publication history.');
    const followups = state.knowledge?.followups?.filter(f => f.id === 'orchestration:' + item.id) ?? [];
    const followup = followups[0];
    if (followups.length !== 1 || followup.source.kind !== 'orchestration' || followup.source.id !== item.id ||
        followup.improvementId !== item.id || followup.disposition !== 'needs-input' ||
        openHandoff(followup, { projectId, claims, messages: state.messages, workLog: state.workLog || [] }))
        throw Error('Expected one matching follow-up with no active diagnosis.');
    return item;
}

/** The operator attests coverage. Office verifies the exact fix, deployment and source independently. */
export async function closeOfficeImprovement(store: Store, raw: unknown, execute: typeof command, identity: () => ReleaseIdentity | null) {
    return recordDecision(store, intent.parse(raw), execute, identity, () => null);
}

export async function recordOfficeReferral(store: Store, raw: unknown, execute: typeof command,
    identity: () => ReleaseIdentity | null, read: ReadIncident) {
    return recordDecision(store, referral.parse(raw), execute, identity, read);
}

async function recordDecision(store: Store, input: Decision, execute: typeof command, identity: () => ReleaseIdentity | null, read: ReadIncident) {
    const release = identity();
    if (release?.status !== 'verified') throw Error('A verified release and open deployment fence are required.');
    pending(store, input, read);
    const fix = await readFix(String(input.pullRequest), execute);
    if (!fix.pullRequest?.merged || !fix.onMain || fix.commit !== input.commit ||
        !await inHistoryOf(fix.commit, release.commit, execute))
        throw Error('The exact Office PR merge commit must be on main and present in the serving release.');
    const head = fix.pullRequest.head;
    const event = 'repair' in input ? `Recorded referral to Office #${input.issue}` : `Recorded coverage by Office PR #${input.pullRequest}`;
    return store.transition('office-improvement-closed', `${event} for ${input.id}.`, () => {
        const current = identity();
        if (current?.status !== 'verified' || current.operation !== release.operation || current.commit !== release.commit ||
            current.manifestDigest !== release.manifestDigest || current.hash !== release.hash)
            throw Error('Serving release changed during coverage review.');
        const item = pending(store, input, read);
        const proof = { at: store.clock.now().toISOString(), fixRepository: OFFICE_REPOSITORY,
            head, release: release.commit, previousDetail: item.detail };
        item.status = 'closed';
        if ('repair' in input) {
            const { id, ...review } = input;
            item.officeReferral = { ...review, ...proof };
            item.detail = `Referred to ${OFFICE_REPOSITORY}#${review.issue}, repaired by PR #${review.pullRequest}. Original checkpoint remains incomplete. ${review.reason}`;
            return { id, status: item.status, referral: item.officeReferral };
        }
        const { id, ...review } = input;
        item.officeResolution = { ...review, ...proof };
        item.detail = `Covered by Office PR #${review.pullRequest}. ${review.reason}`;
        return { id, status: item.status, resolution: item.officeResolution };
    }, 'knowledge');
}
