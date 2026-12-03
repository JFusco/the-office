import { HistoryRefusal } from './history-budget';
import type { HistoryGit } from './local-history';

const unreadable = () => new HistoryRefusal('Candidate filter configuration or attributes could not be read completely.');

function records(output: string) {
    if (!output) return [];
    if (!output.endsWith('\0') || output.includes('\uFFFD')) throw unreadable();
    return output.slice(0, -1).split('\0');
}

/** A status read can apply a clean or process filter while comparing a tracked file to the index. */
export async function assertNoCheckoutFilters(git: HistoryGit) {
    const drivers = new Set<string>();
    for (const entry of records(await git(['config', '--null', '--list', '--includes']))) {
        const newline = entry.indexOf('\n');
        const key = newline < 0 ? entry : entry.slice(0, newline);
        const driver = /^filter\.(.*)\.(?:clean|process)$/.exec(key);
        if (driver && (newline < 0 || entry.slice(newline + 1))) drivers.add(driver[1]);
    }
    if (!drivers.size) return;

    const paths = records(await git(['ls-files', '--cached', '-z']));
    if (!paths.length) return;
    const attributes = records(await git(['check-attr', '-z', '--stdin', 'filter'], { input: paths.join('\0') + '\0' }));
    if (attributes.length !== paths.length * 3 ||
        paths.some((path, i) => !path || attributes[i * 3] !== path || attributes[i * 3 + 1] !== 'filter'))
        throw unreadable();
    if (paths.some((_, i) => drivers.has(attributes[i * 3 + 2])))
        throw new HistoryRefusal('Candidate status could run an external clean or process filter.');
}
