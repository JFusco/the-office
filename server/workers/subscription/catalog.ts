import { z } from 'zod';

// Codex 0.180.0 may declare these built-ins before the turn context. This
// schema describes declarations only. No invocation or output belongs here.
const name = z.string().min(1);
const fn = (key: string) => z.strictObject({
    type: z.literal('function'), name: z.literal(key), description: z.string(), strict: z.literal(false),
    parameters: z.strictObject({
        type: z.literal('object'), properties: z.record(z.string(), z.unknown()),
        required: z.array(z.string()), additionalProperties: z.boolean(),
    }),
});
const exec = z.strictObject({
    type: z.literal('custom'), name: z.literal('exec'), description: z.string(),
    format: z.strictObject({ type: z.literal('grammar'), syntax: z.literal('lark'), definition: name }),
});
const namespace = { type: z.literal('namespace'), description: z.string() };
const catalog = z.strictObject({
    type: z.literal('additional_tools'), role: z.literal('developer'), id: name,
    tools: z.tuple([
        z.strictObject({ ...namespace, name: z.literal('functions'),
            tools: z.tuple([exec, fn('wait'), fn('request_user_input_async')]) }),
        z.strictObject({ ...namespace, name: z.literal('clock'), tools: z.tuple([fn('sleep')]) }),
    ]),
});

export function initialCatalog(payload: unknown) {
    return catalog.safeParse(payload).success;
}
