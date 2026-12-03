import { z } from 'zod';

const positiveId = z.number().int().positive();
export const githubObjectId = z.string().regex(/^[a-f0-9]{40}(?![\s\S])/);
export const githubNodeId = z.string().regex(/^[A-Za-z0-9_+=/-]{1,160}(?![\s\S])/);

export const cmsSourceHandoffPolicy = z.strictObject({
    repositoryId: positiveId,
    workflowId: positiveId,
    producerCommit: githubObjectId,
    issueNumber: positiveId,
    issueNode: githubNodeId,
});

export type CmsSourceHandoffPolicy = z.infer<typeof cmsSourceHandoffPolicy>;
