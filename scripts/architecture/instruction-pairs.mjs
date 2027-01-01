import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Also runs for Markdown-only PRs, before dependencies are installed.
export function checkPairs(paths, read) {
    const scopes = new Set(['.', 'server', 'src', ...paths.map(path => dirname(path))]);
    const errors = [];
    const root = read('AGENTS.md') ?? '';
    for (const scope of scopes) {
        const agents = join(scope, 'AGENTS.md'), claude = join(scope, 'CLAUDE.md');
        if (!read(agents)?.trim()) errors.push('Missing or empty ' + agents);
        const instructions = (read(claude) ?? '').replace(/<!--[^]*?-->/g, '').trim();
        if (instructions.split(/\r?\n/)[0] !== '@AGENTS.md')
            errors.push(claude + ' must start with @AGENTS.md after comments');
        if (scope !== '.' && !root.includes('](' + agents + ')'))
            errors.push('Link ' + agents + ' from the root AGENTS.md');
    }
    return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const list = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard',
        'AGENTS.md', 'CLAUDE.md', '*/AGENTS.md', '*/CLAUDE.md'], { encoding: 'utf8' });
    const errors = checkPairs(list.split('\0').filter(Boolean), path =>
        lstatSync(path, { throwIfNoEntry: false })?.isFile() ? readFileSync(path, 'utf8') : undefined);
    if (errors.length) throw new Error(errors.join('\n'));
    console.log('PASS instruction pairs');
}
