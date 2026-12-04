import { failedCheckUrl, packageAgeDetail, type FailedCheckDiagnosis, type FailedCheckIdentity } from '../../../src/contracts/failed-check-diagnosis';
import type { TicketJob } from '../../../src/shared';
import { heldBy, quotaCheck } from '../../github/quota-hold';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { readWorkflowBinary } from '../recovery/workflow-audit/transport';
import { completedCheckFailed, selectedFailureSummary, type CurrentChecksFailed } from './current-checks-failed';
import { bindFailedCheck, qualityRunId } from './failed-check-execution';
import { pnpmDefaultEligibility, pnpmPreInstallFingerprint } from './pnpm-age-policy';
import { readPnpmAgeViolation } from './pnpm-age-violation';
import { checkLogLimit, retainedCheckLog } from './retained-check-log';

type Result = { detail: string; diagnosis?: FailedCheckDiagnosis };

function sameExecution(saved: FailedCheckDiagnosis, current: FailedCheckIdentity) {
    return saved.repository === current.repository && saved.pr === current.pr && saved.head === current.head &&
        saved.checkId === current.checkId && saved.runId === current.runId && saved.attempt === current.attempt;
}

function describe(summary: string, diagnosis: FailedCheckDiagnosis): Result {
    const age = diagnosis.packageAge;
    return { detail: age ? summary + packageAgeDetail(age) : summary, diagnosis };
}

/** Read-only, bounded evidence for one selected hosted job. Only the observation path calls this. */
export async function diagnoseFailedCheck(delivery: GitHubDelivery, job: TicketJob, failure: CurrentChecksFailed): Promise<Result> {
    const { store, execute } = delivery, { repository, target } = store.project;
    const summary = selectedFailureSummary(failure, repository);
    const { head, pr: number, failedCheckDiagnosis: cached } = job;
    const pr = failure.automation?.pr;
    const checks = failure.selection.effective.filter(check => check.name === 'quality' && check.app?.slug === 'github-actions');
    const [check] = checks;
    if (checks.length !== 1 || !completedCheckFailed(check) || check.head_sha !== job.head || failure.head !== job.head ||
        pr?.number !== job.pr || pr.head?.sha !== job.head || pr.base?.ref !== target || pr.base?.repo?.full_name !== repository)
        return { detail: summary };

    if (!/^[a-f0-9]{40}$/.test(head)) return { detail: summary };
    const runId = qualityRunId(check, repository);
    if (!runId) return { detail: summary };
    const checkQuota = quotaCheck(store.project, delivery.engine?.quota, ['core']);
    async function read(path: string, limit: number, raw = false) {
        checkQuota();
        const args = ['api', '--hostname', 'github.com', '--method', 'GET', `repos/${repository}/${path}`];
        if (raw) args.push('-H', 'Accept: application/vnd.github.raw+json');
        const { bytes } = await readWorkflowBinary(execute, args, { cwd: store.project.repo, readOnly: true, timeout: 15_000 }, limit);
        return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    }
    const contents = (path: string) => read(`contents/${path}?ref=${head}`, 256 * 1024, true);
    let diagnosis: FailedCheckDiagnosis | undefined;
    try {
        checkQuota();
        const native = await delivery.api(`actions/jobs/${check.id}`);
        checkQuota();
        const run = await delivery.api(`actions/runs/${runId}`);
        const bound = bindFailedCheck(check, native, run, pr, { repository, pr: number, head, checkId: check.id, runId });
        if (!bound) return { detail: summary };
        diagnosis = { ...bound.identity, visible: true };
        if (check.details_url !== failedCheckUrl(repository, runId, check.id)) return { detail: summary };
        if (!bound.install) return describe(summary, diagnosis);
        const { number: stepNumber, started_at: startedAt, completed_at: completedAt } = bound.install;
        diagnosis.step = { number: stepNumber, startedAt, completedAt };
        if (cached && sameExecution(cached, bound.identity) && cached.step?.number === stepNumber &&
            cached.step.startedAt === startedAt && cached.step.completedAt === completedAt) {
            if (cached.packageAge?.eligibleAt && cached.pnpmPreInstallSha256 !== pnpmPreInstallFingerprint(native.steps, bound.install)) {
                const { packageVersion, publishedAt, cutoffAt } = cached.packageAge;
                return describe(summary, { ...diagnosis, packageAge: { packageVersion, publishedAt, cutoffAt } });
            }
            return describe(summary, { ...cached, visible: true });
        }

        const retained = retainedCheckLog(store, job, bound.identity, check, run, pr);
        const age = (retained && readPnpmAgeViolation(retained, bound.install)) ||
            readPnpmAgeViolation(await read(`actions/jobs/${check.id}/logs`, checkLogLimit), bound.install);
        if (!age) return describe(summary, diagnosis);
        const { packageVersion, publishedAt, cutoffAt } = age;
        diagnosis.packageAge = { packageVersion, publishedAt, cutoffAt };
        try {
            const manifest = await contents('package.json');
            const workspace = await contents('pnpm-workspace.yaml');
            const workflow = await contents(bound.path);
            const eligibleAt = pnpmDefaultEligibility({ manifest, workspace, workflow }, bound.install, age, native.steps);
            if (eligibleAt) {
                diagnosis.packageAge.eligibleAt = eligibleAt;
                diagnosis.pnpmPreInstallSha256 = pnpmPreInstallFingerprint(native.steps, bound.install);
            }
        } catch (error) {
            if (heldBy(error)) throw error;
        }
        return describe(summary, diagnosis);
    } catch (error) {
        if (heldBy(error)) throw error;
        return { detail: summary, diagnosis };
    }
}
