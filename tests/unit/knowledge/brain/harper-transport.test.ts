import { realpathSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { receiverCall } from '../../../../server/knowledge/brain/harper-transport';
import type { command } from '../../../../server/workers/process';
import { fixture } from './harper-fixture';

test('no shell, ambient environment, credential, evidence, source or suggestion in argv', async () => {
    const { run, request, config, brain, receipt, proposal, store } = fixture();
    await run();
    const execute = vi.fn<typeof command>(async (node, args, options) => {
        expect(node).toBe(realpathSync(process.execPath));
        expect(args).toEqual([join(config.release, 'receiver.mjs'), 'submit', '--stdin']);
        expect(options?.cwd).toBe(config.release);
        expect(options?.replaceEnv).toEqual({ PATH: '/usr/bin:/bin', LANG: 'C' });
        expect(options?.env).toBeUndefined();
        const input = options!.input!;
        for (const word of [store.project.id, proposal.when, proposal.check, proposal.evidenceId, config.publicKey])
            expect(input).not.toContain(word);
        options!.checkLaunch!(node, args, options?.cwd, options!.replaceEnv!, undefined, undefined);
        return receipt('shadow');
    });
    expect(await receiverCall(request(), brain.project, 'submit', () => true, execute)).toBe('shadow');
});

test.each(['stderr', 'oversized', 'wrong-mode', 'id', 'hash', 'missing', 'extra', 'bad-env', 'expired'])(
    'a %s receipt or unsafe launch is never evidence, errors remain generic', async scenario => {
        const { run, request, brain, receipt } = fixture();
        await run();
        const execute: typeof command = async (node, args, options) => {
            if (scenario === 'stderr') options!.onOutput!('stderr', 'sensitive');
            if (scenario === 'oversized') options!.onOutput!('stdout', 'x'.repeat(2049));
            if (scenario === 'wrong-mode') return receipt('accepted');
            if (scenario === 'missing') return receipt('absent');
            if (scenario === 'extra') return receipt('shadow') + 'more';
            if (scenario === 'id') return receipt('shadow').replace(request().requestId, 'other');
            if (scenario === 'hash') return receipt('shadow').replace(request().lessonSha256, 'other');
            if (scenario === 'bad-env') options!.checkLaunch!(node, args, options?.cwd,
                { ...options!.replaceEnv, NODE_OPTIONS: 'unsafe' }, undefined, undefined);
            return receipt('shadow');
        };
        await expect(receiverCall(request(), brain.project, 'submit', () => scenario !== 'expired', execute))
            .rejects.toThrow(/^Brain did not return a usable receipt$/);
    });
