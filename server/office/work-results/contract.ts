import {createHash} from 'node:crypto';
import {z} from 'zod';
export const hash = (...values: unknown[]) => createHash('sha256').update(JSON.stringify(values)).digest('hex');
export const projectId = z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/);
export const repositoryName = z.string().regex(/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9][a-z0-9._-]{0,99}$/);
export const commit = z.string().regex(/^[a-f0-9]{40}$/);
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const instant = z.iso.datetime();
const finding = z.strictObject({ref:digest,status:z.enum(['open','fixed','verified'])});
const member = z.strictObject({
    source:z.enum(['worker','review','maintenance']), at:instant, fallback:z.boolean(),
    status:z.enum(['failed','blocked','reroute','interrupted','passed','repair']), findings:z.array(finding).max(8),
    commit:commit.optional(),
});
const check = z.strictObject({
    label:z.enum(['build','test','lint','other']), sha:commit, observedAt:instant,
    status:z.enum(['completed','queued','pending','in_progress']),
    conclusion:z.enum(['success','failure','cancelled','neutral','skipped','timed_out','pending','error','unknown']),
}).refine(row => (row.status === 'completed') === (row.conclusion !== 'pending'));
const incident = z.strictObject({
    incidentId:digest, source:z.enum(['delivery','maintenance']),at:instant,
    ticketRef:digest.optional(),pr:z.number().int().positive().optional(),head:commit.optional(),
    members:z.array(member).min(1).max(16),checks:z.array(check).max(8),
});
export const feed = z.strictObject({
    kind:z.literal('office-work-results'),version:z.literal(1),project:projectId,repository:repositoryName,generatedAt:instant,
    incidents:z.array(incident).max(100),
    coverage:z.strictObject({limited:z.boolean(),incomplete:z.boolean(),excluded:z.number().int().nonnegative(),
        reasons:z.array(z.literal('scan-incomplete')).max(1), github:z.enum(['fresh','stale','unavailable','partial'])}),
});
export type Incident=z.infer<typeof incident>;
export type Member=z.infer<typeof member>;
export type Coverage=z.infer<typeof feed>['coverage'];
