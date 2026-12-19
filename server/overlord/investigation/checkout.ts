import { rmSync } from 'node:fs';
import { join } from 'node:path';
import type { command } from '../../workers/process';

const paths = ['.', ...['.env*','*.pem','*.key','*.p12','.npmrc','*.sqlite*','*.db','.local','.state','graphify-out','wiki','node_modules','*.lockb']
    .flatMap(path => ['**/' + path, '**/' + path + '/**']).map(path => ':(exclude,icase,glob)' + path)];

/** Import filtered files as a pack. Writing thousands of loose objects with git add
 * on every case is slow on macOS. Run in the same sandbox as archive extraction.
 * File contents have byte counts. Git paths are quoted, and symlinks are never followed. */
const pack = `
const fs = require("node:fs"), write = v => process.stdout.write(v);
function visit(dir) {
    for (const file of fs.readdirSync(dir || ".", { withFileTypes:true })) {
        if (file.name === ".git") continue;
        const path = dir + file.name;
        if (file.isDirectory()) { visit(path + "/"); continue; }
        const link = file.isSymbolicLink();
        if (!link && !file.isFile()) throw Error("Unexpected archive member");
        const mode = link ? "120000" : fs.statSync(path).mode & 0o100 ? "100755" : "100644";
        const bytes = link ? fs.readlinkSync(path, {encoding:"buffer"}) : fs.readFileSync(path);
        write("M " + mode + " inline " + JSON.stringify(path) + "\\ndata " + bytes.length + "\\n");
        write(bytes);
        write("\\n");
    }
}
write("commit refs/heads/evidence\\ncommitter Overlord <local@invalid> 0 +0000\\ndata 47\\nSource " + process.argv[1] + "\\n");
if (process.argv[2] === "next") write("from refs/heads/evidence^0\\n");
write("deleteall\\n");
visit("");
write("\\ndone\\n");
`;

/** Reconstruct a short, filtered first-parent history without copying a live .git,
 * author details, commit bodies, hooks, ignored files, remotes or unrelated refs. */
export async function checkout(dir: string, name: 'project' | 'office', repo: string, sha: string, execute: typeof command,
    unpack: (script: string, archive: string) => Promise<string>) {
    const read = { cwd: repo, readOnly: true, timeout: 45_000,
        env: { GIT_NO_REPLACE_OBJECTS: '1', GIT_ALLOW_PROTOCOL: '', GIT_TERMINAL_PROMPT: '0' } };
    const log = name === 'office' ? '' : await execute('git', ['rev-list','--first-parent','--max-count=2',sha,'--',...paths], read);
    const changes = log.trim().split('\n');
    // When HEAD only touched excluded paths, the first relevant change already
    // has the same visible tree. Take the preceding revision as the comparison.
    const history = changes[1] ? [changes[1], sha] : [sha];
    if (changes.length > 2 || [...history, ...changes.filter(Boolean)].some(id => !/^[a-f0-9]{40}$/.test(id))) throw Error('Unverified source history');
    for (const [index, id] of history.entries()) {
        const archive = join(dir, name + '-' + index + '.tar');
        await execute('git', ['archive', '--format=tar', id, '--', ...paths],
            { ...read, stdoutPath: archive, stdoutLimit: 128 * 1024 * 1024 });
        try {
            await unpack([
                'set -e',
                ...(index ? [] : ['mkdir ' + name + '-checkout']),
                'cd ' + name + '-checkout',
                ...(name === 'office' ? [] : [index ? 'git rm -qrf --ignore-unmatch -- .' : 'git init --template= -q -b evidence']),
                '/usr/bin/tar -xf "$1" --no-same-owner --no-same-permissions',
                ...(name === 'office' ? [] : [
                    "node -e '" + pack + "' " + id + (index ? ' next' : '') + ' | git fast-import --quiet --done',
                    'git reset -q --mixed HEAD',
                ]),
                ...(id === sha ? ['cd ..', 'test ! -e ' + name, 'test ! -L ' + name, 'mv ' + name + '-checkout ' + name] : []),
            ].join('\n'), archive);
        } finally { rmSync(archive, { force:true }); }
    }
}
