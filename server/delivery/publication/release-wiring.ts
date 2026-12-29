/**
 * The CMS release-suppression wiring the Office recognizes, as committed text. Only the release-marker policy read
 * (`release-marker-policy.ts`) looks for exactly these; it does not execute the files.
 */
export const RELEASE_ANALYZER_PATH = './scripts/semantic-release-analyzer.cjs';
/** The analyzer hands only filtered commits to the official commit analyzer. */
export const ANALYZER_FILTERS_COMMITS = 'commits: filterReleaseCommits(context.commits)';
/** The filter drops a commit whose complete message contains the marker, case-sensitively. */
export const FILTER_DROPS_MARKED = "commits.filter(commit => !String(commit.message || '').includes('[skip release]'))";

/**
 * Exact digest() values for the three reviewed sources in the receipt form. The analyzer
 * awaits the filtered call, optionally records head, release and count, then returns release.
 * Pin the complete module and its wiring rather than matching arbitrary statements around
 * the write. Any change needs review against the fixture before expanding this allowance.
 */
export const RECEIPT_WIRING = {
    config: 'e4663ad15fe839e85669a7a9ddd8f243f26245c5386108b45264465a604709c8',
    analyzer: '4d4ff7b7eccb52580736b4331a98d8875718e26f5a03d8d9cd404e86f962042e',
    filter: '66e15ccef865aeb6e335133f8bd216353f21e67cbb0b7504568e6171c42bf2b1',
} as const;
