import { userInfo } from 'node:os';
import { join } from 'node:path';
import { readRecovery } from '../../server/workers/subscription/review/read-recovery.ts';

try {
    const [flag, study, ...extra] = process.argv.slice(2);
    if (flag !== '--report' || !study || extra.length) throw Error('Invalid arguments');
    console.log(JSON.stringify(readRecovery(join(userInfo().homedir, '.office-subscription'), study), null, 2));
} catch {
    console.error('Cannot verify recovery study. Use --report STUDY for a recorded run.');
    process.exitCode = 1;
}
