import { createHash } from 'node:crypto';
import { stripVTControlCharacters } from 'node:util';
import { parse } from 'yaml';
import { z } from 'zod';
import { attemptJobs, graphifyPath, shaPattern, type Run, type WorkflowJob } from './provider-evidence';
import type { AttemptEvidence } from '../../../../src/contracts/workflow-recovery-audit';
import type { WorkflowAuditTransport } from './transport';

const checkoutName = 'Checkout latest main', freshnessName = 'Check map freshness';
const freshnessCommand = 'node scripts/graphify/refresh.cjs --check';
const supportedCheckout = 'actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1';
const supportedSetup = 'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1';

const contents = z.object({ path: z.literal(graphifyPath), type: z.literal('file'), encoding: z.literal('base64'),
    content: z.string().max(64_000), sha: z.string().regex(shaPattern), size: z.number().int().positive().max(32_000) });
const workflow = z.object({
    defaults: z.never().optional(),
    env: z.object({ FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: z.literal(true).optional(), GRAPHIFY_SKIP_HOOK: z.literal('1').optional(), PYTHONHASHSEED: z.union([z.string(), z.number()]).optional(), GRAPHIFY_MAX_WORKERS: z.union([z.string(), z.number()]).optional() }).strict().optional(),
    jobs: z.object({ refresh: z.object({
        defaults: z.never().optional(), env: z.never().optional(), container: z.never().optional(),
        steps: z.tuple([
            z.object({ name: z.literal(checkoutName), uses: z.literal(supportedCheckout),
                with: z.object({ ref: z.literal('main'), 'fetch-depth': z.literal(0), 'persist-credentials': z.literal(false) }).strict() }).strict(),
            z.object({ name: z.literal('Setup Node'), uses: z.literal(supportedSetup),
                with: z.object({ 'node-version': z.string() }).strict() }).strict(),
            z.object({ name: z.literal(freshnessName), id: z.literal('freshness'), run: z.literal(freshnessCommand) }).strict(),
        ]).rest(z.unknown()),
    }) }),
});

export function graphifyDefinition(value: unknown) {
    const parsed = contents.safeParse(value);
    if (!parsed.success) return undefined;
    const { size, content, sha } = parsed.data, bytes = Buffer.from(content, 'base64');
    if (bytes.length !== size || createHash('sha1').update('blob ' + size + '\0').update(bytes).digest('hex') !== sha) return undefined;
    try {
        return workflow.safeParse(parse(bytes.toString('utf8'), { maxAliasCount: 0 })).success
            ? createHash('sha256').update(bytes).digest('hex') : undefined;
    } catch { return undefined; }
}

function within(time: number, step: WorkflowJob['steps'][number]) {
    const beginning = Date.parse(step.started_at || ''), end = Date.parse(step.completed_at || '');
    // The API rounds step times to seconds, while log timestamps have fractional seconds.
    return time >= beginning && time < end + 1000;
}

export function inspectedGraphifyCheckout(job: WorkflowJob, bytes: Buffer) {
    const checkouts = job.steps.filter(step => step.name === checkoutName);
    const checks = job.steps.filter(step => step.name === freshnessName);
    const [checkout] = checkouts, [freshness] = checks;
    if (checkouts.length !== 1 || checks.length !== 1 || checkout.conclusion !== 'success' ||
        freshness.conclusion !== 'success' || checkout.number >= freshness.number) return undefined;
    const lines = stripVTControlCharacters(bytes.toString('utf8')).split(/\r?\n/).map(line => {
        const space = line.indexOf(' ');
        return { time: Date.parse(line.slice(0, space)), text: line.slice(space + 1) };
    });
    const commands = lines.flatMap((line, index) => /^\[command\](?:\S*\/)?git log -1 --format=%H$/.test(line.text) && within(line.time, checkout) ? [index] : []);
    const freshnessGroups = lines.flatMap((line, index) => line.text === '##[group]Run ' + freshnessCommand && within(line.time, freshness) ? [index] : []);
    if (commands.length !== 1 || freshnessGroups.length !== 1) return undefined;
    const [index] = commands, [checkIndex] = freshnessGroups;
    const source = lines[index + 1];
    if (!source || !shaPattern.test(source.text) || !within(source.time, checkout) || index + 1 >= checkIndex ||
        lines.slice(index + 2, checkIndex).some(line => /^\[command\](?:\S*\/)?git (checkout|switch|reset|worktree)\b/.test(line.text))) return undefined;
    return { commit: source.text, checkoutStep: checkout.number, freshnessStep: freshness.number };
}

export async function checkoutObservation(transport: WorkflowAuditTransport, run: Run, workflowSha256: string | undefined, inventory?: WorkflowJob[]): Promise<AttemptEvidence['checkout']> {
    const jobs = inventory ? { value: inventory } : await attemptJobs(transport, run);
    if ('reason' in jobs) return jobs;
    const refresh = jobs.value.filter(job => job.name === 'refresh' && job.status === 'completed');
    if (refresh.length !== 1) return { reason: refresh.length ? 'graphify-job-ambiguous' as const : 'graphify-job-unavailable' as const };
    if (!workflowSha256) return { reason: 'graphify-definition-unavailable' as const };
    const [job] = refresh;
    const logs = await transport.binary('actions/jobs/' + job.id + '/logs', 4 * 1024 * 1024);
    if ('reason' in logs) return logs;
    const value = inspectedGraphifyCheckout(job, logs.value.bytes);
    return value ? { value: { ...value, job: job.id, workflowSha256, logSha256: logs.value.sha256 } } :
        { reason: 'inspected-checkout-unavailable' as const };
}
