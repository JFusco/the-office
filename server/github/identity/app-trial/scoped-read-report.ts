/**
 * Every read a `pr-edit` adapter makes inside an App write's credential scope, by the shape of the request:
 * - `pull`: REST `pulls/{n}` (delivery and CI `verifyPR`, the Dependabot link and the Renovate checkbox read-backs);
 * - `closing-references`: `gh pr view --json closingIssuesReferences` (`verifyPR`);
 * - `closing-issue-pages`: the paginated GraphQL closing references `verifyPR` falls back to for admitted assignees;
 * - `closing-link`: delivery metadata's GraphQL closing-link read-back;
 * - `edit-history`: the description history with editor evidence (the patch observer);
 * - `linked-issue`: REST `issues/{n}` of the delivery's issue;
 * - `dependency-bot-body`: the Pin Courier relink read of body, editor and closing references.
 */
export const SCOPED_READS = ['pull', 'closing-references', 'closing-issue-pages', 'closing-link', 'edit-history', 'linked-issue', 'dependency-bot-body'] as const;
export type ScopedReadName = typeof SCOPED_READS[number];
/** `differs`: answered, but without the bound pull request or its one issue link, as a filtered connection would. */
export type ScopedReadOutcome = 'ok' | 'forbidden' | 'not-found' | 'differs' | 'failed';
export interface ScopedRead { read: ScopedReadName; outcome: ScopedReadOutcome; detail?: string }
/** The outcome of each read, with the call-ledger principal they ran under (`app:<installation id>` or `operator`). */
export interface ScopedReadReport { principal: string; reads: ScopedRead[] }

/** Each read and its outcome, for a refusal or a saved rejection. */
export const describeReads = (report: ScopedReadReport) => report.reads.map(read => `${read.read} ${read.outcome}`).join(', ');

/**
 * Why a saved report does not show every required read answered `ok`, exactly once, under `principal`; undefined
 * when it does. Anything malformed or missing is a shortfall.
 */
export function scopedReadShortfall(report: unknown, principal: string): string | undefined {
    const saved = report as Partial<ScopedReadReport> | null | undefined;
    if (!saved || saved.principal !== principal || !Array.isArray(saved.reads)) return `no reads were recorded under ${principal}`;
    if (saved.reads.length !== SCOPED_READS.length) return 'the reads recorded are not the required set';
    const short = SCOPED_READS.flatMap(name => {
        const found = saved.reads!.filter(read => read?.read === name);
        return found.length === 1 && found[0].outcome === 'ok' ? [] : [`${name} ${found.length === 1 ? found[0].outcome : 'missing'}`];
    });
    return short.length ? short.join(', ') : undefined;
}
