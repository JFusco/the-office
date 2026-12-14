import { afterEach, expect, test } from 'vitest';
import { scopedReads } from '../../../../../server/github/identity/app-trial/scoped-reads';
import { SCOPED_READS, scopedReadShortfall } from '../../../../../server/github/identity/app-trial/scoped-read-report';
import { appCredential } from '../../../../../server/github/identity/child-credentials';
import { withWriteCredential } from '../../../../../server/github/identity/write-credential-scope';
import { CLOSING_LINK_QUERY } from '../../../../../server/delivery/publication/closing-link-query';
import { PIN_COURIER_PR_QUERY } from '../../../../../server/delivery/intake/dependency-bots/pin-courier-read';
import { PACKET } from './support/trial-fixture';
import { APP_PRINCIPAL, editOffice, ISSUE, NUMBER, PULL, REPO, TARGET, type EditOffice } from './support/edit-fixture';

let f: EditOffice | undefined;
afterEach(() => { f?.cleanup(); f = undefined; });
const FACTS = { repository: REPO, number: NUMBER, target: TARGET, head: PULL.head.sha, issue: ISSUE };
const asApp = <T>(work: () => Promise<T>) => withWriteCredential(appCredential(PACKET.installationId, 'synthetic'), work);
const run = (office: EditOffice, expected: 'app' | 'operator' = 'app') =>
    expected === 'app' ? asApp(() => scopedReads(office.store, office.execute as never, FACTS, 'app')) : scopedReads(office.store, office.execute as never, FACTS, 'operator');

test('every adapter read answers ok under the App token, recorded with that principal', async () => {
    f = editOffice();
    const report = await run(f);
    expect(report).toEqual({ principal: APP_PRINCIPAL, reads: SCOPED_READS.map(read => ({ read, outcome: 'ok' })) });
    expect(scopedReadShortfall(report, APP_PRINCIPAL)).toBeUndefined();
    expect(scopedReadShortfall(report, 'operator')).toMatch(/no reads were recorded under operator/);
});

test('the check makes exactly these fixed reads and nothing else: no method, field, mutation or variable it did not choose', async () => {
    f = editOffice();
    await run(f);
    const graphql = (query: string, variables: Record<string, unknown>) => ({ args: ['gh', 'api', 'graphql', '--input', '-'], input: JSON.stringify({ query, variables }), principal: APP_PRINCIPAL });
    const calls = f.counts.calls.map(call => call.args.includes('graphql') ? { ...call, input: call.input && JSON.stringify(JSON.parse(call.input)) } : call);
    const pagesQuery = JSON.parse(f.counts.calls[2].input!).query as string;
    expect(pagesQuery).toMatch(/^query OfficePickupClosingIssues/);
    expect(calls).toEqual([
        { args: ['gh', 'api', `repos/${REPO}/pulls/${NUMBER}`], principal: APP_PRINCIPAL },
        { args: ['gh', 'pr', 'view', String(NUMBER), '--repo', REPO, '--json', 'closingIssuesReferences'], principal: APP_PRINCIPAL },
        graphql(pagesQuery, { owner: 'JFusco', name: 'the-office', pr: NUMBER }),
        graphql(CLOSING_LINK_QUERY, { owner: 'JFusco', name: 'the-office', number: NUMBER }),
        { ...graphql(JSON.parse(f.counts.calls[4].input!).query, { owner: 'JFusco', name: 'the-office', number: NUMBER }) },
        { args: ['gh', 'api', `repos/${REPO}/issues/${ISSUE}`], principal: APP_PRINCIPAL },
        graphql(PIN_COURIER_PR_QUERY, { owner: 'JFusco', name: 'the-office', number: NUMBER }),
    ]);
    // The history read is the patch observer's own query, with editor evidence.
    expect(JSON.parse(f.counts.calls[4].input!).query).toMatch(/^query\(.*userContentEdits.*\.\.\. on Bot\{databaseId\}/);
    expect(f.counts.calls.every(call => !call.input || /^query[ ({]/.test(JSON.parse(call.input).query))).toBe(true);
});

test('each failure is reported per read and none stops the others', async () => {
    f = editOffice();
    f.hooks.read = kind => {
        if (kind === 'linked-issue') throw new Error('gh: Resource not accessible by integration (HTTP 403)');
        if (kind === 'closing-link') throw new Error('gh: Not Found (HTTP 404)');
        if (kind === 'edit-history') throw new Error('socket hang up');
    };
    f.hooks.links = () => [];
    const report = await run(f);
    expect(Object.fromEntries(report.reads.map(read => [read.read, read.outcome]))).toEqual({
        pull: 'ok', 'closing-references': 'differs', 'closing-issue-pages': 'differs', 'closing-link': 'not-found',
        'edit-history': 'failed', 'linked-issue': 'forbidden', 'dependency-bot-body': 'differs',
    });
    expect(scopedReadShortfall(report, APP_PRINCIPAL)).toContain('linked-issue forbidden');
});

test('the dependency-bot read passes only for the open pull request at the approved head, as the relink reads it', async () => {
    f = editOffice();
    const moved = { ...FACTS, head: 'd'.repeat(40) };
    const report = await asApp(() => scopedReads(f!.store, f!.execute as never, moved, 'app'));
    expect(report.reads.find(read => read.read === 'dependency-bot-body')).toMatchObject({ outcome: 'differs' });
});

test('the check refuses to run under any scope but the one it was asked for', async () => {
    f = editOffice();
    await expect(scopedReads(f.store, f.execute as never, FACTS, 'app')).rejects.toThrow(/App-scoped token/);
    await expect(asApp(() => scopedReads(f!.store, f!.execute as never, FACTS, 'operator'))).rejects.toThrow(/as the operator/);
    expect(f.counts.calls).toEqual([]);
    await expect(run(f, 'operator')).resolves.toMatchObject({ principal: 'operator' });
});
