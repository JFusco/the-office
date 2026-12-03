import { isDeepStrictEqual } from 'node:util';
import { isSha } from '../../publication/original-git';
import { HistoryRefusal } from './history-budget';
import type { HistoryPin } from './history-pin';
import type { HistorySource } from './history-source';
import type { HistoryGit } from './local-history';
import { targetUpdate } from './target-update';

export type LandedPull = { number: number; merge: string; head: string; mergedAt: string; actor: string; count: unknown };
type Read = (path: string, paginate?: boolean) => Promise<any>;

const ambiguous = () => new HistoryRefusal('Incomplete attributable single-parent landing.');

function commitSeries(output: string, head: string, count: number) {
    const rows = output.trimEnd().split('\n').map(line => line.split(' '));
    if (rows.length !== count || rows[0][0] !== head ||
        new Set(rows.map(row => row[0])).size !== count ||
        rows.some((row, index) => row.length !== 2 || !row.every(isSha) ||
            index < rows.length - 1 && row[1] !== rows[index + 1][0]))
        throw ambiguous();
    return rows;
}

export async function landingBoundary(
    history: HistorySource, git: HistoryGit, read: Read, pin: HistoryPin, pull: LandedPull, now: number,
) {
    const { number, merge, head } = pull;
    const parents = (await git(['show', '-s', '--no-show-signature', '--format=%P', merge])).trimEnd().split(' ');
    if (!parents.every(isSha) || parents.length > 2) throw new HistoryRefusal('Ambiguous landing boundary.');
    const immediate = parents[0];
    if (parents.length === 2) {
        if (parents[1] !== head) throw new HistoryRefusal('The merge parents do not identify the covering PR head.');
        return immediate;
    }

    const { count } = pull;
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 1 || count > 250) throw ambiguous();
    const commits = await read('pulls/' + number + '/commits?per_page=100', true);
    if (!Array.isArray(commits) || commits.length !== count || commits.at(-1)?.sha !== head ||
        commits.some((c, index) => !isSha(c?.sha) || !Array.isArray(c.parents) || c.parents.length !== 1 ||
            !isSha(c.parents[0]?.sha) || index > 0 && c.parents[0].sha !== commits[index - 1]?.sha) ||
        new Set(commits.map(c => c.sha)).size !== count)
        throw ambiguous();

    const listed = commits.map(c => [c.sha, c.parents[0].sha]).reverse();
    history.remember('commits:' + number, listed);
    const series = (tip: string) => git(['log', '--first-parent', '--no-patch', '--no-show-signature',
        '--max-count=' + count, '--format=%H %P', tip]).then(output => commitSeries(output, tip, count));
    if (!isDeepStrictEqual(listed, await series(head))) throw ambiguous();

    let previous = immediate;
    if (count > 1) {
        const update = await targetUpdate(read, pin.project.target, merge, pull.actor, pull.mergedAt, now);
        history.remember('target-update:' + number, update);
        previous = update.before;
        if (previous !== immediate && (await series(merge)).at(-1)?.[1] !== previous)
            throw new HistoryRefusal('The recorded target update does not precede the full landed series.');
    }

    const diff = (from: string, to: string) => history.budget.capture((stdoutPath, stdoutLimit) =>
        git(['diff', '--no-ext-diff', '--no-textconv', '--binary', '--full-index', '--ignore-submodules=none',
            '--submodule=short', '--no-color', '--no-renames', '--no-relative', '--src-prefix=a/', '--dst-prefix=b/',
            '--diff-algorithm=myers', from, to, '--'], { stdoutPath, stdoutLimit }), history.budget.limits.diff);
    const original = await diff(listed.at(-1)![1], head);
    const matches = async (from: string) => {
        const landed = await diff(from, merge);
        return original.length === landed.length && original.equals(landed);
    };
    const immediateMatch = await matches(immediate);
    if (!(previous === immediate ? immediateMatch : await matches(previous)))
        throw new HistoryRefusal('The full landed delta differs from the original pull.');
    return previous;
}
