import { expect, test } from 'vitest';
import { z } from 'zod';
import { assertStrictOutputSchema } from '../../../server/workers/structured-output';
import {
    CurrentResultSchema, KnowledgeQAResultSchema, KnowledgeResultSchema, OfficeQAResultSchema,
    ReleaseMarkerCorrectionResultSchema, ResultSchema,
} from '../../../server/workers/stage-result-schema';
import { result } from '../knowledge/knowledge-fixture';

const note = { id: 'note', status: 'open', summary: 'Future improvement', expected: '', actual: '', attempts: 0 } as const;
const base = result('review');
const messages = [{ sha: 'b'.repeat(40), message: 'docs: explain metadata' }];
const knowledgeCitations = [{ reference: 'lesson:project:review@1', reason: 'Review guidance' }];

test.each([
    ['ordinary', CurrentResultSchema, {}],
    ['QA', OfficeQAResultSchema, { qa: null }],
    ['citations', KnowledgeResultSchema, { knowledgeCitations }],
    ['QA with citations', KnowledgeQAResultSchema, { qa: null, knowledgeCitations }],
    ['marker correction', ReleaseMarkerCorrectionResultSchema, { messages }],
] as const)('%s worker requires an explicit boolean and its saved reader preserves both generations', (_name, schema, fields) => {
    assertStrictOutputSchema(z.toJSONSchema(schema, { target: 'draft-7' }));
    const historical = { ...base, ...fields, findings: [note] };
    expect(ResultSchema.parse(historical)).toStrictEqual(historical);
    expect(schema.safeParse(historical).success).toBe(false);
    for (const advisory of [true, false]) {
        const current = { ...historical, findings: [{ ...note, advisory }] };
        expect(schema.parse(current)).toStrictEqual(current);
        expect(ResultSchema.parse(current)).toStrictEqual(current);
    }
    for (const findings of [[{ ...note, advisory: null }], [{ ...note, advisory: 'false' }], [{ ...note, advisory: true, extra: 1 }],
        [note, { ...note, id: 'second', advisory: true }]]) {
        expect(schema.safeParse({ ...historical, findings }).success).toBe(false);
        expect(ResultSchema.safeParse({ ...historical, findings }).success).toBe(false);
    }
});

test('pre-release-wait results retain the native finding keys', () => {
    const { resolution: _resolution, ...legacy } = { ...base, findings: [note] };
    for (const saved of [legacy, { ...legacy, resolution: { kind: 'provider-wait', findingIds: ['note'], evidenceIds: ['check'] } }])
        expect(ResultSchema.parse(saved)).toStrictEqual(saved);
});

test('typed findings require a version 2 QA report while historical findings accept either version', () => {
    const oldReport = {
        version: 1, stage: 'github-validate', ticket: 'GH-5', commit: base.commit, validation: 'independent-checks',
        setup: { status: 'ready', summary: 'Ready', owner: 'QA', nextAction: 'Run checks', url: '', actor: '', resources: [] },
        cases: [{ id: 'A', check: 'Check schema', kind: 'acceptance', status: 'passed', expected: 'Equal', observed: 'Equal', evidenceIds: [] }],
        nextOwner: 'Lead', nextAction: 'Review result',
    };
    const currentReport = { ...oldReport, version: 2, cases: oldReport.cases.map(item => ({ ...item, criterionId: null })) };
    for (const fields of [{}, { knowledgeCitations }]) {
        for (const qa of [oldReport, currentReport]) {
            const saved = { ...base, ...fields, findings: [note], qa };
            expect(ResultSchema.parse(saved)).toStrictEqual(saved);
        }
        const typed = { ...base, ...fields, findings: [{ ...note, advisory: true }], qa: currentReport };
        expect(ResultSchema.parse(typed)).toStrictEqual(typed);
        expect(ResultSchema.safeParse({ ...typed, qa: oldReport }).success).toBe(false);
    }
});
