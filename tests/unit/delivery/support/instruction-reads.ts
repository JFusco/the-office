import { createHash } from 'node:crypto';
import type { Store } from '../../../../server/store/store';

export function instructionEntry(text: string) {
    const id = createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0${text}`).digest('hex');
    return `100644 blob ${id}\tAGENTS.md\n`;
}

/** The AGENTS.md text the synthetic target holds. */
export const SUPPLIED_AGENTS = '# Synthetic repository instructions\n';

/**
 * Answers exactly the reads `readSuppliedInstructions` makes before a stage that starts in the primary checkout,
 * with origin/<target> at `sha` holding `SUPPLIED_AGENTS`. Any other command is undefined, for the caller's own runner.
 */
export function instructionReads(project: Pick<Store['project'], 'repository' | 'target'>, sha: string) {
    const { repository, target } = project;
    const answers = new Map([
        ['remote get-url origin', `https://github.com/${repository}.git\n`],
        [`fetch --no-tags --refmap= --no-prune --no-recurse-submodules --no-write-fetch-head origin +refs/heads/${target}:refs/remotes/origin/${target}`, ''],
        [`rev-parse refs/remotes/origin/${target}`, `${sha}\n`],
        [`ls-tree ${sha} -- AGENTS.md`, instructionEntry(SUPPLIED_AGENTS)],
        [`show ${sha}:AGENTS.md`, SUPPLIED_AGENTS],
    ]);
    return (program: string, args: string[]): string | undefined => program === 'git' ? answers.get(args.join(' ')) : undefined;
}
