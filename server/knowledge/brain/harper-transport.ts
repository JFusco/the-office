import type { OfficeProject } from '../../../src/shared';
import { command } from '../../workers/process';
import { receiverPath } from './harper-release';
import { signedInput } from './harper-sender';
import type { HarperRequest } from './harper-source';

const statuses = ['absent', 'shadow', 'pending', 'accepted', 'rejected', 'superseded', 'quarantined'] as const;
export type Receipt = typeof statuses[number];

function readReceipt(raw: string, action: 'submit' | 'status', { requestId, sender: { mode }, lessonSha256 }: HarperRequest) {
    if (Buffer.byteLength(raw) <= 2048) {
        const status = statuses.find(status => raw === JSON.stringify({ version: 1, requestId, mode, lessonSha256, status }) + '\n');
        if (status && (status === 'absent' ? action === 'status' : (status === 'shadow') === (mode === 'shadow'))) return status;
    }
    throw Error('Invalid receipt');
}

export class BeforeLaunchRefusal extends Error {}

export async function receiverCall(request: HarperRequest, brain: OfficeProject, action: 'submit' | 'status',
    current: () => boolean, execute = command): Promise<Receipt> {
    let preparing = true, spawned = false;
    const denied = Error('Launch refused');
    try {
        const { sender, requestId, lessonSha256, lesson } = request;
        const { node, entry, cwd } = receiverPath(sender, brain);
        const input = signedInput(sender, action, requestId, lessonSha256, lesson);
        const controller = new AbortController();
        let bytes = 0;
        if (!current()) throw Error('Revoked');
        preparing = false;
        const result = await execute(node, [entry, action, '--stdin'], {
            cwd, input, replaceEnv: { PATH: '/usr/bin:/bin', LANG: 'C' }, readOnly: action === 'status',
            timeout: 10000, signal: controller.signal,
            checkLaunch(program, args, directory, env) {
                if (program !== node || directory !== cwd || args.length !== 3 || args[0] !== entry ||
                    args[1] !== action || args[2] !== '--stdin' || env.PATH !== '/usr/bin:/bin' || env.LANG !== 'C' ||
                    Object.keys(env).some(key => key !== 'PATH' && key !== 'LANG' && env[key] !== undefined) ||
                    !current()) throw denied;
            },
            onSpawn() { spawned = true; },
            onOutput(stream, text) {
                bytes += Buffer.byteLength(text);
                if (bytes > 2048 || stream === 'stderr') controller.abort();
            },
        });
        if (controller.signal.aborted) throw Error('Unexpected output');
        return readReceipt(result, action, request);
    } catch (error) {
        // Only local preparation and our exact no-shell pre-spawn guard
        // prove zero launches. Silence or a runner error proves nothing.
        const message = 'Brain did not return a usable receipt';
        if (preparing || (error === denied && !spawned)) throw new BeforeLaunchRefusal(message);
        throw Error(message);
    }
}
