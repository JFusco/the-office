import { expect, test } from 'vitest';
import { z } from 'zod';
import { JiraReadbackSchema } from '../../../server/jira-azure/readback-schema';

test('native readback keeps its strict required shape and preserves historical values without adding fields', () => {
    const original = { key: 'CEC-999', assignee: 'fixture-account', subtask: false, boardMember: true, status: 'QA', statusId: 'qa', updated: 'fixture', existingPrId: 0, existingOwner: 'Retained original observation', blocker: 'Retained original blocker' };
    expect(JiraReadbackSchema.parse(original)).toEqual(original);
    const json = z.toJSONSchema(JiraReadbackSchema);
    expect(json.additionalProperties).toBe(false); expect([...json.required!].sort()).toEqual(Object.keys(original).sort());
    expect(JiraReadbackSchema.safeParse({ ...original, stageAccepted: true }).success).toBe(false);
    expect(JiraReadbackSchema.safeParse({ ...original, existingOwner: undefined }).success).toBe(false);
});

test('the model response fields distinguish a coordinated reader and pending QA from actual blocking uncertainty', () => {
    const properties = z.toJSONSchema(JiraReadbackSchema).properties!;
    const owner = properties.existingOwner, blocker = properties.blocker;
    if (typeof owner !== 'object' || typeof blocker !== 'object') throw new Error('Native readback fields must have object schema metadata');
    expect(owner.description).toContain('verified current coordination');
    expect(owner.description).toContain('Name an owner only from positive current evidence of competing execution');
    expect(owner.description).toContain('a session shown actively working or waiting on this exact ticket');
    expect(owner.description).toContain('neither establish nor clear an owner, and are not blockers');
    expect(blocker.description).toContain('stage work, not dispatch blockers');
    expect(blocker.description).toContain('before feature actions');
    expect(blocker.description).toContain('uncertain external action');
});
