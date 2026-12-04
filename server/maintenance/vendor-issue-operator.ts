import { retryRead } from '../delivery/harness/read-retry';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { changeDigest } from '../github/identity/write-boundary';
import type { FeatureOperation } from '../../src/contracts/features';
import type { EffectIntent, OfficeProject } from '../../src/shared';
import type { PublicationReceipt } from '../features/publication';
import type { EffectReadback } from '../store/effects';

type Row = Record<string, unknown>;
type IssueRow = Row & { number: number; body: string | null };
type ReadMode = 'immediate' | 'reconcile';
type Result = EffectReadback<PublicationReceipt>;
type Reason = NonNullable<Result['reason']>;
type Reads = {
    viewer: () => Promise<unknown>;
    issue: (key: string) => Promise<unknown>;
    inventory: () => Promise<unknown[]>;
    verifyContent: (issue: Row, receipt: PublicationReceipt, operation: FeatureOperation) => Promise<boolean>;
};

export class IncompleteIssueInventory extends Error {
    constructor() { super('Incomplete GitHub issue coverage'); }
}

const object = (value: unknown): value is Row => !!value && typeof value === 'object' && !Array.isArray(value);
const issueNumber = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
const hasMarker = (body: unknown, marker: string) =>
    typeof body === 'string' && body.split(/\r?\n/).some(line => line.trim() === marker);
const issueUrl = (project: OfficeProject, number: number) => `https://github.com/${project.repository}/issues/${number}`;

function savedCreate(project: OfficeProject, intent: Readonly<EffectIntent>) {
    if (project.id !== 'cms-field-vocabulary' || intent.work?.kind !== 'maintenance' ||
        intent.work.projectId !== project.id || intent.target !== project.repository ||
        intent.operation !== 'github-issue-create' || intent.authorization !== 'office-harness' ||
        !intent.dispatchedAt || !['dispatching', 'uncertain'].includes(intent.status)) return;
    const payload = intent.payload as { key?: unknown; marker?: unknown; operation?: FeatureOperation } | undefined;
    const marker = payload?.marker, operation = payload?.operation;
    if (payload?.key !== '' || operation?.kind !== 'create' || operation.id !== intent.id ||
        typeof marker !== 'string' || !/^<!-- office-cms-finding:[a-f0-9]{64} -->$/.test(marker) ||
        !object(intent.expectedState) || intent.expectedState.marker !== marker ||
        !hasMarker(operation.payload?.body, marker)) return;
    const base = 'cms-issue:' + marker;
    if (intent.id !== base && !(intent.id.startsWith(base) && /^:retry-[1-9]\d*$/.test(intent.id.slice(base.length)))) return;
    const writer = intent.writer;
    if (writer === undefined) return { login: OPERATOR_LOGIN, marker, operation };
    if (writer?.principal !== 'operator' || writer.projectId !== project.id || writer.repository !== project.repository ||
        writer.operation !== 'issue-create' || writer.grant?.kind !== 'operator' ||
        typeof writer.login !== 'string' || !writer.login.trim() ||
        writer.binding?.adapter !== intent.operation || writer.binding.target !== intent.target ||
        writer.binding.expectedDigest !== undefined && writer.binding.expectedDigest !== changeDigest(intent)) return;
    return { login: writer.login, marker, operation };
}

function knownIssue(project: OfficeProject, receipt: unknown): number | undefined {
    if (!object(receipt) || typeof receipt.key !== 'string' || !/^GH-[1-9]\d*$/.test(receipt.key)) return;
    const number = Number(receipt.key.slice(3));
    if (issueNumber(number) && receipt.url === issueUrl(project, number)) return number;
}

/** Check CMS operator metadata before the shared reconciliation boundary selects credentials. */
export function invalidVendorIssueOperatorIntent(project: OfficeProject, intent: Readonly<EffectIntent>): boolean {
    return project.id === 'cms-field-vocabulary' && intent.id.startsWith('cms-issue:') &&
        intent.writer?.principal !== 'app' && !savedCreate(project, intent);
}

/** Verify the original attempted CMS issue creation without replaying its provider effect. */
export async function readVendorIssueOperator(project: OfficeProject, intent: Readonly<EffectIntent>, reads: Reads,
    mode: ReadMode): Promise<Result> {
    const original = intent.receipt as PublicationReceipt | null | undefined;
    const refused = (reason: Reason): Result => ({ verified: false, reason, receipt: original ?? { key: '', url: '' } });
    const saved = savedCreate(project, intent);
    if (!saved) return refused('invalid-intent');
    const known = original == null ? undefined : knownIssue(project, original);
    if (original != null && known === undefined) return refused('invalid-receipt');

    const verifyIssue = async (row: unknown, receipt: PublicationReceipt): Promise<Reason | undefined> => {
        if (!object(row) || row.number !== Number(receipt.key.slice(3)) || row.html_url !== receipt.url ||
            row.pull_request || row.state !== 'open') return 'identity-mismatch';
        if (!object(row.user) || row.user.login !== saved.login) return 'author-mismatch';
        if (!hasMarker(row.body, saved.marker)) return 'marker-mismatch';
        try {
            if (!await reads.verifyContent(row, { key: receipt.key, url: receipt.url }, saved.operation)) return 'content-mismatch';
        } catch { return 'content-mismatch'; }
    };
    const verifyExact = async (receipt: PublicationReceipt) => {
        let issue: unknown;
        try { issue = await reads.issue(receipt.key); }
        catch { return 'exact-read-refused' as const; }
        return verifyIssue(issue, receipt);
    };
    const observe = async (): Promise<Result | null> => {
        let viewer: unknown;
        try { viewer = await reads.viewer(); }
        catch { return refused('reader-unavailable'); }
        if (!object(viewer) || typeof viewer.login !== 'string' || !viewer.login.trim()) return refused('reader-unavailable');
        if (viewer.login !== saved.login) return refused('reader-mismatch');

        if (original) {
            const reason = await verifyExact(original);
            if (reason) return refused(reason);
        }

        let inventory: unknown[];
        try { inventory = await reads.inventory(); }
        catch (error) {
            return refused(error instanceof IncompleteIssueInventory ? 'malformed-coverage' : 'inventory-read-refused');
        }
        const marked: IssueRow[] = [];
        const numbers: number[] = [];
        let named: IssueRow | undefined;
        for (const row of inventory) {
            if (!object(row) || !issueNumber(row.number)) return refused('malformed-coverage');
            numbers.push(row.number);
            if (row.pull_request) {
                if (known !== undefined && row.number === known) return refused('identity-mismatch');
                continue;
            }
            if (row.body !== null && typeof row.body !== 'string') return refused('malformed-coverage');
            const issue = row as IssueRow;
            if (issue.number === known) {
                if (named) return refused('identity-mismatch');
                named = issue;
            }
            if (hasMarker(issue.body, saved.marker)) marked.push(issue);
        }
        if (marked.length > 1) return refused('duplicate-marker');
        const [match] = marked;
        if (named && !hasMarker(named.body, saved.marker)) return refused('marker-mismatch');
        if (!match) return null;
        if (known !== undefined && match.number !== known) return refused('identity-mismatch');
        if (known === undefined && numbers.filter(number => number === match.number).length !== 1) return refused('identity-mismatch');

        const receipt = original ?? { key: `GH-${match.number}`, url: issueUrl(project, match.number) };
        const listedRefusal = await verifyIssue(match, receipt);
        if (listedRefusal) return refused(listedRefusal);
        if (original == null) {
            const reason = await verifyExact(receipt);
            if (reason) return refused(reason);
        }
        return { verified: true, receipt, requireUnchangedIntent: true };
    };
    const result = mode === 'immediate' && original != null ? await retryRead(observe) : await observe();
    return result ?? refused('evidence-absent');
}
