import { lstatSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { readActiveRelease } from '../release/active-release';
import { deployLockPath } from '../release/deploy-lock';
import { deployPaths } from '../release/deploy-paths';
import { checkpoint } from './checkpoint';
import { observe, paused } from './observe';
import { localRead } from './read-office';
import { readOwners } from './read-owners';
import { savedDecision } from './status';
import { launchAgent } from './launch-agent';
import { recoveryStatus } from './drive-office';

export interface ObserverIO {
    node: string; entry: string; loader: string;
    now: () => Date; request: typeof fetch;
    github: (gh: string, args: string[]) => Promise<string>;
}
const exists = (file: string) => !!lstatSync(file, { throwIfNoEntry: false });

export async function observerCommand(args: string[], io: ObserverIO) {
    const [verb, data, gh, port] = args;
    if (!data || !isAbsolute(data) || !lstatSync(data).isDirectory()) throw Error('Expected Office data root');
    const dir = join(data, 'overlord'), marker = join(dir, 'PAUSE');
    if (exists(dir) && !lstatSync(dir).isDirectory()) throw Error('Invalid observer directory');
    if (args.length === 2) {
        if (verb === 'status') {
            const saved = checkpoint(dir);
            return { mode: 'observe', model: null, paused: paused(dir), ...saved, decision: savedDecision(saved.last),
                recovery: recoveryStatus(dir) };
        }
        if (verb === 'pause' || verb === 'resume') {
            mkdirSync(dir, { recursive: true, mode: 0o700 });
            if (verb === 'pause' && !paused(dir)) writeFileSync(marker, 'paused\n', { flag: 'wx', mode: 0o600 });
            if (verb === 'resume' && paused(dir)) unlinkSync(marker);
            return { paused: paused(dir) };
        }
    }
    if (args.length !== 4 || !isAbsolute(gh) || !/^\d+$/.test(port) || +port < 1 || +port > 65535)
        throw Error('Expected GitHub CLI path and local port');
    if (verb === 'plist' || verb === 'drive-plist') return launchAgent({ ...io, gh, data, port: +port }, verb === 'drive-plist');
    if (verb !== 'check' && verb !== 'drive') throw Error('Unknown observer command');
    const file = join(dir, 'owners.json'), lock = deployLockPath(data);
    const localOwners = () => exists(file) ? readFileSync(file, 'utf8') : '{}';
    return observe(dir, {
        read: localRead(+port, io.request), release: () => readActiveRelease(data),
        locked: () => [lock, lock + '.reclaim', deployPaths(data).stop].some(exists),
        owners: async items => {
            const before = localOwners();
            const owners = await readOwners(items, JSON.parse(before), argv => io.github(gh, argv));
            if (verb === 'drive' && before !== localOwners()) throw Error('Local ownership changed');
            return owners;
        },
    }, io.now(), verb === 'drive' ? { port: +port, request: io.request } : undefined);
}
