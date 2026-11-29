import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { CurrentOfficeQAReportSchema, OfficeQAReportSchema } from '../qa/report-schema';
import { bindGitHubQA, prepareCECQA } from '../qa/prepare-assignment';
import { savedStageCompletion } from '../cec/saved-completion';
import { STAGE_STALL_LIMIT_MS } from './stall-limit';
import { assertContinuableWorktree, continuationPrompt, MAX_CONTINUATIONS, recordedContinuation, stageContinuation } from '../cec/stage-continuation';
import { saveQAReport } from '../qa/save-report';
import { RefusedQAResult } from '../cec/qa/refused-result';
import { stageTimeLimit, qaTimeLimitGuidance } from '../qa/time-limit';
import { isQAStage } from '../qa/assignment';
import { knowledgePromptStore } from '../knowledge/office-state-view';
import { CECReadbackSchema as ReadbackSchema } from '../cec/readback-schema';
import { withCECPreflightPRs } from '../cec/preflight-pr-read';
import { implementationWorkerContext } from '../cec/implementation-continuation/worker-context';
import { verifyContinuationPreservation } from '../cec/implementation-continuation/preservation';
import { az } from '../cec/azure';
import { azureBinding } from '../office/project-bindings';
import { harperHandoff } from '../knowledge/blocker-followups';
import { featureDeliveryContext } from '../features/delivery-binding';
import { REPAIR_DIAGNOSIS } from '../delivery/repairs/delivery-repairs';
import { handsOff } from '../delivery/harness/scope';
import { RESOLUTION_GUIDANCE, HANDS_OFF_RESOLUTION_GUIDANCE } from '../delivery/harness/resolution-guidance';
export { RESOLUTION_GUIDANCE };
import { slackSendPrompt, slackVerifyPrompt } from '../conversations/prompts/slack';
import { itChatPrompt, ctoChatPrompt, cecChatPrompt } from '../conversations/prompts/conversations';
import { cecIntakePrompt, cecReadbackPrompt, cecTransitionPrompt, cecReconcilePrompt } from '../cec/prompts/cec-reads';
import { PrerequisitesSchema } from '../delivery/pipeline/dependencies';
import { cecPrompt } from '../cec/prompts/cec';
export { stageInstructions } from '../cec/prompts/cec';
import { WorkerRuntime } from './worker-runtime';
import { deferredPickup } from '../../src/work/pickup-state';
import { shortSummary } from '../../src/work/work-summary';
import { PICKUP_CHAT } from '../delivery/intake/pickup';
import { assertStrictOutputSchema, completedOutput } from './structured-output';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { z } from 'zod';
import { command } from './process';
import { ROOT, CEC, SKILLS } from '../office/config';
import { sanitize, sanitizeObject } from '../office/security';
import type { Store } from '../store/store';
import { ReplySchema, ConversationResultSchema } from '../conversations/conversations';
import { GOAL_REPORT_GUIDANCE, goalReportContext } from '../leadership/goal-reporting';
import { SlackResultSchema, SlackVerificationSchema } from '../conversations/slack';
import { claudeArguments, ClaudeStream, DEVELOPER_MODEL, DEVELOPER_EFFORT } from './claude';
import type { Role, Stage, Ticket, TeamMessage, SlackDelivery, StageResult } from '../../src/shared';
import { timeReport } from '../../src/timing/timing';
import { ApproachSchema, APPROACH_GUIDANCE, reviewInstructions } from '../delivery/pipeline/approach';
import { contextPacket, PROJECTS, type OfficeCapacity } from '../office/projects';
import { githubFollowupPrompt, canFileGithubIssue, GITHUB_ISSUE_SKILL } from '../github/github-context';
import { workerActivity, toolActivity } from './activity';
import { knowledgeCitationGuidance, KnowledgeCitationsSchema } from '../knowledge/outcomes/worker-citations';
import { lessonPurpose } from '../knowledge/lesson-selection';
import { ReleaseWaitSchema } from './release-wait-schema';
import { knowledgeChatPrompt } from '../knowledge/chat-prompt';
import { harperFolder } from '../knowledge/run-retrospective';
const EvidenceSchema = z.object({ id: z.string(), kind: z.enum(['screenshot', 'browser', 'checks', 'review', 'provider', 'deployment', 'jira', 'pr']), summary: z.string(), path: z.string(), commit: z.string(), environment: z.string(), url: z.string(), observedAt: z.string() }).strict();
const ReceiptSchema = z.object({ id: z.string(), action: z.string(), target: z.string(), verified: z.boolean(), uncertain: z.boolean(), detail: z.string() }).strict();
export const LegacyResultSchema = z.object({ outcome: z.enum(['passed', 'failed', 'blocked', 'reroute']), prerequisites: PrerequisitesSchema, approach: ApproachSchema.nullable(), summary: z.string(), commit: z.string(), evidence: z.array(EvidenceSchema), findings: z.array(z.object({ id: z.string(), summary: z.string(), expected: z.string(), actual: z.string(), status: z.enum(['open', 'fixed', 'verified']), attempts: z.number().int().min(0) }).strict()), receipts: z.array(ReceiptSchema), previewUrl: z.string(), worktree: z.string(), branch: z.string(), prId: z.number().int(), qaRunDir: z.string(), paidRuns: z.number().int().min(0).nullable(), blocker: z.string() }).strict();
export const ResolutionSchema = z.object({ kind: z.enum(['source-repair', 'conflict-repair', 'provider-wait', 'permission', 'scope', 'human-hold', 'uncertain-effect']), findingIds: z.array(z.string()).max(32), evidenceIds: z.array(z.string()).min(1).max(16) }).strict();
export const FreshResultSchema = LegacyResultSchema.extend({ resolution: ResolutionSchema.nullable() }).strict();
/** Current worker output: a provider-wait may name the npm release it waits for. Older saved results still parse as Fresh or Legacy. */
export const CurrentResultSchema = LegacyResultSchema.extend({ resolution: ResolutionSchema.extend({ release: ReleaseWaitSchema.nullable() }).strict().nullable() }).strict();
export const OfficeQAResultSchema = CurrentResultSchema.extend({ qa: CurrentOfficeQAReportSchema.nullable() }).strict();
const citationFields = { knowledgeCitations: KnowledgeCitationsSchema };
export const KnowledgeResultSchema = CurrentResultSchema.extend(citationFields);
export const KnowledgeQAResultSchema = OfficeQAResultSchema.extend(citationFields);
/**
 * A read-only developer's messages-only correction of commits refused for a `[skip release]` package change (#617):
 * replacement full messages for authorized SHAs, which the harness applies. A passing correction names at least one;
 * the harness checks that (`server/delivery/publication/marker-correction.ts`).
 */
export const ReleaseMarkerCorrectionResultSchema = CurrentResultSchema.extend({
    messages: z.array(z.object({ sha: z.string().regex(/^[a-f0-9]{40}$/), message: z.string().min(1) }).strict()).max(100),
}).strict();
export type ReleaseMarkerCorrectionResult = z.infer<typeof ReleaseMarkerCorrectionResultSchema>;
// Read historical artifacts without inserting fields that were absent at dispatch.
const SavedQAResultSchema = CurrentResultSchema.extend({ qa: OfficeQAReportSchema.nullable() }).strict();
export const ResultSchema = z.union([SavedQAResultSchema.extend(citationFields), KnowledgeResultSchema, SavedQAResultSchema, CurrentResultSchema, FreshResultSchema, LegacyResultSchema, ReleaseMarkerCorrectionResultSchema]);
const IntakeSchema = z.object({ tickets: z.array(z.object({ key: z.string(), summary: z.string(), type: z.string(), status: z.string(), statusId: z.string(), assignee: z.string(), subtask: z.boolean(), boardMember: z.boolean(), url: z.string(), updated: z.string() }).strict()), summary: z.string(), complete: z.boolean(), blocker: z.string() }).strict();
export class Agents extends WorkerRuntime {
    override async run<T>(role: Role, task: string, schema: z.ZodType<T>, opts: Parameters<WorkerRuntime['run']>[3] = {}): Promise<T> {
        bindGitHubQA(this.store, opts);
        // Native workers receive one strict object schema; legacy parsing is only for saved results.
        return withCECPreflightPRs(this.store, opts.stage, opts.ticket, task, framed => {
            if (!Object.is(schema, ResultSchema)) return super.run(role, framed, schema, opts);
            const citations = lessonPurpose(opts.stage, this.store.project.provider);
            const output = citations
                ? (opts.officeQA ? KnowledgeQAResultSchema : KnowledgeResultSchema)
                : (opts.officeQA ? OfficeQAResultSchema : CurrentResultSchema);
            const resolution = handsOff(this.store) ? HANDS_OFF_RESOLUTION_GUIDANCE : RESOLUTION_GUIDANCE;
            const guidance = citations ? `\n${knowledgeCitationGuidance}` : '';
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
    async followup(role: Role, message: TeamMessage, brief = '') {
        if (harperHandoff(this.store, message)) return this.run('pm', message.body, ConversationResultSchema, { readOnly: true, ticket: message.ticket, stage: 'conversation-readback', requestId: message.requestId, effortKind: 'administrative', timeout: 15 * 60 * 1000 });
        const promptStore=knowledgePromptStore(this.store);
        const guidance = `\n${GOAL_REPORT_GUIDANCE}`;
        if (role === 'it')
            return this.run('it', itChatPrompt(promptStore, message, brief) + guidance, ConversationResultSchema, { readOnly: true, ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, timeout: 15 * 60 * 1000 });
        if (role === 'knowledge')
            return this.run('knowledge', knowledgeChatPrompt(promptStore, message, brief), ConversationResultSchema, { cwd: harperFolder(this.store, 'chat'), readOnly: true, effortKind: 'administrative', ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, timeout: 15 * 60 * 1000 });
        if (role === 'cto')
            return this.run('cto', ctoChatPrompt(promptStore, message, goalReportContext(this.ctoContext(), message, this.store.project.id), brief) + guidance, ConversationResultSchema, { cwd: message.from === 'pm' ? this.store.project.repo : ROOT, readOnly: true, crossProjectRead: message.from !== 'pm', ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, timeout: 15 * 60 * 1000 });
        if (this.store.project.provider === 'github')
            return this.run(role, githubFollowupPrompt(promptStore, role, message, brief) + guidance, ConversationResultSchema, { cwd: this.store.project.repo, ticket: message.ticket, stage: deferredPickup(this.store.state, message.ticket, defaultPickupStatus(this.store.project)) ? 'deferred-conversation' : message.actionId ? 'conversation-readback' : 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, readOnly: !canFileGithubIssue(role, message, brief), effortKind: canFileGithubIssue(role, message, brief) || message.actionId.startsWith('message:') ? 'administrative' : undefined, timeout: 15 * 60 * 1000 });
        const ticket = message.ticket ? this.store.ticket(message.ticket) : null;
        const history = promptStore.state.messages.filter(m => m.id !== message.id && (message.ticket ? m.ticket === message.ticket : !m.ticket)).slice(-24);
        return this.run(role, cecChatPrompt(promptStore, role, message, brief, ticket, history) + guidance, ConversationResultSchema, { ticket: message.ticket, stage: 'conversation', requestId: message.requestId, enqueuedAt: brief ? undefined : message.createdAt, readOnly: role !== 'pm' || !ticket, timeout: 15 * 60 * 1000 });
    }
    async intake() {
        return this.run('pm', cecIntakePrompt(this.store), IntakeSchema, { readOnly: true, stage: 'intake', timeout: 15 * 60 * 1000 });
    }
    async readback(key: string, continuationContext = '', requestId = '') {
        return this.run('pm', cecReadbackPrompt(this.store, key) + (continuationContext ? `\n${continuationContext}` : ''), ReadbackSchema, { readOnly: true, stage: 'readback', timeout: 15 * 60 * 1000, ticket: key, requestId });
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
        const { officeQA, directory: qaDirectory } = prepareCECQA(this.store, ticket, stage, artifactRoot);
        const prompt = featureDeliveryContext(this.store, ticket.featureBinding) + cecPrompt(this.store, ticket, stage, role, artifactRoot, qaDirectory) + (continued?.prompt || '') + (ticket.repairCycle?.phase === 'diagnosis' && stage === 'code-review' ? `\n${REPAIR_DIAGNOSIS}` : '');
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
                result = await this.run(role, resume ? continuationPrompt(resume.attempt, timeout, resume.stalled) : prompt + (officeQA ? qaTimeLimitGuidance(ticket.approach) : ''), ResultSchema, { officeQA, timeout, inactivityTimeout: STAGE_STALL_LIMIT_MS, ticket: ticket.key, stage, readOnly: featureEnhance, artifactsRoot: artifactRoot, cwd: artifactOnly ? artifactRoot : ticket.worktree || ROOT,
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
        return this.run('pm', cecTransitionPrompt(this.store, ticket, target), ResultSchema, { ticket: ticket.key, stage: 'transition' });
    }
    async reconcile(ticket: Ticket): Promise<StageResult> {
        return this.run('pm', cecReconcilePrompt(this.store, ticket), ResultSchema, { ticket: ticket.key, stage: 'reconcile', readOnly: true });
    }
}
