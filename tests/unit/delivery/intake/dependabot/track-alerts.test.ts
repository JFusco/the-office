import { alertScanHealth } from '../../../../../server/delivery/intake/dependabot/alert-scan-health';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { trackDependabotAlerts } from '../../../../../server/delivery/intake/dependabot/track-alerts';
import { alertMarker } from '../../../../../server/delivery/intake/dependabot/alert-issue';
import { unansweredAlerts, dependabotAlert } from '../../../../../server/delivery/intake/dependabot/alerts';
import { prewriterFixture } from '../../closeout/covered-alert/provider-fixture';
import { recordAlertScan } from '../../../../../server/delivery/intake/dependabot/alert-scan-interval';
import type { PullInventory } from '../../../../../server/delivery/intake/shared-pr-inventory';
import type { DependabotAlertIssue, TicketJob } from '../../../../../src/shared';
afterEach(cleanupFakes);

const NOW = new Date('2026-11-19T12:00:00Z');
const raw = (number: number, created = '2026-11-08T19:20:31Z', name = 'minimatch') => ({ number, state: 'open', created_at: created, html_url: `https://github.example/alerts/${number}`,
    dependency: { package: { name, ecosystem: 'npm' }, manifest_path: 'pnpm-lock.yaml', relationship: 'transitive' },
    security_advisory: { ghsa_id: 'GHSA-g3hv-75wg-m249', severity: 'medium', summary: 'denial of service' }, security_vulnerability: { vulnerable_version_range: '>= 7.0.0, < 11.0.1', first_patched_version: { identifier: '11.0.1' } } });

/** The shared GitHub double plus the alert list, issue comments and issue close this module adds. */
function office(alerts: any[], options: { alertsFail?: boolean } = {}) {
    const f = fakeGitHub(), extra = { alerts, comments: [] as string[], gone: 'fixed', cardFails: false, closes: [] as string[] };
    Object.assign(f.state.issue, { title: '', body: '', assignees: [], state: 'open' });
    // Board automation adds a new issue's card in Backlog.
    f.state.cards = [{ id: 'issue-card', kind: 'Issue', number: 5, status: 'backlog' }];
    const execute = async (program: string, args: string[], rest: any) => {
        const path = args[1] || '';
        if (program === 'gh' && /dependabot\/alerts\/\d+$/.test(path)) { const n = Number(path.split('/').pop()); return JSON.stringify({ number: n, state: extra.alerts.some(a => a.number === n) ? 'open' : extra.gone }); }
        if (program === 'gh' && args[1] === 'graphql' && extra.cardFails && String(rest?.input || '').includes('mutation')) throw new Error('GraphQL 502');
        if (program === 'gh' && path.includes('dependabot/alerts')) { f.state.calls.push(`gh ${args.join(' ')}`); if (options.alertsFail) throw new Error('HTTP 403'); return JSON.stringify([extra.alerts]); }
        if (program === 'gh' && /\/issues\/5\/comments/.test(path)) {
            f.state.calls.push(`gh ${args.join(' ')}`);
            if (args.includes('POST')) { extra.comments.push(args.find(a => a.startsWith('body='))!.slice(5)); return '{}'; }
            return JSON.stringify([extra.comments.map(body => ({ body }))]);
        }
        if (program === 'gh' && /\/issues\/5$/.test(path) && args.includes('PATCH')) { f.state.calls.push(`gh ${args.join(' ')}`); f.state.issue.state = 'closed'; extra.closes.push(args.find(a => a.startsWith('state_reason='))!); return '{}'; }
        return (f.execute as any)(program, args, rest);
    };
    const pickup = { enabled: true, status: 'Ready' };
    return { f, extra, pickup, run: (now = NOW, underWay?: (record: DependabotAlertIssue) => boolean, inventory?: PullInventory) =>
        trackDependabotAlerts(f.store, execute as any, f.delivery.jobs, pickup, now, inventory, underWay) };
}
const writes = (f: ReturnType<typeof fakeGitHub>) => f.state.calls.filter(c => /POST|PATCH/.test(c) || c.includes('mutation'));
const listReads = (f: ReturnType<typeof fakeGitHub>) => f.state.calls.filter(c => c.includes('dependabot/alerts?state=open')).length;
const later = (minutes: number) => new Date(NOW.getTime() + minutes * 60_000);

test('an alert with no pull request after a day becomes one issue in the pickup lane, once', async () => {
    const { f, run } = office([raw(22)]);
    await run();
    expect(alertScanHealth(f.store, NOW)?.lastComplete?.untracked.unanswered).toBe(1);
    expect(f.state.issue).toMatchObject({ title: '[Bug] Resolve Dependabot alert #22: minimatch', assignees: [{ login: 'JFusco' }] });
    expect(f.state.issue.body).toContain(alertMarker(22));
    expect(f.state.issue.body).toContain('First fixed version: `11.0.1`');
    expect(f.state.cards.filter(c => c.kind === 'Issue').map(c => c.status)).toEqual(['ready']);
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ alert: 22, issue: 5, status: 'tracked' }]);
    const before = writes(f).length;
    await run(); await run();
    expect(writes(f).length).toBe(before);
    expect(f.store.state.events.filter(e => e.kind === 'dependabot-alert-tracked')).toHaveLength(1);
});

test('an issue that already carries the alert\'s marker is used, and a closed one is left closed', async () => {
    const { f, run } = office([raw(22)]);
    Object.assign(f.state.issue, { title: 'Hand-filed', body: `text\n${alertMarker(22)}`, user: { login: 'JFusco' }, node_id: 'n', state: 'closed' });
    await run();
    expect(writes(f)).toEqual([]);
    expect(f.state.issue.title).toBe('Hand-filed');
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ alert: 22, issue: 5, status: 'tracked' }]);
    expect(f.store.state.coordination!.alertIssues![0].detail).toContain('left closed');
});

test('a young alert, and one Dependabot has a pull request for, wait', async () => {
    const { f, run } = office([raw(1, '2026-11-19T00:00:00Z'), raw(2, '2026-11-08T00:00:00Z', 'undici')]);
    f.state.prs.push({ number: 9, state: 'open', user: { login: 'dependabot[bot]' }, title: 'Bump undici from 6.29.0 to 6.29.1', body: '' });
    await run();
    expect(writes(f)).toEqual([]);
    expect(f.store.state.coordination!.alertIssues).toEqual([]);
    const parsed = [raw(1, '2026-11-19T00:00:00Z'), raw(3, 'not a date'), raw(4)].map(dependabotAlert) as any[];
    expect(unansweredAlerts(parsed, [{ user: { login: 'someone' }, title: 'minimatch' }], NOW).map(a => a.number)).toEqual([4]);
    expect(dependabotAlert({ ...raw(5), state: 'fixed' })).toBeNull();
});

test('when the alert is gone the open issue is explained and closed, unless a delivery is in flight', async () => {
    const { f, extra, run } = office([raw(22)]);
    await run();
    extra.alerts = [];
    const job = { key: 'GH-5', status: 'working' } as TicketJob;
    f.delivery.jobs.push(job);
    const reads = listReads(f);
    await run(later(15));
    expect(listReads(f)).toBe(reads + 1);
    expect(f.state.issue.state).toBe('open');
    job.status = 'completed';
    await run(later(16));
    expect(listReads(f)).toBe(reads + 1);
    expect(extra.comments).toHaveLength(0);
    expect(f.state.issue.state).toBe('open');
    await run(later(30));
    expect(listReads(f)).toBe(reads + 2);
    expect(f.state.issue.state).toBe('closed');
    expect(extra.comments).toHaveLength(1);
    expect(extra.closes).toHaveLength(1);
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ status: 'resolved' }]);
    const before = writes(f).length;
    await run();
    expect(writes(f).length).toBe(before);
});

test('a failed alert read is said once and stops nothing; a paused Office reads nothing', async () => {
    const { f, run } = office([raw(22)], { alertsFail: true });
    await run(); await run();
    expect(f.store.state.events.filter(e => e.kind === 'dependabot-alerts-unavailable')).toHaveLength(1);
    expect(writes(f)).toEqual([]);
    const paused = office([raw(22)]);
    paused.f.store.state.paused = true;
    await paused.run();
    expect(paused.f.state.calls.some(c => c.includes('dependabot/alerts'))).toBe(false);
});

test('a board move that could not be confirmed is never repeated; it is settled when the card is seen in the lane', async () => {
    const { f, extra, run } = office([raw(22)]);
    extra.cardFails = true;
    await run();
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ issue: 5, status: 'blocked' }]);
    expect(f.store.state.coordination!.alertIssues![0].detail).toContain('move its card to Ready yourself');
    extra.cardFails = false;
    const moves = () => f.state.calls.filter(c => c.includes('graphql')).length;
    await run();
    expect(f.state.cards[0].status).toBe('backlog');
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ status: 'blocked' }]);
    f.state.cards[0].status = 'ready';
    await run();
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ issue: 5, status: 'tracked' }]);
    expect(f.state.calls.filter(c => c.includes('title=')).length).toBe(1);
    void moves;
});

test('a dismissed alert closes its issue as not planned; an alert only missing from the list closes nothing', async () => {
    const { f, extra, run } = office([raw(22)]);
    await run();
    const kept = extra.alerts; extra.alerts = []; extra.gone = 'open';
    await run();
    expect(f.state.issue.state).toBe('open');
    extra.gone = 'auto_dismissed';
    await run();
    expect(extra.closes).toEqual(['state_reason=not_planned']);
    expect(extra.comments[0]).toContain('is now auto dismissed');
    void kept;
});

test('a changelog that mentions the package is not a pull request for it, and a quoted marker is not the alert\'s issue', async () => {
    const parsed = [raw(4, '2026-11-08T00:00:00Z', 'ms'), raw(5, '2026-11-08T00:00:00Z', 'undici')].map(dependabotAlert) as any[];
    const bot = (title: string, body = '') => ({ user: { login: 'dependabot[bot]' }, title, body });
    expect(unansweredAlerts(parsed, [bot('Bump eslint from 10.3.0 to 10.4.0', 'Release notes: fixes ms and undici handling in items')], NOW).map(a => a.number)).toEqual([4, 5]);
    expect(unansweredAlerts(parsed, [bot('Bump the dev group with 2 updates', 'Updates `undici` from 6.29.0 to 6.29.1')], NOW).map(a => a.number)).toEqual([4]);
    const { f, run } = office([raw(22)]);
    Object.assign(f.state.issue, { title: 'Docs', body: `We use ${alertMarker(22)} as the marker.`, user: { login: 'JFusco' }, node_id: 'n', state: 'open' });
    await expect(run()).resolves.toBeUndefined();
    expect(f.state.issue.title).not.toBe('Docs');
});

test('a card a person or the harness already moved is left where it is, and pickup turned off moves nothing', async () => {
    const moved = office([raw(22)]);
    moved.f.state.cards[0].status = 'progress';
    await moved.run();
    expect(moved.f.state.cards[0].status).toBe('progress');
    expect(moved.f.store.state.coordination!.alertIssues).toMatchObject([{ status: 'tracked' }]);
    const off = office([raw(22)]);
    off.pickup.enabled = false;
    await off.run();
    expect(off.f.state.cards[0].status).toBe('backlog');
    expect(off.f.state.issue.title).toContain('Resolve Dependabot alert #22');
});

test('an open alert whose advisory was withdrawn is not read as an alert', () => {
    const live = raw(7), withdrawn = { ...raw(8), security_advisory: { ...raw(8).security_advisory, withdrawn_at: '2026-11-18T15:38:56Z' } };
    expect(dependabotAlert(live)?.number).toBe(7);
    expect(dependabotAlert(withdrawn)).toBeNull();
});

test('an unavailable covered proof cannot authorize ordinary missing-alert closure during the same poll', async () => {
    const f = prewriterFixture();
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1]?.endsWith('/pulls/' + f.owner.pr)) {
            f.delivery.jobs.splice(f.delivery.jobs.indexOf(f.job), 1);
            throw new Error('Synthetic owner read failure');
        }
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    expect(f.record.status).toBe('tracked');
    expect(f.record.covered).toBeUndefined();
    expect(f.record.detail).toBe('');
    expect(f.writes).toEqual([]);
});

test('with no unsettled record the list is read at most every 15 minutes', async () => {
    const { f, run } = office([raw(22)]);
    await run();
    // Tracked, with its delivery under way: nothing left for the list to serve.
    f.delivery.jobs.push({ key: 'GH-5', status: 'working' } as any);
    await run(later(1)); await run(later(14));
    expect(listReads(f)).toBe(1);
    await run(later(15));
    expect(listReads(f)).toBe(2);
    await run(later(29));
    expect(listReads(f)).toBe(2);
    await run(later(30));
    expect(listReads(f)).toBe(3);
});

test('an unsettled record keeps the list read on every poll', async () => {
    const { f, extra, run } = office([raw(22)]);
    extra.cardFails = true;
    await run();
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ status: 'blocked' }]);
    f.delivery.jobs.push({ key: 'GH-5', status: 'working' } as any);
    await run(later(1)); await run(later(2));
    expect(listReads(f)).toBe(3);
});

test('a failed list read, and a failed pull request read, are read again on the next poll', async () => {
    const failing = office([raw(22)], { alertsFail: true });
    await failing.run(); await failing.run(later(1));
    expect(listReads(failing.f)).toBe(2);
    const { f, run } = office([raw(22)]);
    const broken: PullInventory = { read: () => Promise.reject(new Error('HTTP 502')), invalidate: () => undefined };
    await run(NOW, undefined, broken);
    expect(f.store.state.coordination!.alertIssues).toEqual([]);
    await run(later(1));
    expect(listReads(f)).toBe(2);
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ alert: 22, status: 'tracked' }]);
});

test('an alert that turns unanswered between scans is taken up on the first poll 15 minutes after the last read', async () => {
    // A day old ten minutes after NOW.
    const { f, run } = office([raw(22, '2026-11-18T12:10:00Z')]);
    await run();
    await run(later(10)); await run(later(14));
    expect(f.store.state.coordination!.alertIssues).toEqual([]);
    await run(later(15));
    expect(f.store.state.coordination!.alertIssues).toMatchObject([{ alert: 22, status: 'tracked' }]);
    expect(listReads(f)).toBe(2);
});

test('under a quota hold the list is read on every call, and such a read is not a scan', async () => {
    const { f, run } = office([raw(22)]);
    const record: DependabotAlertIssue = { id: 'dependabot-alert-22', alert: 22, package: 'minimatch', issue: 0, status: 'tracking', detail: '', at: '' };
    f.store.state.coordination!.alertIssues = [record];
    const underWay = (row: DependabotAlertIssue) => row === record;
    recordAlertScan(f.store, NOW);
    await run(later(1), underWay);
    f.delivery.jobs.push({ key: 'GH-5', status: 'working' } as any);
    await run(later(2), underWay);
    expect(listReads(f)).toBe(2);
    expect(record.status).toBe('tracked');
    // The held reads neither moved nor cleared the last scan's deadline.
    await run(later(3)); await run(later(14));
    expect(listReads(f)).toBe(2);
    await run(later(15));
    expect(listReads(f)).toBe(3);
});

test('a poll that skips the list still retires a covered alert and returns its ticket', async () => {
    const f = prewriterFixture();
    let reads = 0;
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1]?.includes('/dependabot/alerts?state=open')) reads++;
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    recordAlertScan(f.store, NOW);
    const retired = await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        later(1), undefined, undefined, f.context);
    expect(reads).toBe(0);
    expect(retired).toEqual(new Set([f.job.key]));
    expect(f.record.status).toBe('resolved');
    expect(f.writes).toEqual(['note', 'close']);
});
