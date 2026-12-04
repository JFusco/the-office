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
    const { env, defaults } = scope;
    return defaults?.run?.['working-directory'] !== undefined ||
        scope['working-directory'] !== undefined ||
        [scope.shell, defaults?.run?.shell].some(shell => shell !== undefined && shell !== 'bash') ||
        env !== undefined && (!record(env) || Object.keys(env).some(key =>
            /^(?:pnpm|npm|corepack|xdg|home|path|node_options)/i.test(key)));
}

function nativePredecessors(steps: readonly unknown[], install: InstallStep) {
    return steps.filter(step => !record(step) || !Number.isSafeInteger(step.number) || step.number < install.number);
}

export function pnpmPreInstallFingerprint(steps: readonly unknown[], install: InstallStep) {
    const facts = nativePredecessors(steps, install).map(step => record(step)
        ? [step.number, step.name, step.status, step.conclusion, step.started_at, step.completed_at] : null);
    return createHash('sha256').update(JSON.stringify(facts)).digest('hex');
}

function completedPredecessors(steps: readonly unknown[], install: InstallStep, before: readonly Record<string, any>[]) {
    const native = nativePredecessors(steps, install);
    // The GitHub-hosted runner can prepend its own setup step.
    const setupCount = install.number - before.length - 1;
    if (![0, 1].includes(setupCount) || native.length !== install.number - 1 || !native.every(record)) return;
    native.sort((left, right) => left.number - right.number);
    if (!native.every((step, index) => step.number === index + 1 && step.status === 'completed' &&
        typeof step.started_at === 'string' && typeof step.completed_at === 'string' &&
        Date.parse(step.started_at) <= Date.parse(step.completed_at) && Date.parse(step.completed_at) <= Date.parse(install.started_at))) return;
    if (setupCount && (native[0].name !== 'Set up job' || native[0].conclusion !== 'success')) return;
    const workflowSteps = native.slice(setupCount);
    if (workflowSteps.some((step, index) => typeof before[index].name !== 'string' || step.name !== before[index].name)) return;
    return workflowSteps;
}

function safePredecessors(before: readonly Record<string, any>[], native: readonly Record<string, any>[], corepackIndex: number) {
    let storePath: string | undefined;
    for (const [index, entry] of before.entries()) {
        if (native[index].conclusion === 'skipped' && index !== 0 && index !== corepackIndex) continue;
        if (native[index].conclusion !== 'success') return false;
        if (entry.uses !== undefined) {
            if (typeof entry.uses !== 'string' || !action.test(entry.uses) || entry.run !== undefined) return false;
            if (entry.uses.startsWith('actions/cache@') && (!storePath || entry.with?.path !== storePath)) return false;
        } else if (index === corepackIndex) {
            continue;
        } else if (entry.run === storePathCommand && index > corepackIndex && typeof entry.id === 'string' && /^[\w-]+$/.test(entry.id)) {
            storePath = '${{ steps.' + entry.id + '.outputs.STORE_PATH }}';
        } else if (entry.name !== 'Classify verification scope' || typeof entry.run !== 'string' ||
            createHash('sha256').update(entry.run).digest('hex') !== qualityClassifier) {
            return false;
        }
    }
    return true;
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
        checks[0].with?.repository !== undefined || checks[0].if !== undefined || corepack.length !== 1 || corepack[0].if === false) return;

    // Prior commands/actions can replace the checkout or set the age policy for later steps.
    const native = completedPredecessors(jobSteps, step, before);
    if (!native || !safePredecessors(before, native, before.indexOf(corepack[0]))) return;
    const delay = defaultMinutes * 60_000, cut = Date.parse(age.cutoffAt) + delay;
    if (!installStepContains(step, cut) || cut > age.reportedAt) return;
    return new Date(Date.parse(age.publishedAt) + delay).toISOString();
}
