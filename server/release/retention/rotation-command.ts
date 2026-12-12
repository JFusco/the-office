import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { recoverRotation, rotateBackups } from './rotate';

export function rotationCommand(root: string, verb: string, args: string[], print = console.log, fail = console.error) {
    const recovery = verb === 'backup-recover';
    if (recovery ? args.length !== 0 : verb !== 'backup-rotate' || args.length !== 4 || args[0] !== '--review'
        || !args[1] || args[2] !== '--approved-sha256' || !/^[a-f0-9]{64}$/.test(args[3])) {
        fail(recovery ? 'Usage: pnpm office backup-recover'
            : 'Usage: pnpm office backup-rotate --review FILE --approved-sha256 DIGEST');
        return 2;
    }
    try {
        const run = () => {
            const file = readBoundedBytesNoFollowSync(args[1], 16 * 1024 * 1024);
            if ('reason' in file) throw Error('Unreadable backup review');
            return rotateBackups(root, JSON.parse(file.bytes.toString('utf8')), args[3]);
        };
        const result = recovery ? recoverRotation(root) : run();
        print(JSON.stringify(result, null, 2));
        return result.status === (recovery ? 'restored' : 'completed') ? 0 : 1;
    } catch {
        fail('Backup rotation stopped. Inspect backup-rotation and its pending or completed receipt before continuing.');
        return 1;
    }
}
