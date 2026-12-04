import { createHash } from 'node:crypto';
import { parse } from 'yaml';
import { installStepContains, type InstallStep, type TimedAgeViolation } from './pnpm-age-violation';

const defaultMinutes = 1440; // pnpm 11.29.0's default minimumReleaseAge.
const installCommand = 'pnpm install --frozen-lockfile';
const corepackCommand = 'corepack enable && corepack install';
const storePathCommand = 'echo "STORE_PATH=$(pnpm store path --silent)" >> "$GITHUB_OUTPUT"';
const ref = '${{ github.event.pull_request.head.sha || github.sha }}';
const policySetting = /^(?:minimumreleaseage.*|referencetime|configdir|userconfig|workspaceDir|packagemanagerstrict.*)$/i;
// The audited Quality classifier only reads Git and sets GITHUB_OUTPUT. An edited script needs new evidence.
const qualityClassifier = '2b791858a08d36f0a98c4cb5c4a74808133444eda29d8f3dda570c0b1c7c421f';
const action = /^actions\/(checkout|setup-node|cache)@[a-f0-9]{40}$/;

function record(value: unknown): value is Record<string, any> {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function decodeYaml(text: string) {
    const value = parse(text, { maxAliasCount: 0 });
    if (!record(value)) throw new Error('Expected a YAML mapping');
    return value;
}

function overrides(scope: any) {
    const env = scope.env;
    return scope.defaults?.run?.['working-directory'] !== undefined ||
        scope['working-directory'] !== undefined ||
        env !== undefined && (!record(env) || Object.keys(env).some(key =>
            /^(?:pnpm|npm|corepack|xdg|home|path|node_options)/i.test(key)));
}

function earlierStep(steps: readonly unknown[], name: unknown, install: InstallStep, conclusion: string) {
    if (typeof name !== 'string') return false;
    const matching = steps.filter((step): step is Record<string, any> => record(step) && step.name === name);
    const [step] = matching;
    return matching.length === 1 && Number.isSafeInteger(step.number) && step.number > 0 && step.number < install.number &&
        steps.filter(entry => record(entry) && entry.number === step.number).length === 1 &&
        step.status === 'completed' && step.conclusion === conclusion &&
        typeof step.started_at === 'string' && typeof step.completed_at === 'string' &&
        Date.parse(step.started_at) <= Date.parse(step.completed_at) && Date.parse(step.completed_at) <= Date.parse(install.started_at);
}

/** Corroborate pnpm's default against visible exact-head settings and the failed step's clock. */
export function pnpmDefaultEligibility(sources: { manifest: string; workspace: string; workflow: string },
    step: InstallStep, age: TimedAgeViolation, jobSteps: readonly unknown[]): string | undefined {
    const manifest = JSON.parse(sources.manifest);
    const workspace = decodeYaml(sources.workspace), workflow = decodeYaml(sources.workflow);
    if (!record(manifest)) throw new Error('Expected a package manifest object');
    if (manifest.packageManager !== 'pnpm@11.29.0' || Object.keys(workspace).some(key => policySetting.test(key.replace(/[-_]/g, ''))) ||
        overrides(workflow)) return;

    const job = workflow.jobs?.quality;
    if (!record(job) || job.name !== 'quality' || job['runs-on'] !== 'ubuntu-latest' || job.container || job.services ||
        overrides(job) || !Array.isArray(job.steps)) return;
    const installs = job.steps.flatMap((entry: any, index: number) => entry?.name === 'Install dependencies' ? [index] : []);
    if (installs.length !== 1) return;
    const index = installs[0], install = job.steps[index], before = job.steps.slice(0, index);
    if (install.run !== installCommand || install.uses || overrides(install) ||
        before.some((entry: any) => !record(entry) || overrides(entry))) return;
    const checks = before.filter((entry: any) => typeof entry.uses === 'string' && entry.uses.startsWith('actions/checkout@'));
    const corepack = before.filter((entry: any) => entry.run === corepackCommand && entry.uses === undefined);
    if (checks.length !== 1 || before[0] !== checks[0] || checks[0].with?.ref !== ref || checks[0].with?.path !== undefined ||
        checks[0].with?.repository !== undefined || checks[0].if !== undefined || corepack.length !== 1 || corepack[0].if === false ||
        !earlierStep(jobSteps, checks[0].name, step, 'success') || !earlierStep(jobSteps, corepack[0].name, step, 'success')) return;

    // Prior commands/actions can replace the checkout or set the age policy for later steps.
    const unsafe = before.some((entry: any) => {
        if (entry.uses !== undefined) return typeof entry.uses !== 'string' || !action.test(entry.uses) || entry.run !== undefined;
        if (entry.run === corepackCommand || entry.run === storePathCommand || earlierStep(jobSteps, entry.name, step, 'skipped')) return false;
        // The native job marks the other conditional verification branch skipped on the observed full run.
        return entry.name !== 'Classify verification scope' || typeof entry.run !== 'string' ||
            createHash('sha256').update(entry.run).digest('hex') !== qualityClassifier ||
            !earlierStep(jobSteps, entry.name, step, 'success');
    });
    if (unsafe) return;
    const delay = defaultMinutes * 60_000, cut = Date.parse(age.cutoffAt) + delay;
    if (!installStepContains(step, cut) || cut > age.reportedAt) return;
    return new Date(Date.parse(age.publishedAt) + delay).toISOString();
}
