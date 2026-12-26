import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const checkout = fileURLToPath(new URL('../../../../', import.meta.url));

// Bind the actual Office source checkout, independently of the caller's
// working directory, Git overrides and the model's disposable directory.
export function recoveryRevision(root = checkout) {
    if (!existsSync(join(root, '.git'))) throw Error('Missing recovery checkout');
    const status = execFileSync('git', [
        '--no-optional-locks', '-c', 'core.fsmonitor=false', '-c', 'core.untrackedCache=false',
        'status', '--porcelain=v2', '--branch', '--untracked-files=all', '--ignore-submodules=none',
    ], {
        cwd: root, encoding: 'utf8', timeout: 5000, stdio: ['ignore', 'pipe', 'pipe'],
        env: { PATH: '/usr/bin:/bin', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' },
    });
    const [oid, ...rest] = status.trimEnd().split('\n');
    const revision = /^# branch\.oid ([a-f0-9]{40})$/.exec(oid)?.[1];
    if (!revision || !rest.length || rest.some(line => !line.startsWith('# branch.')))
        throw Error('Uncommitted recovery checkout');
    return revision;
}
