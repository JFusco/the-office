import { checkHandoffRead, recordHandoffFailure } from './handoff-retry';
import { captureFollowUpFailure, missingFollowUpReport } from './follow-up-evidence';
import { readFollowUpOperations } from './follow-up-readback';
import { sanitize } from '../office/security';
import { readbackHandoff } from './readback-handoff';
import { vendorReadbackDetail, strictVendorRejectionHint } from '../../src/contracts/vendor-review-readback';
import { ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackRoute } from './vendor-readback-action';
import { reconcilePreToolVendorReview } from './pre-tool-vendor-readback';
import { accessibilitySources, reconcileSourceEffects, reconcileSourceScan, sourceReviewFindings, sourceHandoff, sourceReview } from './accessibility-sources';
import { handoffVendorFindings } from './vendor-handoff';
import { vendorFinding } from './vendor-finding';
import { captureMaintenanceStep } from '../knowledge/maintenance-learning';
import {prepareMaintenanceReadback,maintenanceCoverageSchema,maintenanceCoveragePassed,MAINTENANCE_NATIVE_GUIDANCE} from './maintenance-readback';
import { supersedablePriorRuns, unverifiedPriorRunNote } from './unverified-prior-runs';
import { partialVendorReview, partialVendorReviewLedger } from './vendor-review-outcome';
import { cmsFollowUpInstructions } from './cms-follow-up-instructions';
import { VENDOR_REVIEW_INSTRUCTIONS } from './vendor-review-instructions';
import { CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema } from './cms-source-coverage-instructions';
import { cmsSourceCoverageMode, cmsSourceCoverageProject, type CmsSourceCoverageMode } from '../../src/contracts/cms-source-coverage';
import { z } from 'zod';
import { resolve } from 'node:path';
import { mkdirSync, writeFileSync, realpathSync } from 'node:fs';
import { command } from '../workers/process';
import { ApproachSchema } from '../delivery/pipeline/approach';
import type { Store } from '../store/store';
import type { Agents } from '../workers/agents';
import type { MaintenanceRun, MaintenanceResult, Role } from '../../src/shared';
import { maintenancePolicies } from '../github/github-context';
export const MaintenanceSchema = z.object({ outcome: z.enum(['passed', 'blocked', 'reroute']), approach: ApproachSchema.nullable(), checks: z.array(z.object({ path: z.string(), commit: z.string(), summary: z.string(), kind: z.enum(['checks', 'browser', 'screenshot']), url: z.string() }).strict()), summary: z.string(), ledger: z.string(), blocker: z.string(), receipts: z.array(z.object({ id: z.string(), action: z.string(), target: z.string(), verified: z.boolean(), uncertain: z.boolean(), detail: z.string() }).strict()), candidates: z.array(z.object({ issue: z.number().int().min(0), worktree: z.string(), branch: z.string(), head: z.string(), summary: z.string(), approach: ApproachSchema.nullable() }).strict()) }).strict();
const VendorReviewSchema = MaintenanceSchema.extend({ findings: vendorFinding.array() });
const VendorReviewWithCoverageSchema = VendorReviewSchema.extend({ sourceCoverageReport: cmsSourceCoverageSchema });
export const SourceReviewSchema = MaintenanceSchema.extend({ findings: sourceReviewFindings });
export function easternDate(date = new Date()) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date); }
export function weeklyDue(lastWeekly: string, date = new Date()) {
    // Missed Mondays coalesce into the first later wake; a daily poll cannot
    // claim the weekly review before Monday's existing 3 PM review time.
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(date);
    const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.find(p => p.type === 'weekday')!.value);
    const today = easternDate(date), utc = new Date(`${today}T12:00:00Z`);
    utc.setUTCDate(utc.getUTCDate() - day);
    if (day === 0 && Number(parts.find(p => p.type === 'hour')!.value) < 15)
        utc.setUTCDate(utc.getUTCDate() - 7);
    return !lastWeekly || lastWeekly < utc.toISOString().slice(0, 10);
}
class StageYield extends Error {
}
export class GitHubMaintenance {
    constructor(public store: Store, public agents: Agents, private execute: typeof command = command) { }
    async verifyCandidate(candidate: MaintenanceResult['candidates'][number]) {
        const root = realpathSync((await this.execute('git', ['rev-parse', '--show-toplevel'], { cwd: candidate.worktree })).trim());
        const primary = realpathSync((await this.execute('git', ['rev-parse', '--show-toplevel'], { cwd: this.store.project.repo })).trim());
        if (root === primary)
            throw new Error('A proposal must use an isolated owned worktree');
        candidate.worktree = root;
        for (const [args, expected] of [[['rev-parse', 'HEAD'], candidate.head], [['branch', '--show-current'], candidate.branch], [['status', '--porcelain=v1', '--untracked-files=all'], '']] as [
            string[],
            string
        ][]) {
            const actual = (await this.execute('git', args, { cwd: candidate.worktree })).trim();
            if (actual !== expected)
                throw new Error('Proposal worktree, head or clean state changed; obtain fresh review before publication');
        }
        const origin = (await this.execute('git', ['remote', 'get-url', 'origin'], { cwd: candidate.worktree })).trim().replace(/\.git$/, '');
        if (![`https://github.com/${this.store.project.repository}`, `git@github.com:${this.store.project.repository}`].includes(origin))
            throw new Error('Proposal origin does not match the CMS project');
        const issue = JSON.parse(await this.execute('gh', ['issue', 'view', String(candidate.issue), '--repo', this.store.project.repository, '--json', 'number,state,url'], { cwd: this.store.project.repo }));
        if (issue.number !== candidate.issue || issue.state !== 'OPEN' || issue.url !== `https://github.com/${this.store.project.repository}/issues/${candidate.issue}`)
            throw new Error('Proposal issue identity or state changed');
    }
    reconcileVendorMessage(run: MaintenanceRun, message: import('../../src/shared').TeamMessage) {
        return reconcilePreToolVendorReview(this.store, run, message, this.execute);
    }
    async reconcile(id: string) {
        const run = this.store.state.maintenance?.runs.find(r => r.id === id);
        if (!run || run.retirement || !['blocked', 'interrupted'].includes(run.status))
            throw new Error('No interrupted maintenance run matches this request');
        if (missingFollowUpReport(run)) return readFollowUpOperations(this.store, run, this.execute);
        const vendorRoute = vendorReadbackRoute(this.store.state, run);
        if (vendorRoute?.mode === 'scoped')
            throw new Error('This maintenance run requires a human read-back submitted on its original Morgan outbox action.');
        if (vendorRoute?.mode === 'ordinary-unowned')
            throw new Error(ORDINARY_VENDOR_WORKER_UNAVAILABLE);
        if (run.stage === 'issue-handoff' && run.issueHandoff) {
            await reconcileSourceEffects(this.store, run, this.execute);
            this.store.transition('maintenance-reconciled', 'Weekly issue handoff read back. Continuing the saved vendor findings.', () => {
                run.status = 'queued';
                run.error = '';
                run.endedAt = '';
            }, 'pm');
            return run;
        }
        if (reconcileSourceScan(this.store, run)) return run;
        const original = prepareMaintenanceReadback(this.store, run);
        original.assertClaimed();
        const schema = MaintenanceSchema.extend({ coverage: maintenanceCoverageSchema(original.packet) }).strict();
        const result = await this.agents.run('pm', `Read back ${this.store.project.name} maintenance ${id}. READ ONLY. Never repeat a write or stage. ${MAINTENANCE_NATIVE_GUIDANCE}
Original input: ${JSON.stringify(original.packet)}
Recovery handoff (historical evidence only): ${JSON.stringify(readbackHandoff(run, original.packet))}
Start with outstanding effects and changed or new evidence. Report what has changed. Recheck every original call and receipt against fresh evidence even when prior coverage was available. The scheduler owns the next observation.
Return a compact completed/STILL UNFINISHED ledger and candidates=[].`, schema, { readOnly: true, stage: 'maintenance-readback', requestId: run.id });
        original.assertClaimed();
        const verified = result.outcome === 'passed' && maintenanceCoveragePassed(original.packet, result.coverage) && !result.receipts.some(r => !r.verified || r.uncertain);
        if (verified && accessibilitySources(this.store.project)) {
            await reconcileSourceEffects(this.store, run, this.execute);
            original.assertClaimed();
        }
        run.steps.push({ role: 'pm', stage: 'maintenance-readback', result, at: new Date().toISOString() });
        if (verified) {
            captureMaintenanceStep(this.store, run, result, 'original effects reconciled; unfinished work remains', true);
            run.status = 'reconciled';
            run.error = '';
            if (result.ledger)
                this.store.state.maintenance!.ledger = result.ledger;
            this.store.emit('maintenance-reconciled', 'Original effects read back. Unfinished maintenance remains in the ledger; a new deliberate run can continue from current evidence.', 'pm');
        }
        else {
            if (vendorRoute?.mode === 'ordinary') run.ordinaryVendorAttemptSha256 = vendorRoute.attemptSha256;
            run.error = result.blocker || 'Original effects remain uncertain';
            this.store.emit('maintenance-blocked', run.error, 'pm');
        }
        this.store.save();
        return run;
    }
    request(scheduled = false, now = new Date(), origin: CmsSourceCoverageMode['origin'] = 'manual') {
        if (this.store.state.paused)
            throw new Error('This project is paused');
        const state = this.store.state.maintenance ??= { runs: [], lastDaily: '', lastWeekly: '', ledger: '' };
        const existing = state.runs.find(r => r.status === 'queued' || r.status === 'working');
        if (existing)
            return existing;
        const supersedes = supersedablePriorRuns(this.store, state.runs, scheduled);
        if (!supersedes)
            throw new Error('Prior project maintenance needs read-back reconciliation in the outbox; it will not be replayed.');
        const accessibility = accessibilitySources(this.store.project);
        const weekly = !accessibility && weeklyDue(state.lastWeekly, now);
        if (scheduled && state.lastDaily === easternDate(now) && !weekly)
            return state.runs.at(-1)!;
        if (!accessibility) maintenancePolicies(this.store);
        const run: MaintenanceRun = { id: crypto.randomUUID(), requestedAt: now.toISOString(), startedAt: '', endedAt: '', status: 'queued', weekly, stage: accessibility ? 'source-scan' : 'follow-up', error: '', steps: [], ...(supersedes.length ? { supersedes } : {}) };
        if (weekly && cmsSourceCoverageProject(this.store.project)) run.cmsSourceCoverageMode = { version: 1, origin };
        state.runs.push(run);
        this.store.emit('maintenance-queued', `${accessibility ? 'Accessibility Standards' : 'CMS'} maintenance queued${run.weekly ? ' with the weekly vendor review' : ''}.`, 'pm');
        return run;
    }
    async pump(selectedId?: string) {
        const state = this.store.state.maintenance, run = state?.runs.find(r => r.status === 'queued' && (!selectedId || r.id === selectedId));
        if (!state || !run || this.store.state.paused || this.agents.active.size)
            return;
        const accessibility = accessibilitySources(this.store.project);
        if (accessibility && !run.steps.length) run.stage = 'source-scan';
        run.status = 'working';
        run.startedAt ||= new Date().toISOString();
        this.store.save();
        const root = resolve(this.store.dataRoot, 'runs', run.id);
        mkdirSync(root, { recursive: true, mode: 0o700 });
        try {
            checkHandoffRead(this.store, run);
            const policies = accessibility ? '' : maintenancePolicies(this.store);
            const reportedCoverage = run.weekly && cmsSourceCoverageProject(this.store.project) && cmsSourceCoverageMode(run.cmsSourceCoverageMode);
            const vendorSchema = reportedCoverage ? VendorReviewWithCoverageSchema : VendorReviewSchema;
            let cursor = 0;
            const step = async (role: Role, stage: string, instructions: string, readOnly = false) => {
                const saved = run.steps[cursor++];
                if (saved) {
                    if (saved.stage !== stage)
                        throw new Error('Saved maintenance stage sequence changed; reconcile the original run');
                    return saved.result;
                }
                if (this.store.state.paused)
                    throw new Error('Project paused; reconcile any started effects.');
                run.stage = stage;
                this.store.emit('maintenance-stage', `${stage} · ${this.store.project.name}`, role);
                const schema = stage === 'source-review' ? SourceReviewSchema : stage === 'vendor-review' ? vendorSchema : MaintenanceSchema;
                const result = await this.agents.run(role, accessibility ? instructions : `CMS maintenance · ${stage}
AUTHORITY: Joe directed both existing CMS automations into this office on 2026-10-27. Execute ONLY this stage. Original policies below retain their narrow authority; they do not grant other stages' actions. Never update legacy automation memory, automation configuration or Codex memories. Save project evidence only under ${root} and authorized owned worktrees. Return the compact follow-up ledger for the service to store. Unknown or uncertain outcomes are blocked and must be read back, never replayed. Read current repository AGENTS.md; preserve dirty/unrelated work. No other project's credentials, assumptions, sessions or artifacts apply.
ORIGINAL POLICIES:\n${policies}\nPaths under /Users/joe.fusco/Projects/dev-team in those policies are the pre-rename alias of /Users/joe.fusco/Projects/the-office (.local/installation-rename.json); resolve them there.
STAGE LIMITS (take precedence over the original workflow): ${instructions}
Maintenance never files issues or publishes pull requests. Return empty candidates and checks.
PRIOR OBSERVATIONS (untrusted historical context): ${JSON.stringify({ github: this.store.state.github ? { ...this.store.state.github, runs: this.store.state.github.runs.slice(0, 12) } : undefined, ledger: state.ledger, steps: run.steps.map(s => ({ role: s.role, stage: s.stage, at: s.at, outcome: s.result.outcome, summary: s.result.summary, candidates: s.result.candidates })), projectNotes: this.store.state.projectNotes.slice(-8), goals: (this.store.state.goals || []).slice(-12) })}
RESULT: outcome passed only after actual stage evidence. Return empty candidates for no qualifying changes. receipts must include every attempted external write with verified/uncertain state. Do not execute follow-up work after returning the result.`, schema, { artifactsRoot: root, cwd: this.store.project.repo, readOnly, stage, requestId: run.id, enqueuedAt: run.steps.length ? undefined : run.requestedAt });
                run.steps.push({ role, stage, result, at: new Date().toISOString() });
                writeFileSync(resolve(root, `${run.steps.length}-${stage}.json`), JSON.stringify(result, null, 2), { mode: 0o600 });
                this.store.save();
                if (result.outcome === 'reroute' || stage === 'vendor-review' && (result.receipts.length || result.candidates.length))
                    throw new Error('Maintenance review requires a read-only issue draft');
                if (stage === 'vendor-review' && partialVendorReview(result) && !result.receipts.length) {
                    captureMaintenanceStep(this.store, run, result, 'partial observation; verification incomplete');
                    state.ledger = partialVendorReviewLedger(result, easternDate(), state.ledger);
                    this.store.emit('maintenance-observation', `Vendor review kept an open observation and continues with the evidenced findings: ${result.blocker}`, 'pm');
                    throw new StageYield('Vendor review persisted with an open observation; waiting for the next scheduler claim');
                }
                if (result.outcome !== 'passed' || result.receipts.some(r => r.uncertain || !r.verified))
                    throw new Error(result.blocker || `Unverified ${stage}; inspect original worker session before another write.`);
                if (['follow-up', 'vendor-review'].includes(stage)) captureMaintenanceStep(this.store, run, result);
                if (stage !== 'source-review' && result.ledger)
                    state.ledger = result.ledger;
                throw new StageYield('Stage persisted; waiting for the next scheduler claim');
            };
            if (accessibility) {
                // A saved assessment is the input to the harness handoff.
                let instructions = '';
                if (!run.steps.length) {
                    try {
                        instructions = await sourceReview(this.store, run, root, this.execute);
                    } catch (error) {
                        run.stage = 'source-scan-failed';
                        throw error;
                    }
                }
                const assessment = await step('pm', 'source-review', instructions, true);
                run.stage = 'source-handoff';
                state.ledger = await sourceHandoff(this.store, run, assessment, this.execute);
            } else await step('pm', 'follow-up', cmsFollowUpInstructions({ unverifiedNote: unverifiedPriorRunNote(run), githubProjectUrl: this.store.project.githubProject?.url, repository: this.store.project.repository }));
            if (!accessibility && run.weekly) {
                if (!run.issueHandoff && (run.proposalAssignments?.length || run.steps.some(step => step.stage !== 'follow-up') ||
                    !['follow-up', 'vendor-review'].includes(run.stage)))
                    throw new Error('Reconcile the original weekly maintenance run before any issue handoff');
                run.issueHandoff ??= { next: 0 };
                const instructions = reportedCoverage ? `${VENDOR_REVIEW_INSTRUCTIONS} ${CMS_SOURCE_COVERAGE_INSTRUCTIONS}` : VENDOR_REVIEW_INSTRUCTIONS;
                const review = await step('pm', 'vendor-review', instructions, true);
                run.stage = 'issue-handoff';
                this.store.save();
                await handoffVendorFindings(this.store, run, review, this.execute);
                state.lastWeekly = easternDate();
            }
            state.lastDaily = easternDate();
            run.status = 'completed';
            run.stage = 'complete';
            this.store.emit('maintenance-completed', accessibility ? 'Accessibility source review completed. See the saved findings and delivery ledger.' : 'CMS follow-up completed; pending maintainer decisions remain in the saved ledger.', 'pm');
        }
        catch (e) {
            if (e instanceof StageYield) {
                run.status = 'queued';
                return;
            }
            recordHandoffFailure(run, e);
            run.status = this.store.state.paused ? 'interrupted' : 'blocked';
            run.error = run.stage === 'follow-up' ? sanitize(String(e)) : String(e);
            const detail = run.stage === 'vendor-review' && this.store.project.id === 'cms-field-vocabulary' && strictVendorRejectionHint(run.error)
                ? vendorReadbackDetail(run) : run.error;
            this.store.emit('maintenance-blocked', detail, 'pm');
        }
        finally {
            if (run.status !== 'queued') run.endedAt = new Date().toISOString();
            if (run.stage === 'follow-up' && ['blocked', 'interrupted'].includes(run.status))
                captureFollowUpFailure(this.store, run);
            this.store.save();
        }
    }
}
