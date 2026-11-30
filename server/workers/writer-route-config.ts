import { z } from 'zod';

const Route = z.object({
    project: z.string(), repository: z.string(), ticket: z.string(), job: z.uuid(),
    pr: z.number().int().positive().optional(), acceptedHead: z.string().regex(/^[a-f0-9]{40}$/).optional(),
    stage: z.enum(['implement', 'update-base']), provider: z.literal('codex'),
    model: z.literal('gpt-6-astra'), effort: z.literal('high'),
}).strict();

export type WriterRoute = z.infer<typeof Route>;
const approved = [
    ['accessibility-standards', 'JFusco/accessibility-standards', 'GH-34', 'ebc1c36c-bfb0-42b5-8a47-b80b0eb3dd68', 'implement', undefined, undefined],
    ['cms-field-vocabulary', 'JFusco/cms-field-vocabulary', 'GH-189', 'dd9158e1-9cb4-4e34-8e45-17fe3568e4be', 'update-base', undefined, undefined],
    ['accessibility-standards','JFusco/accessibility-standards','GH-33','3719b589-1330-4fe6-b8fd-3e760da9c067','update-base',62,'b4d4172d3ac521198c526c3dcc9ec928ef1d6cc0'],
    ['accessibility-standards','JFusco/accessibility-standards','GH-23','65adb429-9566-45ea-823d-0ed564b5927d','update-base',61,'c9c146b68db0d88dd202a96b5c7f74753fac3437'],
] as const;

/** These four assignments retain their exact historical authorization even when its option is withdrawn. */
export const originalWriterStage = (job: string, stage: string) => approved.some(row => row[3] === job && row[4] === stage);

export function permittedWriterRoute(value: unknown): value is WriterRoute {
    const parsed = Route.safeParse(value);
    if (!parsed.success) return false;
    const r = parsed.data;
    return approved.some(([project,repo,ticket,job,stage,pr,head]) => r.project === project && r.repository === repo &&
        r.ticket === ticket && r.job === job && r.stage === stage && r.pr === pr && r.acceptedHead === head);
}

export function assertWriterRoutes(value: unknown): asserts value is WriterRoute[] | undefined {
    if (value === undefined) return;
    if (!Array.isArray(value) || value.length > approved.length || !value.every(permittedWriterRoute) ||
        new Set(value.map(r => r.job)).size !== value.length) throw new Error('Unapproved, invalid or duplicate delivery writer route');
}
