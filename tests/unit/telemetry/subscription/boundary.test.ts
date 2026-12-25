import { expect, test, vi } from 'vitest';
import { childEnvironment } from '../../../../server/workers/child-environment';
import { compareBoundary, observeLaunch } from '../../../../server/telemetry/subscription/boundary';
import { subscriptionReport } from '../../../../server/telemetry/subscription/report';
import { rehearsal, replayTime } from '../../../../scripts/model-launches/rehearsal';

test.each(['codex', 'claude'] as const)('%s checks the final invocation even if the selection still looks right', provider => {
    const a = rehearsal(provider), { child, selected } = a.spawn;
    expect(compareBoundary(selected, child)).toMatchObject({ matches: true, toolFreeReference: true });
    if (provider === 'codex') {
        expect(child.args).toEqual(expect.arrayContaining(['--ignore-user-config', 'features.shell_tool=false',
            'features.multi_agent=false', 'features.apps=false', 'web_search="disabled"', 'notify=[]']));
    } else {
        expect(child.args).toEqual(expect.arrayContaining(['--safe-mode', '--restricted', '--strict-mcp-config', '--no-chrome', '--tools']));
        expect(child.args[child.args.indexOf('--tools') + 1]).toBe('');
    }
    for (const change of [{ executable: '/other/' + provider }, { cwd: '/other' }, { args: child.args.slice(1) },
        { args: [...child.args, '--model', selected.model] }, { args: [...child.args, '--settings', 'PrivateSetting'] },
        { env: { ...child.env, PATH: '/other' } }, { env: { ...child.env, ANTHROPIC_API_KEY: 'PrivateKey' } },
        { env: { ...child.env, OPENAI_BASE_URL: 'PrivateGateway' } }]) {
        const report = subscriptionReport({ ...a, spawn: { ...a.spawn, child: { ...child, ...change } } }, replayTime);
        expect(report).toMatchObject({ eligibility: 'excluded', boundaryMatches: false, authorized: false });
        expect(JSON.stringify(report)).not.toContain('Private');
    }
    // Agreement alone cannot make a different command tool-free.
    const args = [...child.args, '--tools', 'Bash'];
    expect(subscriptionReport({ ...a, spawn: { ...a.spawn, child: { ...child, args }, selected: { ...selected, args } } },
        replayTime).eligibility).toBe('excluded');
});

test('observation preserves earlier checks, ignores reporter failures and sees late changes', () => {
    const { selected, child } = rehearsal('codex').spawn;
    const record = vi.fn(), prior = vi.fn();
    const check = observeLaunch(selected, record, prior);
    const env = childEnvironment({}, { ...child.env });
    const invoke = () => check(child.executable, child.args, child.cwd, env, undefined, undefined);
    prior.mockImplementationOnce(() => { throw Error('prior refusal'); });
    expect(invoke).toThrow('prior refusal');
    expect(record).not.toHaveBeenCalled();
    record.mockImplementationOnce(() => { throw Error('diagnostics unavailable'); });
    expect(invoke).not.toThrow();
    expect(record.mock.calls[0][0].matches).toBe(true);
    env.OPENAI_API_KEY = 'PrivateKey';
    invoke();
    expect(record.mock.calls[1][0].matches).toBe(false);
    expect(JSON.stringify(record.mock.calls)).not.toContain('PrivateKey');
    delete env.OPENAI_API_KEY;
    child.args.push('--private');
    selected.args.push('--private');
    invoke();
    expect(record.mock.calls[2][0].matches).toBe(false);
    expect(prior).toHaveBeenCalledTimes(4);
});
