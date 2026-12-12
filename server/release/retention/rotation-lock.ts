import { lstatSync, realpathSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { acquireDeployLock, deployLockPath } from '../deploy-lock';

const action = 'backup-rotation';

function owner(path: string) {
    const file = readBoundedBytesNoFollowSync(path, 4096);
    if ('reason' in file) throw Error('Unreadable rotation lock');
    if (JSON.parse(file.bytes.toString('utf8')).operation !== action) throw Error('Deployment lock present');
    return { sha256: file.sha256, identity: file.identity };
}

/** Only an earlier dead rotation may be reclaimed. Leave any deployment lock to its controller. */
export class RotationLock {
    private readonly path: string;
    private readonly held: ReturnType<typeof owner>;
    private readonly release: () => void;

    constructor(root: string) {
        this.path = deployLockPath(realpathSync(root));
        if (lstatSync(this.path, { throwIfNoEntry: false })) owner(this.path);
        const lock = acquireDeployLock(root, action);
        this.release = lock.release;
        try {
            if (lock.reclaimed && lock.reclaimed.operation !== action) throw Error('Overlapping deployment');
            this.held = owner(this.path);
        } catch (error) { lock.release(); throw error; }
    }

    check(root: string) {
        if (this.path !== deployLockPath(realpathSync(root)) || lstatSync(this.path + '.reclaim', { throwIfNoEntry: false })
            || !isDeepStrictEqual(owner(this.path), this.held)) throw Error('Lost rotation lock');
    }

    close() {
        if (isDeepStrictEqual(owner(this.path), this.held)) this.release();
    }
}
