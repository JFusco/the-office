import { isDeepStrictEqual } from 'node:util';
import type { GitHubRun } from '../../../src/shared';
import { positiveProviderId } from '../../github/workflow-comparison';
import { readOwnedSessionArtifact } from '../../store/owned-artifact';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { completedResult } from '../../workers/worker-completion';
import { command } from '../../workers/process';
import { checkedProjectKey } from '../lesson-for-project';
import { methodKey, recordObservedAction } from '../outcomes/observed';
import { wikiRepair } from './methods';
import { checkWikiMerge, workflowPath } from './wiki-check';

const method = methodKey(wikiRepair);

// The accepted merge head fixes both parents. Provider retries cannot change those inputs.
function alreadyObserved(store: Store, head: string, workflow?: number) {
    const project = checkedProjectKey(store.project);
    return store.state.knowledge?.observedActions?.some(row => row.method === method && row.project === project &&
        row.corroboration && (row.corroboration.head === head || row.corroboration.workflow === workflow));
}

/** Only a new accepted result can request a check. A provider refresh alone never revisits old work. */
export function rememberWikiRepair(store: Store, jobId: string, eventId: string, result: unknown) {
    const local = store.state.knowledge;
    if (!local?.enabled || store.project.provider !== 'github') return;
    const jobs = store.state.coordination?.jobs;
    if (!jobs) return;
    const job = jobs.find(item => item.id === jobId);
    const step = job?.steps.at(-1);
    if (!job?.pr || step?.stage !== 'update-base' || step.result.outcome !== 'passed' ||
        step.result.commit !== job.head || !isDeepStrictEqual(step.result, result) ||
        local.observedActions?.some(row => row.eventId === eventId) ||
        alreadyObserved(store, job.head)) return;
    const candidates = (local.wikiCandidates || []).filter(row => row.jobId !== jobId &&
        jobs.some(item => item.id === row.jobId && item.head === row.head));
    candidates.push({ jobId, eventId, head: job.head, resultSha256: digest(result), method });
    local.wikiCandidates = candidates;
}

function bind(store: Store, run: GitHubRun) {
    const git = store.state.github, target = run.comparison;
    if (!store.state.knowledge?.enabled || store.project.provider !== 'github' || !target ||
        git?.status !== 'idle' || git.error || !git.runs.includes(run) ||
        target.slug !== store.project.repository.toLowerCase() || target.path !== workflowPath ||
        run.event !== 'pull_request' || run.status !== 'completed' || run.conclusion !== 'success' ||
        run.name !== 'Wiki integrity' || !positiveProviderId(run.id) || !positiveProviderId(run.workflowId) ||
        !Number.isSafeInteger(run.attempt) || run.attempt < 1 ||
        run.url.toLowerCase() !== 'https://github.com/' + target.slug + '/actions/runs/' + run.id ||
        git.runs.some(other => other !== run && other.workflowId === run.workflowId && other.head === run.head &&
            (other.id > run.id || other.id === run.id && other.attempt >= run.attempt))) return;
    const jobs = store.state.coordination?.jobs?.filter(job => job.pr === target.pr && job.branch === run.branch &&
        job.head === run.head && job.candidateBase);
    if (jobs?.length !== 1) return;
    const [job] = jobs;
    const candidate = store.state.knowledge.wikiCandidates?.find(item =>
        item.jobId === job.id && item.head === run.head && item.method === method);
    if (!candidate) return;
    const steps = job.steps.filter(step => step.stage === 'update-base' && step.result.commit === run.head &&
        step.result.outcome === 'passed' && step.result.prId === job.pr && step.result.branch === job.branch);
    if (steps.length !== 1) return;
    const [step] = steps, prior = job.steps[job.steps.indexOf(step) - 1];
    if (!prior || prior.result.outcome !== 'passed' || candidate.resultSha256 !== digest(step.result)) return;
    const workers = (store.state.workLog || []).filter(work => work.requestId === job.id && work.ticket === job.key &&
        work.stage === wikiRepair.stage && work.role === 'developer' && work.status === 'completed' &&
        work.executionStatus === 'completed' && (!step.workerId || step.workerId === work.id));
    const matches = workers.filter(work => {
        const receipt = completedResult(store, work);
        const assignment = readOwnedSessionArtifact(store.dataRoot, work.id, 'assignment.json', 65536);
        if (!receipt || !('text' in assignment)) return false;
        try {
            const saved = JSON.parse(receipt.bytes.toString('utf8')), binding = JSON.parse(assignment.text);
            const writer = binding.writerBinding;
            if (work.quotaWriter || step.quotaWriter || writer !== undefined ||
                work.writerRouteSha256 !== undefined || saved.writerRouteSha256 !== undefined ||
                step.boundWriterSha256 !== undefined) {
                if (!writer || typeof writer !== 'object' || Array.isArray(writer) ||
                    writer.route?.stage !== step.stage || writer.route.job !== job.id ||
                    writer.head !== prior.result.commit || writer.branch !== job.branch ||
                    (writer.route.acceptedHead !== undefined && writer.route.acceptedHead !== writer.head) ||
                    (writer.route.pr !== undefined && writer.route.pr !== job.pr) ||
                    digest(writer) !== work.writerRouteSha256 || work.writerRouteSha256 !== saved.writerRouteSha256 ||
                    step.boundWriterSha256 !== undefined && step.boundWriterSha256 !== work.writerRouteSha256) return false;
            }
            return binding.id === work.id && binding.stage === work.stage && binding.role === work.role &&
                binding.claimId === (work.claimId ?? null) && binding.work?.projectId === store.project.id &&
                binding.work?.kind === 'delivery' && binding.work?.id === job.id &&
                (binding.candidate === undefined || binding.candidate?.head === prior.result.commit &&
                    binding.candidate.branch === job.branch) &&
                binding.scope?.repository === store.project.repository && saved.session === work.sessionId &&
                saved.provider === work.provider && isDeepStrictEqual(saved.result, step.result) &&
                (!step.nativeResultSha256 || step.nativeResultSha256 === digest(step.result));
        } catch { return false; }
    });
    if (matches.length !== 1) return;
    const merge = { head: run.head, first: prior.result.commit, base: target.base, ancestor: job.candidateBase! };
    return { merge, eventId: candidate.eventId, jobId: job.id, assignmentId: matches[0].id, resultSha256: digest(step.result),
        writerRouteSha256: matches[0].writerRouteSha256, repository: target.repository,
        workflowId: run.workflowId, workflow: run.id, attempt: run.attempt, inputSha256: digest(merge) };
}

/** A fresh provider poll supplies the independent receipt. It never causes a GitHub read or re-runs a workflow. */
export async function observeWikiRepair(store: Store, execute: typeof command = command, afterCommit?: () => void) {
    if (!store.state.knowledge?.enabled || !store.state.knowledge.wikiCandidates?.length || store.project.provider !== 'github') return;
    for (const run of store.state.github?.runs || []) {
        if (!run.comparison || run.comparison.path !== workflowPath || run.conclusion !== 'success') continue;
        const bound = bind(store, run);
        if (!bound) continue;
        let check: Awaited<ReturnType<typeof checkWikiMerge>>;
        try {
            if (!alreadyObserved(store, bound.merge.head, bound.workflow))
                check = await checkWikiMerge(store.project.repo, bound.merge, execute);
        }
        catch { continue; } // An unavailable Git read can be retried on a later poll.
        if (!isDeepStrictEqual(bound, bind(store, run))) continue;
        const { assignmentId, resultSha256, jobId, inputSha256, repository, workflow, attempt } = bound;
        store.transaction(() => {
            if (check) {
                const corroboration = { ...wikiRepair.registered, repository, workflowId: bound.workflowId, workflow, attempt,
                    head: bound.merge.head, change: check.change, failure: check.failure };
                recordObservedAction(store, wikiRepair, {
                    eventId: bound.eventId, subject: { kind: 'job', id: jobId }, assignmentId,
                    resultSha256, inputSha256, result: check.failure ? 'contradicted' : 'confirmed',
                    reason: check.reason, corroboration,
                });
            }
            const local = store.state.knowledge!;
            // A complete read of a different repair has no applicable evidence. Do not rescan it every poll.
            local.wikiCandidates = local.wikiCandidates?.filter(item => item.eventId !== bound.eventId);
        });
        if (check) afterCommit?.();
    }
}
