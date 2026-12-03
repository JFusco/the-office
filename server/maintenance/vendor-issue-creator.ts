import type { EffectIntent, OfficeProject } from '../../src/shared';
import type { FeatureOperation } from '../../src/contracts/features';
import type { PublicationReceipt } from '../features/publication';

type SavedCreate = { operation: FeatureOperation; marker: string; key: string };
type Issue = { number: number; html_url: string; body: string | null; user?: { login: string; id: number } };

export function weeklyAppCreate(project: OfficeProject, intent: Readonly<EffectIntent> | undefined) {
    return project.id === 'cms-field-vocabulary' && intent?.writer?.principal === 'app' && intent.work.kind === 'maintenance' &&
        intent.operation === 'github-issue-create' && intent.id.startsWith('cms-issue:');
}

/** Verify the list and the exact GET against the same saved writer and issue. Only an attempted row can retain a POST response. */
export async function readVendorIssueCreator(project: OfficeProject, intent: Readonly<EffectIntent>,
    list: () => Promise<Issue[]>, get: (key: string) => Promise<Issue>,
    verify: (issue: Issue, receipt: PublicationReceipt) => Promise<boolean>) {
    const writer = intent.writer, payload = intent.payload as SavedCreate, saved = intent.receipt as PublicationReceipt | null;
    const refused = { verified: false, receipt: saved ?? { key: '', url: '' } };
    if (!weeklyAppCreate(project, intent) || !writer || !intent.dispatchedAt || !['dispatching', 'uncertain'].includes(intent.status) ||
        intent.authorization !== 'office-harness' || writer.operation !== 'issue-create' ||
        writer.projectId !== project.id || intent.work.projectId !== project.id ||
        intent.target !== project.repository || writer.repository !== project.repository ||
        writer.binding.adapter !== intent.operation || writer.binding.target !== intent.target ||
        !writer.login?.trim() || typeof writer.botId !== 'number' || !Number.isSafeInteger(writer.botId) || writer.botId <= 0) return refused;
    if (payload?.operation?.kind !== 'create' || payload.operation.id !== intent.id || payload.key !== '' ||
        !/^<!-- office-cms-finding:[a-f0-9]{64} -->$/.test(payload.marker)) return refused;
    const base = 'cms-issue:' + payload.marker;
    if (intent.id !== base && !(intent.id.startsWith(base) && /^:retry-[1-9]\d*$/.test(intent.id.slice(base.length)))) return refused;
    const issues = await list();
    if (issues.some(issue => issue.body !== null && typeof issue.body !== 'string')) return refused;
    const marked = issues.filter(issue => issue.body?.split(/\r?\n/).some(line => line.trim() === payload.marker));
    if (marked.length !== 1) return refused;
    const [listed] = marked;
    if (!Number.isSafeInteger(listed.number) || listed.number <= 0) return refused;
    const key = 'GH-' + listed.number, url = `https://github.com/${project.repository}/issues/${listed.number}`;
    if (saved !== null && (saved.key !== key || saved.url !== url || saved.cmsCreateOrigin !== undefined && saved.cmsCreateOrigin !== 'post')) return refused;
    const receipt: PublicationReceipt = { key, url, cmsCreateOrigin: saved === null ? 'discovery' : 'post' };
    const matches = (issue: Issue) => issue.user?.login === writer.login && issue.user.id === writer.botId && verify(issue, receipt);
    if (!await matches(listed) || !await matches(await get(key))) return refused;
    return { verified: true, receipt, requireUnchangedIntent: true };
}
