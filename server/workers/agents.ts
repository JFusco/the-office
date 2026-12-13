import { deliveryHints } from '../knowledge/delivery-hints';
import { TechnicalReviewResultSchema, TechnicalReviewWriterResultSchema } from './stage-result-schema';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { bindGitHubQA, prepareJiraQA } from '../qa/prepare-assignment';
import { savedStageCompletion } from '../jira-azure/saved-completion';
import { STAGE_STALL_LIMIT_MS } from './stall-limit';
import { assertContinuableWorktree, continuationPrompt, MAX_CONTINUATIONS, recordedContinuation, stageContinuation } from '../jira-azure/stage-continuation';
import { saveQAReport } from '../qa/save-report';
import { RefusedQAResult } from '../jira-azure/qa/refused-result';
import { stageTimeLimit, qaTimeLimitGuidance } from '../qa/time-limit';
import { isQAStage } from '../qa/assignment';
import { knowledgePromptStore } from '../knowledge/office-state-view';
import { JiraReadbackSchema as ReadbackSchema } from '../jira-azure/readback-schema';
import { withAzurePreflightPRs } from '../jira-azure/preflight-pr-read';
import { implementationWorkerContext } from '../jira-azure/implementation-continuation/worker-context';
import { verifyContinuationPreservation } from '../jira-azure/implementation-continuation/preservation';
import { az } from '../jira-azure/azure';
import { azureBinding } from '../office/project-bindings';
import { harperHandoff } from '../knowledge/blocker-followups';
import { followupReadOnly } from '../conversations/followup-read-only';
import { featureDeliveryContext } from '../features/delivery-binding';
import { REPAIR_DIAGNOSIS } from '../delivery/repairs/delivery-repairs';
import { handsOff } from '../delivery/harness/scope';
import { RESOLUTION_GUIDANCE, HANDS_OFF_RESOLUTION_GUIDANCE } from '../delivery/harness/resolution-guidance';
export { RESOLUTION_GUIDANCE };
import { slackSendPrompt, slackVerifyPrompt } from '../conversations/prompts/slack';
import { itChatPrompt, ctoChatPrompt, jiraChatPrompt } from '../conversations/prompts/conversations';
import { jiraIntakePrompt, jiraReadbackPrompt, jiraTransitionPrompt, jiraReconcilePrompt } from '../jira-azure/prompts/jira-reads';
import { jiraStagePrompt } from '../jira-azure/prompts/jira-stage';
export { stageInstructions } from '../jira-azure/prompts/jira-stage';
import { WorkerRuntime } from './worker-runtime';
import { deferredPickup } from '../../src/work/pickup-state';
import { shortSummary } from '../../src/work/work-summary';
import { assertStrictOutputSchema, completedOutput } from './structured-output';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { z } from 'zod';
import { command } from './process';
import { ROOT, SKILLS } from '../office/config';
import { sanitize, sanitizeObject } from '../office/security';
import type { Store } from '../store/store';
import { ReplySchema, ConversationResultSchema } from '../conversations/conversations';
import { GOAL_REPORT_GUIDANCE, goalReportContext } from '../leadership/goal-reporting';
import { SlackResultSchema, SlackVerificationSchema } from '../conversations/slack';
import { claudeArguments, ClaudeStream, DEVELOPER_MODEL, DEVELOPER_EFFORT } from './claude';
import type { HumanAction, Role, Stage, Ticket, TeamMessage, SlackDelivery, StageResult } from '../../src/shared';
import { timeReport } from '../../src/timing/timing';
import { contextPacket, PROJECTS, type OfficeCapacity } from '../office/projects';
import { githubFollowupPrompt, canFileGithubIssue, GITHUB_ISSUE_SKILL } from '../github/github-context';
import { workerActivity, toolActivity } from './activity';
import { knowledgeCitationGuidance } from '../knowledge/outcomes/worker-citations';
import { lessonPurpose } from '../knowledge/lesson-selection';
import { knowledgeChatPrompt } from '../knowledge/chat-prompt';
import { harperFolder } from '../knowledge/run-retrospective';
import { CurrentResultSchema, KnowledgeQAResultSchema, KnowledgeResultSchema, OfficeQAResultSchema, ResultSchema } from './stage-result-schema';
export * from './stage-result-schema';
const IntakeSchema = z.object({ tickets: z.array(z.object({ key: z.string(), summary: z.string(), type: z.string(), status: z.string(), statusId: z.string(), assignee: z.string(), subtask: z.boolean(), boardMember: z.boolean(), url: z.string(), updated: z.string() }).strict()), summary: z.string(), complete: z.boolean(), blocker: z.string() }).strict();
export class Agents extends WorkerRuntime {
    readWriterOutbox?: () => HumanAction[];
    override async run<T>(role: Role, task: string, schema: z.ZodType<T>, opts: Parameters<WorkerRuntime['run']>[3] = {}): Promise<T> {
        bindGitHubQA(this.store, opts);
        // Native workers receive one strict object schema; legacy parsing is only for saved results.
        return withAzurePreflightPRs(this.store, opts.stage, opts.ticket, task, framed => {
            if (!Object.is(schema, ResultSchema)) return super.run(role, framed, schema, opts);
            const citations = lessonPurpose(opts.stage, this.store.project.provider);
            const output = opts.technicalReview ? TechnicalReviewResultSchema : opts.technicalReviewWriter ? TechnicalReviewWriterResultSchema : citations
                ? (opts.officeQA ? KnowledgeQAResultSchema : KnowledgeResultSchema)
                : (opts.officeQA ? OfficeQAResultSchema : CurrentResultSchema);
            const resolution = handsOff(this.store) ? HANDS_OFF_RESOLUTION_GUIDANCE : RESOLUTION_GUIDANCE;
            const guidance = (citations ? `\n${knowledgeCitationGuidance}` : '') +
                (opts.technicalReviewWriter ? '\nUse expectedReviewInputs for explicitly required original comparison inputs, with one row per side even if missing or partial. Use coverage=missing or coverage=partial when the exact original bytes are unavailable, and producer=null when original ownership is unresolved. Preserve original locations and any established digest, not the digest of a later replacement. Leave the array empty when the issue did not require a comparison.' : '');
            return super.run(role, `${framed}\n${resolution}${guidance}`, output as unknown as z.ZodType<T>, opts);
        }, args => az(azureBinding(this.store.project), args, true, 55000, this.execute));
    }
    ctoContext: () => unknown = () => ({ projects: [{ project: this.store.project, goals: this.store.state.goals, notes: this.store.state.projectNotes }] });
    async sendSlack(delivery: SlackDelivery, human: Pick<TeamMessage, 'body' | 'ticket' | 'requestId'>) {
        return this.run('pm', slackSendPrompt(this.store, delivery, human), SlackResultSchema, { readOnly: true, slackSend: true, ticket: human.ticket, stage: 'slack-send', requestId: human.requestId, timeout: 10 * 60 * 1000 });
    }
    async verifySlack(delivery: SlackDelivery) {
        return this.run('pm', slackVerifyPrompt(this.store, delivery), SlackVerificationSchema, { readOnly: true, stage: 'slack-verify', requestId: delivery.requestId, ticket: this.store.state.messages.find(m => m.id === delivery.requestId)?.ticket || '', timeout: 10 * 60 * 1000 });
    }
    /**
     * The reply and whether the run was read-only, decided once before it runs: a binding or ticket changed during the run
     * cannot change it. A reply without `readOnly` is read as one that was allowed to write.
     */
    async followup(role: Role, message: TeamMessage, brief = ''): Promise<z.infer<typeof ConversationResultSchema> & { readOnly?: boolean }> {
        const readOnly = followupReadOnly(this.store, role, message, brief);
        return { ...await this.runFollowup(role, message, brief, readOnly), readOnly };
    }
    private async runFollowup(role: Role, message: TeamMessage, brief: string, readOnly: boolean) {
        if (harperHandoff(this.store, message)) return this.run('pm', message.body, ConversationResultSchema, { readOnly, ticket: message.ticket, stage: 'conversation-readback', requestId: message.requestId, effortKind: 'administrative', timeout: 15 * 60 * 1000 });
        const promptStore=knowledgePromptStore(this.store);
        const guidance = `\n${GOAL_REPORT_GUIDANCE}`;
        if (role === 'it')
            return this.run('it', itChatPrompt(promptStore, message, brief) + guidance, ConversationResultSchema, { readOnly, ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: !brief || message.itHandoff ? message.createdAt : undefined, timeout: 15 * 60 * 1000 });
        if (role === 'knowledge')
            return this.run('knowledge', knowledgeChatPrompt(promptStore, message, brief, message.from === 'human' ? this.knowledgeContext : undefined), ConversationResultSchema, { cwd: harperFolder(this.store, 'chat'), readOnly, effortKind: 'administrative', ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, timeout: 15 * 60 * 1000 });
        if (role === 'cto')
            return this.run('cto', ctoChatPrompt(promptStore, message, goalReportContext(this.ctoContext(), message, this.store.project.id), brief) + guidance, ConversationResultSchema, { cwd: message.from === 'pm' ? this.store.project.repo : ROOT, readOnly, crossProjectRead: message.from !== 'pm', ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, timeout: 15 * 60 * 1000 });
        if (this.store.project.provider === 'github')
            return this.run(role, githubFollowupPrompt(promptStore, role, message, brief, this.readWriterOutbox) + guidance, ConversationResultSchema, { cwd: this.store.project.repo, ticket: message.ticket, stage: deferredPickup(this.store.state, message.ticket, defaultPickupStatus(this.store.project)) ? 'deferred-conversation' : message.actionId ? 'conversation-readback' : 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, readOnly, effortKind: canFileGithubIssue(role, message, brief) || message.actionId.startsWith('message:') ? 'administrative' : undefined, timeout: 15 * 60 * 1000 });
        const ticket = message.ticket ? this.store.ticket(message.ticket) : null;
        const history = promptStore.state.messages.filter(m => m.id !== message.id && (message.ticket ? m.ticket === message.ticket : !m.ticket)).slice(-24);
        return this.run(role, jiraChatPrompt(promptStore, role, message, brief, ticket, history) + guidance, ConversationResultSchema, { ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, readOnly, timeout: 15 * 60 * 1000 });
    }
    async intake() {
        return this.run('pm', jiraIntakePrompt(this.store), IntakeSchema, { readOnly: true, stage: 'intake', timeout: 15 * 60 * 1000 });
    }
    async readback(key: string, continuationContext = '', requestId = '') {
        return this.run('pm', jiraReadbackPrompt(this.store, key) + (continuationContext ? `\n${continuationContext}` : ''), ReadbackSchema, { readOnly: true, stage: 'readback', timeout: 15 * 60 * 1000, ticket: key, requestId });
    }
    /** Whether the ticket's interrupted stage would be continued in its stopped session, worktree included. */
    async continuable(ticket: Ticket): Promise<boolean> { return !!await recordedContinuation(this.store, this.execute, ticket, ticket.stage); }
    async stage(ticket: Ticket, stage: Stage, role: Role): Promise<StageResult> {
        const continued = implementationWorkerContext(ticket, stage);
        const artifactRoot = continued?.artifactsRoot || resolve(this.store.dataRoot, 'runs', ticket.runId);
        mkdirSync(artifactRoot, { recursive: true, mode: 0o700 });
        // A run that saved its finished result and was then stopped by the time limit is not run again.
        const adopted = savedStageCompletion(this.store, ticket, stage, ResultSchema);
        if (adopted) {
            const { work, result: saved } = adopted;
            if (saved.qa) saveQAReport(saved, saved.qaRunDir, artifactRoot);
            work.completionAccepted = true; this.store.save();
            this.store.emit('worker-output-recovered', `${ticket.key}: the ${stage} result saved before the time limit is used as the stage result; no work replayed.`, role, ticket.key);
            return saved;
        }
        const { officeQA, directory: qaDirectory } = prepareJiraQA(this.store, ticket, stage, artifactRoot);
        const prompt = featureDeliveryContext(this.store, ticket.featureBinding) + jiraStagePrompt(this.store, ticket, stage, role, artifactRoot, qaDirectory) + (continued?.prompt || '') + (ticket.repairCycle?.phase === 'diagnosis' && stage === 'code-review' ? `\n${REPAIR_DIAGNOSIS}` : '');
        const featureEnhance = !!ticket.featureBinding && stage === 'enhance';
        const artifactOnly = featureEnhance || ['plan', 'plan-review', 'code-review', 'repair-review', 'ci-diagnose'].includes(stage);
        if (continued) await verifyContinuationPreservation(this.store, ticket);
        const timeout = stageTimeLimit(stage, isQAStage(stage), ticket.approach);
        // A developer run stopped by the time limit is continued in its own session, not restarted or reconstructed.
        let resume = stageContinuation(this.store, ticket, stage), result: StageResult;
        for (;;) {
            if (resume) {
                await assertContinuableWorktree(this.execute, ticket);
                this.store.emit('stage-continued', `${ticket.key}: the ${stage} run ${resume.stalled ? 'stalled' : 'stopped at its time limit'}; continuing the same session (${resume.attempt} of ${MAX_CONTINUATIONS}).`, role, ticket.key);
            }
            const before = new Set((this.store.state.workLog || []).map(work => work.id));
            try {
                result = await this.run(role, resume ? continuationPrompt(resume.attempt, timeout, resume.stalled) : prompt + (officeQA ? qaTimeLimitGuidance(ticket.approach) : ''), ResultSchema, { knowledgeHints: resume || continued ? undefined : await deliveryHints(this.store, ticket, ticket.summary, this.execute, this.knowledgeContext), officeQA, timeout, inactivityTimeout: STAGE_STALL_LIMIT_MS, ticket: ticket.key, stage, readOnly: featureEnhance, artifactsRoot: artifactRoot, cwd: artifactOnly ? artifactRoot : ticket.worktree || ROOT,
                    ...(continued ? { requestId: continued.requestId, originalWorkId: continued.originalWorkId } : {}),
                    ...(resume ? { resumeSession: resume.work.id, originalWorkId: resume.work.id } : {}) });
                break;
            }
            catch (error) {
                // Continue only a new time-limit stop; any other failure, or the allowance used up, ends the stage as before.
                // Only the run just made counts, and never across a pause or drain.
                const next = this.store.state.paused || this.store.state.draining ? undefined : stageContinuation(this.store, ticket, stage, undefined, false);
                if (!next || before.has(next.work.id)) throw error;
                resume = next;
            }
        }
        // The worker returned; a report the Office will not save is its own refusal, not a run that died.
        if (officeQA) try { saveQAReport(result, qaDirectory, artifactRoot); } catch (error) { throw new RefusedQAResult(result, error); }
        if (continued) await verifyContinuationPreservation(this.store, ticket, result);
        return result;
    }
    async transition(ticket: Ticket, target: string): Promise<StageResult> {
        return this.run('pm', jiraTransitionPrompt(this.store, ticket, target), ResultSchema, { ticket: ticket.key, stage: 'transition' });
    }
    async reconcile(ticket: Ticket): Promise<StageResult> {
        return this.run('pm', jiraReconcilePrompt(this.store, ticket), ResultSchema, { ticket: ticket.key, stage: 'reconcile', readOnly: true });
    }
}
