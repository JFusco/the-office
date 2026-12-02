import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { command } from '../../../../server/workers/process';
import { GitHubCalls } from '../../../../server/github/github-calls';
import { Offices } from '../../../../server/scheduling/offices';
import { commandRoute } from '../../../../server/office/http/commands';
import type { Execute } from '../../../../server/delivery/publication/original-git';
import { at, fixture, reads } from '../../delivery/recovery/superseded-base/fixture';

test('the bound HTTP route preserves quota and the durable delivery across reopen and provider refusal', async () => {
    const f = fixture('legacy'), reader = reads(f);
    reader.state.fallback = true;
    let meterRefusal = false;
    const now = Date.parse(at);
    const raw: Execute = async (program, args, options) => {
        options?.onSpawn?.(1);
        if (args.includes('rate_limit') && args.includes('--include')) {
            if (meterRefusal) {
                const refusal = 'gh: You have exceeded a secondary rate limit. (HTTP 403)';
                options?.onOutput?.('stderr', refusal);
                throw new Error(refusal);
            }
            const response = 'HTTP/2 200\r\nx-ratelimit-limit: 5000\r\nx-ratelimit-remaining: 1\r\nx-ratelimit-used: 4999\r\n' +
                'x-ratelimit-reset: ' + (now / 1000 + 120) + '\r\nx-ratelimit-resource: core\r\n\r\n{}';
            options?.onOutput?.('stdout', response);
            return response;
        }
        const response = await reader.execute(program, args, options);
        options?.onOutput?.('stdout', response);
        return response;
    };
    const control = new GitHubCalls(raw, 'metered-control', () => now);
    await control.bind(() => command('gh', ['api', 'rate_limit', '--include'], { readOnly: true }));
    expect(control.governor.hold()).toBeDefined();
    expect(control.ledger.report()).not.toEqual(new GitHubCalls(raw, 'untouched', () => now).ledger.report());

    meterRefusal = true;
    const refusalControl = new GitHubCalls(raw, 'metered-refusal', () => now);
    await expect(refusalControl.bind(() => command('gh', ['api', 'rate_limit', '--include'], { readOnly: true, probeGitHubQuota: false }))).rejects.toThrow();
    expect(refusalControl.governor.hold()).toBeDefined();

    const calls = new GitHubCalls(raw, 'inspection', () => now);
    const offices = {
        raw, githubCalls: calls, inspectSupersededBase: Offices.prototype.inspectSupersededBase,
    };
    const quotaState = () => ({ ledger: calls.ledger.report(), samples: calls.quota.report(), hold: calls.governor.hold() });
    const providerBefore = quotaState();
    const storeState = (store: typeof f.store) => ({
        jobs: store.state.coordination?.jobs, requests: store.state.coordination?.requests, workLog: store.state.workLog,
        attempts: store.db.prepare('SELECT * FROM attempts ORDER BY id').all(),
        effects: store.db.prepare('SELECT * FROM effects ORDER BY id').all(),
        claims: store.db.prepare('SELECT * FROM work_claims ORDER BY id').all(),
        artifacts: ['sessions', 'ticket-work'].map(directory => {
            const path = join(store.dataRoot, directory);
            return readdirSync(path, { recursive: true, withFileTypes: true }).filter(file => file.isFile())
                .map(file => [file.name, readFileSync(join(file.parentPath, file.name), 'utf8')]).sort();
        }),
    });
    const call = (store: typeof f.store, project = f.project.id) => {
        const url = new URL('http://localhost/api/commands?project=' + project);
        return calls.bind(async () => {
            const req = new Request(url, { method: 'POST', body: JSON.stringify({
                action: 'inspect-superseded-base', key: f.job.key, supersededBase: f.packet,
            }) });
            const response = await commandRoute(req, url, { offices, store, coordinator: { execute: calls.run } } as never);
            return { status: response!.status, body: await response!.json() };
        });
    };

    const before = storeState(f.store);
    expect(await call(f.store, 'wrong-project')).toEqual({ status: 400, body: { kind: 'invalid-request' } });
    expect(reader.calls).toEqual([]);
    const first = await call(f.store);
    expect(first).toMatchObject({ status: 200, body: {
        kind: 'stopped-base-assessment', provider: { link: true, publishedReadback: 'matching' },
        target: { relationship: 'advanced', local: 'missing' },
    } });
    expect(storeState(f.store)).toEqual(before);
    f.store.close();

    const reopened = f.open();
    expect(await call(reopened)).toEqual(first);
    expect(reader.calls.filter(([, args]) => args.includes('graphql'))).toHaveLength(4);
    const callsBeforeRefusal = reader.calls.length;
    reader.state.stopProvider = true;
    const failedRead = await call(reopened);
    expect(failedRead).toMatchObject({ status: 200, body: {
        kind: 'stopped-base-assessment', provider: { ownership: 'unavailable', publishedReadback: 'unavailable',
            gaps: { source: 'provider-read-unavailable', link: 'provider-read-unavailable' } },
        historical: { merge: { checks: { level: 'historical-report' } } },
    } });
    expect(JSON.stringify(failedRead)).not.toContain('/fixture/');
    expect(storeState(reopened)).toEqual(before);
    expect(quotaState()).toEqual(providerBefore);
    expect(reader.calls.slice(callsBeforeRefusal).some(([program, args]) => program === 'gh' && args.includes('graphql'))).toBe(true);
    reader.state.stopProvider = false;
    reader.state.version = '2.99.0';
    expect(await call(reopened)).toMatchObject({ status: 200, body: {
        provider: { gaps: { pr: 'provider-transport-unavailable' } },
        historical: { merge: { checks: { level: 'historical-report' } } },
    } });

    reader.state.version = '2.100.0';
    let elapsed = 0;
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
    reader.state.onRead = args => {
        if (args.includes('graphql')) elapsed = 90_001;
    };
    try {
        expect(await call(reopened)).toMatchObject({ status: 200, body: {
            provider: { link: null, gaps: { link: 'budget-exhausted' } },
            historical: { merge: { checks: { level: 'historical-report' } } },
        } });
    } finally {
        clock.mockRestore();
    }
    expect(storeState(reopened)).toEqual(before);
    expect(quotaState()).toEqual(providerBefore);
    expect(reader.calls.every(([, args, options]) => options?.readOnly && !args.includes('rate_limit'))).toBe(true);
});
