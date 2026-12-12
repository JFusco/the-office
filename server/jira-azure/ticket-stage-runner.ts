import { jiraBinding } from '../office/project-bindings';
import { REFUSED_RECEIPT, refusedQA, refusedQABlocker } from './qa/refused-result';
import { captureWorkerKnowledge } from '../knowledge/outcomes/worker-result';
import { captureLearning } from '../knowledge/learning-events';
import { attemptKnowledge } from './attempt-knowledge';
import { unrecordedStageResult } from './unrecorded-result';
import { GATE_REFUSED, gateRefusedPass } from './qa/gate-refused-pass';
import { ownReceipts } from './superseded-receipts';
import { acceptFeatureReview } from '../features/stage-acceptance';
import { approvedDelivery } from '../features/delivery-binding';
import { verifyFeatureEnhance } from '../features/jira-plan-gate';
import { heldApproachLevels } from '../delivery/repairs/held-approach-levels';
import { jiraRepairable, reserveRepair, enqueueRepairDiagnosis, revisedRepair, approachFingerprint, retainRepairEvidence } from '../delivery/repairs/delivery-repairs';
import { bindDelivery } from '../features/delivery-binding';
import { resolve } from 'node:path';
import { recordApproach, reroute, missingApproachStage, stageNeeded } from '../delivery/pipeline/approach';
import { correlatedBuild } from './azure';
import { verifiedTransition } from './transition-readback';
import { advance, resultGate, qaEvidenceGap, publicationEvidenceGap } from './workflow';
import { parkDecision } from './parking/park-ticket';
import { draftHeadMovedForward, movedHeadEvent, recordMovedHead } from './draft-pr-moved-head';
import { confirmsMovedHead, movedHeadUnconfirmed, recordConfirmedHead, routeConfirmedHead } from './confirm-moved-head';
import { applyChangeScope, endChangeScope, scopeOutgrown, statedApproach } from './change-scope';
import { rerouteUnderScope } from './reroute-under-scope';
import { parksInJira } from './parking/parks-in-jira';
import { consecutiveSetupStops, isSetupStop } from './qa/setup-stop-cap';
import { STAGE_ROLE, STAGE_LABELS, type Stage, type StageResult } from '../../src/shared';
import type { Engine } from '../scheduling/engine';
import { stopReason } from '../delivery/pipeline/stop-reason';
import { localReadContractStop, readOnlyFailure, readOnlyStopBlocker, readOnlyStopReason } from './read-only-stop';

const QA_STAGES: Stage[] = ['qa', 'retest', 'staging-qa'];

export async function run(this: Engine, key: string) {
    if (this.busy || this.agents.active.size || !this.store.claim(this.owner))
        return;
    this.busy = true;
    this.heartbeat = setInterval(() => this.store.claim(this.owner), 20000);
    // The returned result this run applies. Marked once applying it has ended, never before: a restart part way through applies it again.
    let adopted: string | undefined;
    try {
        const t = this.store.ticket(key);
        if (!this.store.state.paused) delete t.stop;
        bindDelivery(this.store, t, t.runId);
        let performed = false;
        let priorRole = STAGE_ROLE[t.stage];
        while (!performed && !this.store.state.paused && t.stage !== 'complete') {
            if (['ci', 'ready-for-staging'].includes(t.stage)) {
                const pr = this.store.state.azure.prs.find(p => p.id === t.prId);
                if (t.stage === 'ci') {
                    const policyFailure = pr?.policies.some(p => p.buildId > 0 && ['rejected', 'broken'].includes(p.status));
                    if (policyFailure) {
                        t.stage = 'ci-diagnose';
                        t.blocker = '';
                        this.store.emit('ci-failed', 'Diagnosing the failed Azure policy build before assigning a repair', 'developer', key);
                    }
                    else if (!pr || pr.commit !== t.commit || Date.now() - Date.parse(this.store.state.azure.observedAt) > 90000 || !correlatedBuild(pr, this.store.state.azure.builds)) {
                        t.activity = 'waiting';
                        t.blocker = 'Waiting for required Azure policies on the current PR head';
                        this.store.save();
                        break;
                    }
                    else {
                        t.stage = 'ready-for-staging';
                        t.blocker = '';
                    }
                }
            }
            const stage = t.stage, role = STAGE_ROLE[stage];
            if (stage === 'publish') {
                const gap = publicationEvidenceGap(t, resolve(this.store.dataRoot, 'runs', t.runId));
                if (gap) {
                    t.activity = 'blocked';
                    t.blocker = gap;
                    this.store.emit('publication-blocked', gap, 'pm', key);
                    break;
                }
            }
            if (role !== priorRole)
                this.store.state.lastHandoff = { at: new Date().toISOString(), from: priorRole, to: role, ticket: key };
            priorRole = role;
            performed = true;
            t.activity = 'working';
            this.store.emit('stage-started', STAGE_LABELS[stage], role, key);
            // A result this stage's worker already returned, saved to its attempt but never to the ticket, is taken as is.
            const unrecorded = unrecordedStageResult(this.store, t, stage);
            adopted = unrecorded?.attemptId;
            if (unrecorded) this.store.emit('stage-result-recovered', `${key}: the ${stage} result its worker returned was not on the ticket; it is applied now. No work is run again.`, role, key);
            // A pass the QA gate refused and accepts now is taken as saved, under a new attempt with its own QA comment.
            const refusedPass = unrecorded ? undefined : gateRefusedPass(this.store, t, stage);
            if (refusedPass) this.store.emit('qa-result-reaccepted', `${key}: the saved ${stage} result passes the QA gate that refused it; it is accepted now. No QA run.`, role, key);
            const retained = unrecorded?.result ?? (refusedPass ? t.results[stage] : undefined);
            const recoveredKnowledge = retained && attemptKnowledge(this.store, key, stage, retained);
            const attemptId = unrecorded?.attemptId ?? this.store.begin(t, stage);
            const transition = (jiraBinding(this.store.project).statuses.stages as Partial<Record<Stage, string>>)[stage];
            // Sam's assessment of a revised approach after the repair budget ran out is not a code review of a candidate:
            // the ticket keeps its Jira status until the repair that follows is reviewed.
            const repairDiagnosis = stage === 'code-review' && t.repairCycle?.phase === 'diagnosis';
            if (transition && !unrecorded && !refusedPass && !repairDiagnosis) {
                // A QA stage run again after a setup stop moved nothing: when Jira still shows its status, no PM run is spent on it.
                const held = QA_STAGES.includes(stage) && consecutiveSetupStops(t) > 0 ? await this.jira.statusHeld(t, transition) : undefined;
                const update = held ?? await this.jira.verifyStatus(t, transition, await this.agents.transition(t, transition));
                (t.progressUpdates ??= []).push({ stage, target: transition, at: new Date().toISOString(), result: update });
                this.store.save();
                if (!verifiedTransition(update)) {
                    t.activity = 'blocked';
                    t.blocker = update.blocker || 'PM transition could not be verified';
                    this.store.emit('transition-blocked', t.blocker, 'pm', key);
                    break;
                }
                if (update.receipts.some(r => r.action === 'jira-transition' && r.verified && !r.uncertain)) {
                    t.status = transition;
                    t.statusId = '';
                    t.observedAt = new Date().toISOString();
                }
                this.store.emit('pm-transition', update.summary, 'pm', key);
            }
            if (repairDiagnosis) {
                // The one assessment Sam returned may still be applied if it never reached the ticket; it is never run a second time.
                if (t.repairCycle!.diagnosisAttempted && !unrecorded) throw new Error('Revised-approach assessment already attempted; preserve its result for reconciliation');
                t.repairCycle!.diagnosisAttempted = true; this.store.save();
            }
            let result: StageResult;
            const beforeWorkers = new Set((this.store.state.workLog || []).map(w => w.id));
            try {
                result = unrecorded?.result ?? refusedPass ?? await this.agents.stage(t, stage, role);
                if (t.featureBinding) approvedDelivery(this.store, t.featureBinding);
                acceptFeatureReview(this.store, t, result, stage, beforeWorkers);
                if (stage === 'enhance' && result.outcome === 'passed') await verifyFeatureEnhance(this.store, t, result);
            }
            catch (e) {
                t.activity = 'blocked';
                // A QA worker that returned with nothing unknown left nothing to read back; the Office refused what came back.
                const refused = refusedQA(stage, e);
                const worker = this.store.state.workLog?.filter(w => w.ticket === key && w.stage === stage && !beforeWorkers.has(w.id)).at(-1);
                const readOnly = !refused && !repairDiagnosis && readOnlyFailure(e, worker);
                const localStop = !refused && !repairDiagnosis && localReadContractStop(this.store, t, e, worker);
                t.blocker = refused ? refusedQABlocker(stage, e) : readOnly ? readOnlyStopBlocker(stage, e) :
                    localStop ? `The ${stage} worker stopped before dispatch. ${String(e)}` : `Interrupted stage; external effects require reconciliation. ${String(e)}`;
                if (!refused) t.stop = readOnly ? readOnlyStopReason(e, this.store.state.paused, this.store.clock.now()) :
                    { kind: localStop ? 'unclassified' : 'uncertain-effect', at: this.store.clock.now().toISOString() };
                result = { outcome: 'blocked', summary: t.blocker, commit: t.commit, evidence: [], findings: [], receipts: [{ id: attemptId, action: stage, target: key, verified: false, uncertain: !refused && !readOnly && !localStop, detail: refused ? REFUSED_RECEIPT : 'Worker did not return a verified final result' }], previewUrl: t.previewUrl, worktree: t.worktree, branch: t.branch, prId: t.prId, qaRunDir: '', paidRuns: refused ? refused.paidRuns : null, blocker: t.blocker };
                t.results[stage] = result;
                this.store.finish(attemptId, result);
                this.store.emit('stage-blocked', t.blocker, role, key);
                break;
            }
            const subject = { kind: 'ticket', id: t.runId } as const;
            const workerKnowledge = captureWorkerKnowledge(this.store, subject, key, stage, role, beforeWorkers, result, recoveredKnowledge);
            // No later stage performed the replaced implementation run's action; a restated receipt must not gate that stage's result.
            result.receipts = ownReceipts(t, result.receipts);
            if (QA_STAGES.includes(stage) && result.outcome !== 'reroute') {
                if (result.outcome === 'passed') {
                    const gap = qaEvidenceGap(t, stage, result, resolve(this.store.dataRoot, 'runs', t.runId));
                    if (gap) {
                        result.outcome = 'blocked';
                        result.blocker = `${GATE_REFUSED}${gap}`;
                    }
                }
                try {
                    // A setup stop that tested nothing and leads nowhere says nothing on the ticket. One that parks for a person or sends
                    // the ticket to repair keeps its QA comment: the park is settled against it, and a repair should be explained.
                    if (isSetupStop(result) && !parksInJira(result) && !jiraRepairable(stage, result)) this.store.emit('qa-setup-stop', `${key}: ${stage} stopped in setup before testing anything; no QA comment was posted.`, role, key);
                    else await this.jira.qaComment(t, stage, attemptId, result);
                }
                catch (error) {
                    result.outcome = 'blocked';
                    result.blocker = `QA outcome retained; Jira comment requires read-back: ${String(error)}`;
                    result.receipts.push({ id: `qa-comment:${attemptId}`, action: 'jira-comment', target: t.key, verified: false, uncertain: this.store.getEffect(`qa-comment:${attemptId}`)?.status === 'uncertain', detail: result.blocker });
                }
            }
            const learn = (boundary = false, accepted = true) => captureLearning(this.store, subject, key, stage, attemptId, result, result.summary, 'work', boundary, accepted ? workerKnowledge : undefined);
            this.store.finish(attemptId, result, workerKnowledge && { assignmentId: workerKnowledge.assignmentId, resultSha256: workerKnowledge.resultSha256 });
            if (result.outcome === 'reroute') {
                if ((t.routeChanges = (t.routeChanges || 0) + 1) > 3)
                    throw new Error('Team approach remains unsettled after three route changes; preserve the discussion before continuing');
                reroute(t, stage, rerouteUnderScope(t, result), role);
                learn();
                this.store.emit('approach-changed', `${role} changed the approach: ${t.approach!.reason}`, role, key);
                continue;
            }
            if (repairDiagnosis) {
                // Compared and recorded with the ticket's levels held: a proposal that only names a lighter level is not a changed approach.
                const held = result.approach ? heldApproachLevels(t.approach, result.approach) : undefined;
                const revised = revisedRepair(t.repairCycle!, { ...result, approach: held });
                if (revised?.phase === 'repair' && retainRepairEvidence(result, 'code-review', resolve(this.store.dataRoot, 'runs', t.runId), t.worktree)) {
                    recordApproach(t, held!, role, stage);
                    t.repairCycle = revised;
                    t.repairAttempts = { ...revised.findingAttempts };
                    t.findings = result.findings; t.results[stage] = result; t.evidence.push(...result.evidence);
                    t.attempt++; t.stage = 'repair'; t.activity = 'waiting'; t.blocker = '';
                    learn();
                    this.store.emit('delivery-repair-revised', 'Sam established one changed technical approach; Alex retains ownership and all original repair counters.', role, key);
                    continue;
                }
                t.results[stage] = result; t.evidence.push(...result.evidence);
                t.activity = 'blocked'; t.blocker = result.blocker || 'No permitted changed technical approach was established; Morgan retains the concrete restriction';
                this.store.emit('stage-blocked', t.blocker, role, key);
                break;
            }
            const gatesBefore = new Set((['plan', 'plan-review', 'code-review'] as Stage[]).filter(s => stageNeeded(t, s)));
            // A repair on a verified candidate states the scope for verifying its own change; elsewhere the ticket-wide rule decides.
            const artifactRoot = resolve(this.store.dataRoot, 'runs', t.runId);
            const stated = result.outcome === 'passed' && result.approach ? await statedApproach(this.jira.execute, t, stage, result, artifactRoot) : undefined;
            if (stated === 'ignored') this.store.emit('approach-ignored', `${key}: the approach ${role} stated on ${stage} was not applied; the approach in force stands.`, role, key);
            if (stated === 'ticket') {
                recordApproach(t, result.approach!, role, stage);
                this.store.emit('approach-selected', `${role}: ${result.approach!.reason}`, role, key);
            }
            // A draft pull request opened on a head that moved forward is recorded, and that head goes back to the developer
            // to confirm: it is the same work brought up to date, but nobody has reviewed or tested it.
            if (stage === 'draft-pr' && await draftHeadMovedForward(this.jira.execute, t, result) && !resultGate({ ...t, commit: result.commit }, stage, result, artifactRoot)) {
                t.results[stage] = result; t.evidence.push(...result.evidence);
                recordMovedHead(t, result, this.store.clock.now().toISOString());
                if (!await this.jira.devUpdate(t, stage, attemptId, result))
                    this.store.emit('dev-update-skipped', `${key}: the ${stage} Dev update is not confirmed on the Jira ticket. The stage continues.`, role, key);
                learn();
                this.store.emit('draft-pr-head-moved', movedHeadEvent(t), role, key);
                continue;
            }
            const gap = await movedHeadUnconfirmed(this.jira.execute, t, stage, result) || resultGate(t, stage, result, artifactRoot);
            const endScope = (why: string) => { if (endChangeScope(t, stage, this.store.clock.now().toISOString())) this.store.emit('change-scope-ended', `${key}: ${why}; the ticket's own approach applies again.`, role, key); };
            if (gap && parksInJira(result)) {
                t.results[stage] = result;
                t.evidence.push(...result.evidence);
                if (result.findings.length)
                    t.findings = result.findings;
                await parkDecision(this.store, this.jira.execute, t, stage, attemptId, result);
                break;
            }
            if (gap) {
                t.results[stage] = result;
                t.evidence.push(...result.evidence);
                if (result.findings.length)
                    t.findings = result.findings;
                const repairable = jiraRepairable(stage, result);
                const counters = t.repairAttempts ??= {};
                const unresolved = result.findings.filter(f => f.status !== 'verified');
                if (repairable && unresolved.length) t.repairCycle = reserveRepair(t.repairCycle, unresolved.map(f => f.id), stage, t.commit);
                if (repairable && t.repairCycle?.phase !== 'diagnosis' && unresolved.length && unresolved.every(f => (counters[f.id] || 0) < (t.repairCycle?.approachRevision ? 4 : 2))) {
                    for (const finding of unresolved) {
                        counters[finding.id] = (counters[finding.id] || 0) + 1;
                        finding.attempts = counters[finding.id];
                    }
                    t.attempt++;
                    t.stage = stage === 'plan-review' ? 'plan' : 'repair';
                    t.activity = 'waiting';
                    t.blocker = '';
                    if (t.approachReturnStage && stage !== 'plan-review')
                        t.approachReturnStage = 'retest';
                    learn(false, false);
                    this.store.emit('fix-requested', `Focused fixes requested: ${unresolved.map(f => `${f.id} (${f.attempts}/2)`).join(', ')}`, role, key);
                    continue;
                }
                if (repairable && unresolved.length && t.repairCycle) {
                    t.repairCycle.phase = 'diagnosis';
                    enqueueRepairDiagnosis(this.store, { id: t.runId, key: t.key, head: t.commit, steps: [], repairCycle: t.repairCycle });
                    if (result.resolution?.kind === 'source-repair' && !t.repairCycle.approachRevision && !t.repairCycle.diagnosisAttempted) {
                        // A scoped change that exhausted its repair attempts is assessed and verified at the ticket's own approach.
                        endScope(`the scoped change exhausted its repair attempts after ${stage}`);
                        t.repairCycle.exhaustedApproach = approachFingerprint(t.approach);
                        t.stage = 'code-review'; t.activity = 'waiting'; t.blocker = '';
                        this.store.emit('delivery-repair-diagnosis', 'Sam will assess one revised technical approach; Ellis checks Office operations separately. Alex retains delivery ownership.', role, key);
                        continue;
                    }
                }
                t.activity = 'blocked';
                t.blocker = gap;
                this.store.emit('stage-blocked', gap, role, key);
                break;
            }
            // The Dev update tells people where accepted work stands; whether it reached Jira never changes the stage result.
            // A pass that only confirms a moved head fixed nothing: the draft pull request's update already told people.
            if (['draft-pr', 'repair'].includes(stage) && !confirmsMovedHead(t, stage) && !await this.jira.devUpdate(t, stage, attemptId, result))
                this.store.emit('dev-update-skipped', `${key}: the ${stage} Dev update is not confirmed on the Jira ticket. The stage continues.`, role, key);
            recordConfirmedHead(t, stage, result);
            if (stated === 'scope') {
                if (applyChangeScope(t, result.approach!, role, stage, this.store.clock.now().toISOString(), artifactRoot))
                    this.store.emit('change-scope-set', `${role} scoped the verification of this change: ${t.approach!.reason}`, role, key);
                else this.store.emit('approach-ignored', `${key}: the approach ${role} stated on ${stage} was not applied; the approach in force stands.`, role, key);
            }
            // A scope describes one change; a repair that changed it again without restating the scope returns to the ticket's approach.
            else if (await scopeOutgrown(this.jira.execute, t, stage, result, stated)) endScope('the scoped change was changed again without a new scope');
            advance(t, stage, result);
            routeConfirmedHead(t);
            this.store.emit('stage-passed', result.summary, role, key);
            if (stated === 'ticket' && t.results.implement?.outcome === 'passed') {
                const missing = missingApproachStage(t);
                if (missing && !gatesBefore.has(missing === 'repair-review' ? 'code-review' : missing)) {
                    if (missing !== t.stage)
                        t.approachReturnStage = t.stage;
                    t.stage = missing;
                    t.activity = 'blocked';
                    t.blocker = 'Use reroute before the stage to add gates';
                    this.store.emit('stage-blocked', t.blocker, role, key);
                    break;
                }
            }
            if (stage === 'publish') endScope('the scoped change is published');
            learn(stage === 'ready-for-staging' || stage === 'staging-qa');
            if (stage === 'ready-for-staging') {
                // Ready is a waiting state. A human merge and proven running staging version unlock staging QA.
                t.stage = 'ready-for-staging';
                t.activity = 'waiting';
                t.blocker = 'Awaiting human merge and verified staging deployment';
                this.store.save();
                break;
            }
        }
        if (adopted) t.recoveredAttemptId = adopted;
        if (t.stage === 'complete') {
            t.activity = 'idle';
            this.store.emit('staging-verified', `Deployed change verified using ${t.approach?.validation || 'browser'} evidence. Human release/closure remains separate.`, 'pm', key);
        }
    }
    catch (e) {
        const t = this.store.ticket(key);
        // Applying it failed: the stage runs again rather than applying it a second time.
        if (adopted) t.recoveredAttemptId = adopted;
        t.activity = 'blocked';
        t.blocker = String(e);
        t.stop = stopReason(e, this.store.state.paused, this.store.clock.now());
        this.store.emit('stage-blocked', t.blocker, STAGE_ROLE[t.stage], key);
    }
    finally {
        clearInterval(this.heartbeat);
        this.store.release(this.owner);
        this.busy = false;
        this.store.save();
    }
}
