import type { Store } from '../../../../server/store/store';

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
        [`ls-tree ${sha} -- AGENTS.md`, `100644 blob ${'e'.repeat(40)}\tAGENTS.md\n`],
        [`show ${sha}:AGENTS.md`, SUPPLIED_AGENTS],
    ]);
    return (program: string, args: string[]): string | undefined => program === 'git' ? answers.get(args.join(' ')) : undefined;
}
