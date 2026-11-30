import { z } from 'zod';
import { validModelSetting } from '../../telemetry/model-routes';
import type { QuotaObservation } from './refusal';

const stage = z.enum(['implement','update-base']);
const setting = z.object({stage,role:z.literal('developer'),provider:z.literal('codex'),model:z.string(),effort:z.string()}).strict()
    .refine(r => validModelSetting({model:r.model,effort:r.effort}), 'Invalid fallback model or effort');
const settings = z.array(setting).max(2).refine(rows => new Set(rows.map(r => r.stage)).size === rows.length, 'Duplicate fallback stage');
export type QuotaSetting = z.infer<typeof setting>;
export interface QuotaRoute extends QuotaSetting {
    kind: 'quota'; project: string; repository: string; ticket: string; job: string;
    pr?: number; acceptedHead?: string; observation: QuotaObservation;
}
export function assertQuotaSettings(input: unknown): asserts input is QuotaSetting[] | undefined {
    if (input !== undefined) settings.parse(input);
}
