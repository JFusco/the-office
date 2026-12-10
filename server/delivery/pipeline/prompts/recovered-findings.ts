/** Tells a worker how to carry each retained finding ID of a recovered or handed-off candidate. */
export function recoveredFindingsGuidance(findingIds: string[]): string {
    return `RECOVERED FINDINGS: Return an explicit disposition for every original ID ${JSON.stringify(findingIds)}. ` +
        'Base each disposition on evidence from the exact candidate commit and name that evidence in the finding\'s actual field. ' +
        'To pass, Review must return status=fixed or status=verified for each ID; to pass, QA must independently return status=verified for each ID on the exact candidate commit. ' +
        'In the review or validate stage, return any ID you cannot resolve on that commit as status=open with the missing evidence, and block. An omitted ID is never a resolution. Never drop an original finding.';
}
