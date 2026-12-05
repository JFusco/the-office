import { enqueueCaseReadback } from '../../delivery/recovery/qa-case/selection';
import { GitHubDelivery } from '../../delivery/pipeline/github-delivery';
import { inspectDashboard } from '../../delivery/recovery/dashboard/observation';
import { enqueueDashboardRetirement } from '../../delivery/recovery/dashboard/retire';
import { endCacheInvestigation } from '../../delivery/recovery/cache-disposition/apply';
import { auditStoppedWorkflow } from '../../delivery/recovery/workflow-audit/audit';
import { inspectRetainedCandidate } from '../../delivery/recovery/retained-candidate/assess';
import { admitFreshTarget } from '../../delivery/recovery/fresh-target/admit';
import { integratePublishedTarget } from '../../delivery/recovery/published-target/admit';
import { continuePublishedDraft } from '../../delivery/recovery/unsent-draft/continue-published';
import { admitStaleDraft } from '../../delivery/recovery/stale-draft/admit';
import { enqueueHistoryRetirement } from '../../operations/retire-history';
import { decideImplementation } from '../../jira-azure/implementation-continuation/intent';
import { enqueueMetadataRecovery } from '../../delivery/recovery/pr-metadata-intent';
import { promoteNoteLesson } from '../../knowledge/promote-note-lesson';
import { supersedeSlackDelivery } from '../../conversations/slack/supersede-delivery';
import { TimeClassificationInput } from '../../time/time-classification';
import { TimeScopeInput } from '../../time/time-scope';
import { COST_DECISIONS } from '../../telemetry/reconcile-cost';
import { DiscoveryResumeInput, bindDiscoveryResume } from '../../delivery/recovery/implementation/discovery-recovery';
import { reconcileGoalReportCommand } from '../../leadership/goal-reporting';
import { configureGoalNotices } from '../../leadership/goal-notice-settings';
import { enqueueRequest, enqueueCloseoutReconciliation } from '../../scheduling/requests';
import { reconcileReadRetries } from '../../scheduling/read-retries';
import { configureNotices, retryRecipientLookup } from '../../conversations/notifications';
import { timeLedger } from '../../time/time-ledger';
import { validTicket } from '../projects';
import { jiraBinding } from '../project-bindings';
import type { ServiceContext, RequestContext } from './context';
import { json } from './responses';
import { configureKnowledge, declineLessonIssue, reactivateLesson, retireLesson } from '../../knowledge/lesson-commands';
import { decideOfficeProposal, mirrorOfficeKnowledge, retireOfficeLesson } from '../../knowledge/office-lessons';
import { configureChannelNotices } from '../../conversations/channel-notice';
import { requeueWaitedImplement } from '../../delivery/recovery/implementation/requeue-waited-implement';
import { recoverCTOInput } from '../../conversations/recover-cto-input';
import { recoverItHandoff } from '../../conversations/recover-it-handoff';
import { DATA, ROOT } from '../config';
import { releaseIdentity } from '../release-identity';
import { resumeUnsentDraft } from '../../delivery/recovery/unsent-draft/resume';
import { assertHarnessMayMerge } from '../../delivery/readiness/merge-ceiling';
import { appTrialComment } from '../../github/identity/app-trial/trial-comment';
import { configureTriage } from '../../triage/configure';
import { quotaCheck } from '../../github/quota-hold';
import { command } from '../../workers/process';
import { publicMaintenanceRun } from '../../maintenance/public-maintenance';
import { cmsHandoffAction, cmsHandoffSelection } from '../../maintenance/cms-handoff/selection';
import { verifyCmsHandoff } from '../../maintenance/cms-handoff/verify';
import { cmsSourceCoverageProject } from '../../../src/contracts/cms-source-coverage';

/** POST /api/commands: operator and harness commands for one project. */
export async function commandRoute(req: Request, url: URL, context: ServiceContext & RequestContext): Promise<Response | undefined> {
    const { offices, serviceHealth, itSpecialist, loadedRevision, vite, project, store, engine, conversations, coordinator } = context;
    if (url.pathname === '/api/commands') {
        if (req.method !== 'POST')
            return json({ error: 'POST required' }, 405);
        if (Number(req.headers.get('content-length') || 0) > 4096)
            return json({ error: 'Command is too large' }, 413);
        const body = await req.text();
        if (body.length > 4096)
            return json({ error: 'Command is too large' }, 413);
        const parsed = JSON.parse(body);
        const { action, key, scheduled, notifications, time, merges, replacementProject, replacementId, messageId, checkpointId, head, timeClassification, timeScope, discovery, closeoutSupervisionProof, qaCaseSelection, lessonId, knowledge, channel, slackSupersession, lessonPromotion, prMetadataRecovery, dashboardRetirement, historyRetirement, implementationContinuation, qaHandoff, appTrial, unsentDraft, staleDraft, publishedDraft, publishedTarget, retainedCandidate, workflowAudit, supersededBase } = parsed;
        if (key && (typeof key !== 'string' || !validTicket(store.project, key)))
            return json({ error: 'Issue key does not belong to this project' }, 400);
        switch (action) {
            case 'end-workflow-cache-investigation':
                if (!coordinator) throw new Error('Project delivery owner is unavailable');
                return json(await endCacheInvestigation(new GitHubDelivery(store, engine, coordinator.execute), parsed, url.searchParams.get('project'), () => offices.fenced()), 200);
            case 'audit-stopped-workflow':
                if (url.searchParams.get('project') !== store.project.id || !coordinator)
                    throw new Error('An exact GitHub project is required for stopped workflow audit');
                return json(await auditStoppedWorkflow(new GitHubDelivery(store, engine, coordinator.execute), key, workflowAudit), 200);
            case 'inspect-superseded-base': {
                if (url.searchParams.get('project') !== store.project.id) return json({ kind: 'invalid-request' }, 400);
                const observation = await offices.inspectSupersededBase(store, key, supersededBase);
                return json(observation, observation.kind === 'invalid-request' || observation.kind === 'invalid-subject' ? 400 : 200);
            }
            case 'record-published-target-advance': {
                if (url.searchParams.get('project') !== store.project.id) return json({ kind: 'invalid-request' }, 400);
                const result = await offices.recordPublishedTargetAdvance(store, key, parsed.publishedTargetAdvance,
                    () => releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash }));
                return json(result, result.kind === 'published-target-assessment' ? 200 : 400);
            }
            case 'inspect-retained-candidate':
                if (!coordinator) throw new Error('Project coordinator unavailable');
                return json(await inspectRetainedCandidate(new GitHubDelivery(store, engine, coordinator.execute), key, retainedCandidate), 200);
            case 'integrate-published-target':
                if (publishedTarget?.kind === 'original-stopped-update') {
                    if (url.searchParams.get('project') !== store.project.id || !coordinator)
                        return json({error:'An exact GitHub project is required'}, 400);
                    return json({recovery:await admitFreshTarget(store,key,publishedTarget,command,
                        () => releaseIdentity({root:ROOT,dataRoot:DATA,loadedHash:loadedRevision.hash}),coordinator.sessionBridge)},202);
                }
                return json({ recovery: await integratePublishedTarget(store, key, publishedTarget, command,
                () => releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash })) }, 202);
            case 'continue-published-draft': return json({ recovery: await continuePublishedDraft(store, key, publishedDraft, command,
                () => releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash })) }, 202);
            case 'refresh-stale-draft': return json({ recovery: await admitStaleDraft(store, key, staleDraft, command,
                () => releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash })) }, 202);
            case 'resume-unsent-draft': return json({ recovery: await resumeUnsentDraft(store, key, unsentDraft, command,
                () => releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: loadedRevision.hash })) }, 202);
            // Joe's approved GitHub App trial: checked against the store, config and GitHub, then sent once through Effects.
            case 'app-trial-comment': return json(await appTrialComment(store, command, appTrial), 200);
            case 'continue-saved-implementation': return json(await decideImplementation(store, key, implementationContinuation, engine.implementationOwnership), 202);
            case 'recover-cto-input': return json(recoverCTOInput(store, messageId, DATA), 202);
            case 'recover-it-handoff':
                if (url.searchParams.get('project') !== store.project.id || offices.fenced()) return json({ error: 'An exact project and an open deployment fence are required' }, 409);
                return json(recoverItHandoff(store, messageId), 202);
            case 'inspect-provider-dashboard': {
                if (!coordinator) throw new Error('Project coordinator unavailable');
                const result = await inspectDashboard(new GitHubDelivery(store, engine, coordinator.execute), coordinator, key, head);
                return json({ dashboardRetirement: result.intent, board: result.board }, 200);
            }
            case 'retire-provider-dashboard': {
                if (!coordinator) throw new Error('Project coordinator unavailable');
                const request = await enqueueDashboardRetirement(new GitHubDelivery(store, engine, coordinator.execute), coordinator, key, dashboardRetirement);
                return json({ accepted: true, id: request.id, status: request.status }, 202);
            }
            case 'retire-incomplete-history': return json({ accepted: true, id: enqueueHistoryRetirement(store, historyRetirement).id }, 202);
            case 'reconcile-pr-metadata': { const request = enqueueMetadataRecovery(store, key, prMetadataRecovery); return json({ accepted: true, id: request.id, status: request.status }, 202); }
            case 'promote-note-lesson': {
                const id = promoteNoteLesson(offices.control, store, lessonPromotion);
                mirrorOfficeKnowledge(offices.control, offices.stores().values());
                store.emit('office-knowledge-changed', 'Joe promoted a reviewed note to an active Office-wide lesson.', 'knowledge');
                return json({ accepted: true, id }, 202);
            }
            case 'supersede-slack-delivery': supersedeSlackDelivery(store, slackSupersession); break;
            case 'configure-goal-notifications': configureGoalNotices(store, notifications); break;
            case 'reconcile-goal-report': return json(reconcileGoalReportCommand(store, messageId), 202);
            case 'reconcile-conversation':
                offices.reconcileConversation(store.project.id, messageId, replacementProject, replacementId);
                break;
            case 'check-it': return json({ accepted: true, id: enqueueRequest(store, 'check-it', '', '', 'it').id }, 202);
            case 'activate-checkpoints':
                coordinator!.activate();
                break;
            case 'retry-checkpoint': return json({ accepted: true, id: enqueueRequest(store, action, checkpointId, head || '').id }, 202);
            case 'retry-notice-recipient':
                retryRecipientLookup(store, key);
                break;
            case 'configure-notifications':
                void coordinator!.state;
                configureNotices(store, notifications);
                break;
            case 'reconcile-read-retries':
                reconcileReadRetries(store);
                break;
            case 'defer-non-ready': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-time': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-cost': {
                if (!validTicket(store.project, key || '')) return json({ error: 'Invalid ticket key' }, 400);
                if (!(COST_DECISIONS as readonly string[]).includes(head || '')) return json({ error: 'Decision must be accept-board or abandon' }, 400);
                return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            }
            case 'configure-time': {
                void coordinator!.state;
                if (typeof time?.enabled !== 'boolean' || typeof time?.githubField !== 'boolean')
                    throw new Error('Invalid time settings');
                if (time.cost !== undefined && (typeof time.cost?.githubField !== 'boolean' || store.project.provider !== 'github'))
                    throw new Error('Invalid cost settings');
                const ledger = timeLedger(store);
                if (ledger.enabled && !time.enabled)
                    ledger.disabledSince = new Date().toISOString();
                if (!ledger.enabled && time.enabled && ledger.disabledSince) {
                    (ledger.disabledPeriods ??= []).push({ start: ledger.disabledSince, end: new Date().toISOString() });
                    ledger.disabledSince = undefined;
                }
                ledger.enabled = time.enabled;
                ledger.githubField = time.githubField;
                if (time.cost !== undefined)
                    (ledger.cost ??= { githubField: false, entries: [], baselines: {} }).githubField = time.cost.githubField;
                if (typeof time.jira === 'boolean')
                    ledger.jiraEnabled = time.jira;
                if (time.jira === true && !ledger.jiraActivatedAt) {
                    // Read the binding first: an unbound project throws before activation is recorded.
                    ledger.jiraConnection = `twg:${jiraBinding(store.project).site}`;
                    ledger.jiraActivatedAt = new Date().toISOString();
                }
                store.save();
                break;
            }
            case 'configure-merges': {
                if (store.project.provider !== 'github' || typeof merges?.enabled !== 'boolean')
                    throw new Error('Invalid GitHub merge setting');
                // Turning the switch off stays possible under a human-merge policy.
                if (merges.enabled) assertHarnessMayMerge(store);
                coordinator!.state.merges = { enabled: merges.enabled, authorizedAt: new Date().toISOString() };
                store.emit('merge-policy', merges.enabled ? 'Sam may merge linked issue PRs after current-head review and required checks, then Morgan closes out the issue and board.' : 'Automatic PR merging disabled.', 'pm');
                break;
            }
            case 'retire-lesson': retireLesson(store, lessonId); break;
            case 'configure-knowledge': configureKnowledge(store, knowledge); break;
            case 'configure-channel-notifications': configureChannelNotices(store, channel); break;
            case 'reactivate-lesson': reactivateLesson(store, lessonId); break;
            case 'decline-lesson-issue': declineLessonIssue(store, lessonId); break;
            case 'file-lesson-issue': {
                if (typeof lessonId !== 'string' || !store.state.knowledge?.lessons.some(lesson => lesson.id === lessonId && lesson.repositoryInstruction?.status === 'proposed')) return json({ error: 'Only a proposed AGENTS.md suggestion can be filed' }, 400);
                return json({ accepted: true, id: enqueueRequest(store, 'file-lesson-issue', '', lessonId).id }, 202);
            }
            case 'accept-office-lesson':
            case 'decline-office-lesson':
            case 'retire-office-lesson':
                if (action === 'retire-office-lesson') retireOfficeLesson(offices.control, lessonId); else decideOfficeProposal(offices.control, lessonId, action === 'accept-office-lesson', project);
                mirrorOfficeKnowledge(offices.control, offices.stores().values());
                store.emit('office-knowledge-changed', action === 'accept-office-lesson' ? 'Office-wide lesson accepted; every project now sees it.' : action === 'decline-office-lesson' ? 'Office-wide lesson proposal declined.' : 'Office-wide lesson retired.', 'knowledge');
                break;
            case 'configure-triage':
                if (!coordinator) throw new Error('Project coordination is unavailable');
                return json(await configureTriage(coordinator, parsed.triage, quotaCheck(store.project, engine.quota)));
            case 'configure-human-assignee':
            case 'configure-pickup':
                return json({ error: 'Use the Automatic triage settings' }, 400);
            case 'start-assigned':
                coordinator!.requestWork(key);
                break;
            case 'retry-daily-cto': {
                if (typeof checkpointId !== 'string' || !checkpointId) return json({ error: 'Daily CTO report ID is required' }, 400);
                const report = offices.dailyCTO.queueRecovery(checkpointId);
                return json({ accepted: true, id: report.id, status: report.status }, 202);
            }
            case 'correct-recovery-time': {
                const input = TimeClassificationInput.parse(timeClassification);
                const prior = store.state.coordination!.requests?.find(request => request.action === action && request.head === input.expectedSha256 && request.status === 'completed');
                if (prior) return json({ accepted: true, id: prior.id, status: prior.status }, 202);
                const request = store.transaction(() => { const request = enqueueRequest(store, action, '', input.expectedSha256); request.timeClassification = input; store.save(); return request; });
                return json({ accepted: true, id: request.id }, 202);
            }
            case 'apply-time-scope': {
                const input = TimeScopeInput.parse(timeScope);
                const prior = store.state.coordination!.requests?.find(request => request.action === action && request.head === input.expectedSha256 && ['queued', 'working', 'completed'].includes(request.status));
                if (prior) return json({ accepted: true, id: prior.id, status: prior.status }, 202);
                const request = store.transaction(() => { const request = enqueueRequest(store, action, '', input.expectedSha256); request.timeScope = input; store.save(); return request; });
                return json({ accepted: true, id: request.id }, 202);
            }
            case 'resume-discovery': {
                const input = DiscoveryResumeInput.parse(discovery);
                const previous = store.state.coordination!.requests?.find(request => request.action === action && request.key === key && request.head === head && request.discoveryResume?.noteId === input.noteId && ['queued', 'working', 'completed'].includes(request.status));
                if (previous) return json({ accepted: true, id: previous.id, status: previous.status }, 202);
                const binding = bindDiscoveryResume(store, key, head, discovery);
                const request = store.transaction(() => {
                    const request = enqueueRequest(store, action, key, head);
                    if (request.discoveryResume && JSON.stringify(request.discoveryResume) !== JSON.stringify(binding)) throw new Error('Queued discovery scope differs');
                    request.discoveryResume = binding; store.save(); return request;
                });
                return json({ accepted: true, id: request.id }, 202);
            }
            case 'reconcile-validation':
                if (qaCaseSelection !== undefined) return json({ accepted: true, id: enqueueCaseReadback(store, key, head, qaCaseSelection).id }, 202);
                return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-implementation': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'adopt-candidate': return json({ accepted: true, id: enqueueRequest(store, action, key).id }, 202);
            case 'reconcile-scope-repair':
            case 'reconcile-preparation': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'approve-merge': assertHarnessMayMerge(store); return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-activation':
            case 'reconcile-review': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-base-update': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-closeout': return json({ accepted: true, id: enqueueCloseoutReconciliation(store, key, head || '', closeoutSupervisionProof).id }, 202);
            case 'prepare-pr':
                coordinator!.preparePR(key);
                break;
            case 'repair-pr-conflicts': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'reconcile-pr-link': return json({ accepted: true, id: enqueueRequest(store, action, key, head || '').id }, 202);
            case 'update-candidate-base':
                coordinator!.updateCandidateBase(key);
                break;
            case 'review-candidate':
                coordinator!.recheckCandidate(key);
                break;
            case 'requeue-implement':
                requeueWaitedImplement(store, key);
                break;
            case 'review-pr': {
                const attestation = parsed.metadataAttestation;
                if (attestation !== undefined && (url.searchParams.getAll('project').length !== 1 || url.searchParams.get('project') !== store.project.id || !coordinator))
                    throw new Error('An explicit configured project is required for an operator metadata attestation');
                const approved = coordinator!.recheckPR(key, head, attestation);
                if (approved) return json({ accepted: true, id: approved.id, outcome: approved.consumedBy ? 'consumed' : 'queued' }, 202);
                break;
            }
            case 'review-assignment':
                coordinator!.recheck(key);
                break;
            case cmsHandoffAction: {
                const projects = url.searchParams.getAll('project');
                const selection = cmsHandoffSelection(body, parsed);
                if (projects.length !== 1 || projects[0] !== store.project.id || !cmsSourceCoverageProject(store.project) || !selection || !coordinator)
                    return json({ status: 'held', reason: 'invalid-selection' }, 400);
                const result = await verifyCmsHandoff(store, selection, coordinator.execute, () => offices.fenced());
                return json(result, result.status === 'held' ? 409 : 200);
            }
            case 'maintenance': return json({ accepted: true, run: publicMaintenanceRun(engine.requestMaintenance(scheduled === true)) }, 202);
            case 'check-mail':
                engine.requestMail(scheduled === true);
                break;
            case 'drain':
                store.state.draining = true;
                store.emit('draining', 'New dispatch paused; existing workers may finish.');
                break;
            case 'pause':
                engine.pause();
                break;
            case 'resume':
                engine.unpause();
                break;
            case 'start-pilot': return json({ accepted: true, request: engine.requestDelivery(key, 'start-pilot', undefined, {operator: true}) }, 202);
            case 'resume-ticket': return json({ accepted: true, request: engine.requestDelivery(key, 'resume-ticket', undefined, {qaHandoff, operator: true}) }, 202);
            case 'refresh-azure': return json({ accepted: true, id: enqueueRequest(store, 'refresh').id }, 202);
            case 'activate-nightly':
                return json({ error: 'Scheduled ticket starts have retired. Use Automatic triage.' }, 400);
            default: return json({ error: 'Unknown office command' }, 400);
        }
        store.emit('command-recorded', `${action} recorded by the harness.`);
        return json({ accepted: true, id: store.state.events[0]?.id, action }, 202);
    }
    return undefined;
}
