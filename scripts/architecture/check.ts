import { pathToFileURL } from 'node:url';
import { audit, inventory } from './audit';
import { compare } from './compare';
import { committedFiles, comparisonBase, renames, repositoryGit, workingFiles } from './snapshot';

export function check(cwd: string, ref: string) {
    const git = repositoryGit(cwd);
    const sha = comparisonBase(git, ref);
    const before = committedFiles(git, sha), current = workingFiles(cwd, git);
    const exceptions = 'scripts/architecture/exceptions.json';
    const result = compare(audit(before), audit(current), renames(git, sha),
        current.get(exceptions), before.get(exceptions));
    if ([...new Set([...before.keys(), ...current.keys()])].some(path =>
        (path.startsWith('scripts/architecture/') || path.startsWith('tests/unit/tooling/architecture/')
            || path === '.github/workflows/quality.yml' || path === 'package.json' || path === 'tsconfig.json')
        && before.get(path) !== current.get(path)))
        result.review.push('Check rule, exception, build or test configuration changes against the base.');
    return { sha, ...result };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const cwd = process.cwd();
    if (process.argv[2] === '--audit') {
        console.log(JSON.stringify(inventory(audit(workingFiles(cwd, repositoryGit(cwd)))), null, 2));
    } else {
        const { sha, errors, review } = check(cwd, process.argv[2] ?? 'origin/main');
        console.log('Architecture comparison with ' + sha);
        for (const message of review) {
            const line = message.replace(/[\r\n]/g, ' ');
            if (process.env.GITHUB_ACTIONS === 'true') console.log('::warning::REVIEW ' + line.replaceAll('%', '%25'));
            else console.log('REVIEW ' + line);
        }
        for (const message of errors) console.error('FAIL ' + message.replace(/[\r\n]/g, ' '));
        if (errors.length) process.exitCode = 1;
        else console.log('PASS architecture checks');
    }
}
