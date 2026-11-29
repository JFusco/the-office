import { expect, test } from 'vitest';
import { z } from 'zod';
import { KnowledgeQAResultSchema, KnowledgeResultSchema, ResultSchema } from '../../../../server/workers/agents';
import { assertStrictOutputSchema } from '../../../../server/workers/structured-output';
import { result } from '../knowledge-fixture';

test('native result schemas use a strict list and historical readers preserve old and new results', () => {
    for (const schema of [KnowledgeResultSchema, KnowledgeQAResultSchema])
        expect(() => assertStrictOutputSchema(z.toJSONSchema(schema, { target: 'draft-7' }))).not.toThrow();
    const historical = result('review');
    expect(ResultSchema.parse(historical)).toEqual(historical);
    expect(KnowledgeResultSchema.safeParse(historical).success).toBe(false);
    const current = { ...historical, knowledgeCitations: [{ reference: 'lesson:project:example@2', reason: 'Compared the release manifest.' }] };
    expect(ResultSchema.parse(current)).toEqual(current);
    expect(ResultSchema.parse({ ...current, qa: null })).toEqual({ ...current, qa: null });
    expect(KnowledgeResultSchema.safeParse({ ...current, knowledgeCitations: [] }).success).toBe(true);
    expect(KnowledgeResultSchema.safeParse({ ...current, knowledgeCitations: [{ reference: 'lesson:project:example@2' }] }).success).toBe(false);
});
