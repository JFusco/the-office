import { EventEmitter, once } from 'node:events';
import { PassThrough, Writable } from 'node:stream';
import { describe, expect, it, vi } from 'vitest';
import { attachProcessWitnessTransport } from '../../../../server/maintenance/publication/process-witness-transport';

const response = (seq: number, holders: string[] = [], ended: string[] = []) => ({ seq, holders, ended });

function nativeFixture() {
    const stdin = new Writable({ write(_chunk, _encoding, done) { done(); } });
    const stdout = new PassThrough();
    const child = Object.assign(new EventEmitter(), { stdin, stdout, kill: vi.fn(() => true) });
    const transport = attachProcessWitnessTransport(child as unknown as Parameters<typeof attachProcessWitnessTransport>[0]);
    const reply = (data: string) => stdout.write(data);
    async function exit(code: number | null, signal: NodeJS.Signals | null = null, acknowledge = true) {
        const drained = once(stdout, 'end');
        stdout.end();
        await drained;
        if (acknowledge) child.emit('close', code, signal);
    }
    return { child, stdin, stdout, transport, reply, exit };
}

async function completedNative() {
    const f = nativeFixture();
    const arm = f.transport.exchange({ seq: 1, op: 'arm', pids: [] }, 100);
    f.reply('{"seq":1}\n');
    await expect(arm).resolves.toEqual({ seq: 1 });
    const observe = f.transport.exchange({ seq: 2, op: 'observe', pids: [] }, 100);
    f.reply('{"seq":2,"holders":[],"ended":[]}\n');
    await expect(observe).resolves.toEqual(response(2));
    return f;
}

const SEAL = '{"seq":2,"sealed":true}\n';

describe('native process witness shutdown evidence', () => {
    it('requires a matching seal, input finish, output EOF and an ordinary status-zero exit', async () => {
        const f = await completedNative();
        const closing = f.transport.close(2);
        let resolved = false;
        void closing.then(() => { resolved = true; });
        f.reply(SEAL.slice(0, -2));
        f.reply(SEAL.slice(-2));
        await f.exit(0, null, false);
        expect(resolved).toBe(false);
        f.child.emit('close', 0, null);
        await expect(closing).resolves.toBeUndefined();
        expect(resolved).toBe(true);
        expect(f.child.kill).not.toHaveBeenCalled();
    });

    it.each([
        { code: 2, signal: null }, { code: null, signal: 'SIGTERM' as const },
    ])('rejects native exit with %j even after a valid seal', async ({ code, signal }) => {
        const f = await completedNative();
        const result = expect(f.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
        f.reply(SEAL);
        await f.exit(code, signal);
        await result;
        expect(f.child.kill).not.toHaveBeenCalled();
    });

    it.each([
        { title: 'missing seal', chunks: [] },
        { title: 'truncated seal', chunks: [SEAL.slice(0, -1)] },
        { title: 'wrong sequence', chunks: ['{"seq":1,"sealed":true}\n'] },
        { title: 'an extra field', chunks: ['{"seq":2,"sealed":true,"extra":0}\n'] },
        { title: 'bytes after seal in the same frame', chunks: [SEAL + ' '] },
        { title: 'bytes after seal in another chunk', chunks: [SEAL, ' '] },
        { title: 'an additional partial frame', chunks: [SEAL, '{"seq":3'] },
    ])('rejects $title after the final observation acknowledgment', async ({ chunks }) => {
        const f = await completedNative();
        const result = expect(f.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
        chunks.forEach(f.reply);
        await f.exit(0);
        await result;
    });

    it('rejects prior unsolicited bytes and EOF that arrives before close was requested', async () => {
        const extra = await completedNative();
        extra.reply('{"seq":3}');
        const result = expect(extra.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
        extra.reply(SEAL);
        await extra.exit(0);
        await result;

        const premature = await completedNative();
        await premature.exit(0);
        await expect(premature.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
    });

    it('rejects apparent status-zero completion if the output pipe never reported EOF', async () => {
        const f = await completedNative();
        const result = expect(f.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
        f.reply(SEAL);
        f.child.emit('close', 0, null);
        await result;
        f.stdout.destroy();
    });

    it('waits for forced cleanup and refuses even a late status-zero completion', async () => {
        vi.useFakeTimers();
        try {
            const f = await completedNative();
            const result = expect(f.transport.close(2)).rejects.toThrow('Process exit witness is unavailable');
            await vi.advanceTimersByTimeAsync(1_001);
            expect(f.child.kill).toHaveBeenCalledExactlyOnceWith('SIGKILL');
            f.reply(SEAL);
            await f.exit(0);
            await result;
        } finally {
            vi.useRealTimers();
        }
    });
});
