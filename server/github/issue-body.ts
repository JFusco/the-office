/** A null body is an observed empty description. An omitted field leaves coverage unknown. */
export const hasIssueBody = (issue: { body?: unknown } | null | undefined) => issue?.body === null || typeof issue?.body === 'string';
