import { fileURLToPath } from 'node:url';
import { command } from '../workers/process';
import { observerCommand } from './command';

try {
    const result = await observerCommand(process.argv.slice(2), {
        node: process.execPath, entry: fileURLToPath(import.meta.url), loader: fileURLToPath(import.meta.resolve('tsx')),
        now: () => new Date(), request: fetch,
        github: (gh, args) => command(gh, args, { readOnly: true, timeout: 30000 }),
    });
    const [verb, data, gh, port] = process.argv.slice(2);
    try {
        if (verb === 'drive' && typeof result === 'object' && 'status' in result) {
            const { dirname, isAbsolute, normalize } = await import('node:path');
            const paths = [dirname(process.execPath), dirname(gh), '/usr/bin', '/bin', '/usr/sbin', '/sbin'];
            if (!isAbsolute(gh) || normalize(gh) !== gh || !Number.isInteger(+port) || +port < 1 || +port > 65535 ||
                paths.some(path => !isAbsolute(path) || path.includes(':'))) throw Error('Invalid tool search path');
            process.env.PATH = [...new Set(paths)].join(':');
            const { notify } = await import('./investigation/notify');
            Object.assign(result, { investigation: await notify(data, +port, result).catch(() => 'held') });
            const { followWake } = await import('./follow-wake');
            Object.assign(result, { follow: await followWake(data, +port, result) });
        } else if (verb === 'status' && typeof result === 'object') {
            const { join } = await import('node:path');
            const { followStatus } = await import('./follow-checkpoint');
            Object.assign(result, { repairs: followStatus(join(data, 'overlord')) });
        }
    } catch {
        if (typeof result === 'object') Object.assign(result, verb === 'status' ? { repairs: 'unreadable' }
            : { follow: { reason: 'Inspect the original repair checkpoint and private lock.' } });
        process.exitCode = 1;
    }
    console.log(typeof result === 'string' ? result.trimEnd() : JSON.stringify(result));
} catch {
    console.error('Overlord stopped. Inspect the local arguments, private lock and checkpoint before retrying.');
    process.exitCode = 1;
}
