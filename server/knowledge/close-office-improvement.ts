import { z } from 'zod';
import { workKey } from '../../src/shared';
import { inHistoryOf } from '../incidents/commit-ancestry';
import { readFix } from '../incidents/fix-identity';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { ReleaseIdentity } from '../office/release-identity';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { openHandoff } from './handoff-admission';
import { improvementDigest } from './propose-improvements';

const intent = z.object({
    id: z.string().uuid(), repository: z.string().min(1), digest: z.string().regex(/^[a-f0-9]{64}$/),
    incident: z.string().regex(/^(maintenance|job):[a-f0-9-]{36}$/), completion: z.string().min(1).max(80),
    pullRequest: z.number().int().positive().safe(), commit: z.string().regex(/^[a-f0-9]{40}$/),
    reason: z.string().trim().min(1).max(600),
}).strict();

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

function pending(store: Store, input: z.infer<typeof intent>) {
    const { state, project } = store;
    const items = state.knowledge?.improvements?.filter(i => i.id === input.id) ?? [];
    const item = items[0];
    if (state.mode === 'demo' || state.paused || state.draining || project.provider !== 'github' ||
        project.repository !== input.repository || state.project?.repository !== input.repository ||
        state.project.id !== project.id || items.length !== 1 || item.origin !== 'work' ||
        item.destination !== 'office-harness' || item.status !== 'needs-input' || item.officeResolution ||
        item.repository !== undefined && item.repository !== input.repository ||
        item.digest !== input.digest || improvementDigest(item) !== input.digest ||
        item.corroboration?.length || item.incidents.length !== 1 || item.incidents[0] !== input.incident)
        throw Error('Expected one unchanged Office recommendation awaiting routing in this project.');

    const [kind, id] = input.incident.split(':');
    const projectId = project.id, effects = unsettledEffects(store);
    const issue = workKey({ projectId, kind: 'issue', id: item.id });
    const original = workKey({ projectId, kind: kind === 'job' ? 'delivery' : 'maintenance', id });
    const claims = store.activeClaims();
    if (item.manifest || item.providerId || item.url || item.effectIds.length || item.grant || item.initiative ||
        store.db.prepare('SELECT 1 FROM effects WHERE work_key=? LIMIT 1').get(issue) ||
        state.coordination?.requests?.some(r => r.action === 'admit-improvement' && r.head === item.id) ||
        effects.attempts.has(id) || effects.attempts.has(item.id) || effects.workKeys.has(original) ||
        claims.some(c => [issue, original].includes(workKey(c.work))) || !completed(store, kind, id, input.completion))
        throw Error('Original work must be complete and the recommendation must have no publication history.');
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
    const input = intent.parse(raw);
    const release = identity();
    if (release?.status !== 'verified') throw Error('A verified release and open deployment fence are required.');
    pending(store, input);
    const fix = await readFix(String(input.pullRequest), execute);
    if (!fix.pullRequest?.merged || !fix.onMain || fix.commit !== input.commit ||
        !await inHistoryOf(fix.commit, release.commit, execute))
        throw Error('The exact Office PR merge commit must be on main and present in the serving release.');
    const head = fix.pullRequest.head;
    return store.transition('office-improvement-closed', `Recorded coverage by Office PR #${input.pullRequest} for ${input.id}.`, () => {
        const current = identity();
        if (current?.status !== 'verified' || current.operation !== release.operation || current.commit !== release.commit ||
            current.manifestDigest !== release.manifestDigest || current.hash !== release.hash)
            throw Error('Serving release changed during coverage review.');
        const item = pending(store, input);
        const { id, ...review } = input;
        item.officeResolution = { ...review, at: store.clock.now().toISOString(), fixRepository: OFFICE_REPOSITORY,
            head, release: release.commit, previousDetail: item.detail };
        item.status = 'closed';
        item.detail = `Covered by Office PR #${review.pullRequest}. ${review.reason}`;
        return { id, status: item.status, resolution: item.officeResolution };
    }, 'knowledge');
}
