import { expect, test } from 'vitest';
import { z } from 'zod';
import { TriageChange, TriageChangeReply, triageChange } from '../../../server/triage/settings';
import { ReplySchema } from '../../../server/conversations/conversations';
import { assertStrictOutputSchema } from '../../../server/workers/structured-output';

test('a model returns one flat triage change with both fields present', () => {
    expect(TriageChangeReply.parse({ enabled: false, assignee: '' })).toEqual({ enabled: false, assignee: '' });
    expect(TriageChangeReply.parse({ enabled: true, assignee: 'JFusco' })).toEqual({ enabled: true, assignee: 'JFusco' });
    expect(() => TriageChangeReply.parse({ enabled: false })).toThrow();
    // An enable without an account is refused when the reply is parsed, before anything is saved.
    expect(() => TriageChangeReply.parse({ enabled: true, assignee: '' })).toThrow('An enabled triage change names its account');
    expect(() => TriageChangeReply.parse({ enabled: true, assignee: '   ' })).toThrow();
    expect(() => ReplySchema.shape.pickupChange.parse({ enabled: true, assignee: '' })).toThrow();
    expect(() => TriageChangeReply.parse({ enabled: true, assignee: 'JFusco', status: 'Ready' })).toThrow();
    const wire = z.toJSONSchema(TriageChangeReply, { target: 'draft-7' });
    expect(wire.required).toEqual(['enabled', 'assignee']);
    expect(JSON.stringify(wire)).not.toContain('oneOf');
});

test('the reply becomes the stored change: a disable drops its assignee and an enable keeps it', () => {
    expect(triageChange({ enabled: false, assignee: 'left over' })).toEqual({ enabled: false });
    expect(triageChange({ enabled: true, assignee: 'JFusco' })).toEqual({ enabled: true, assignee: 'JFusco' });
    expect(TriageChange.parse(triageChange({ enabled: false, assignee: '' }))).toEqual({ enabled: false });
    expect(TriageChange.parse(triageChange({ enabled: true, assignee: ' JFusco ' }))).toEqual({ enabled: true, assignee: 'JFusco' });
    // The stored rule refuses an enable without an account too, so a caller that skips the reply check cannot guess one.
    expect(() => TriageChange.parse(triageChange({ enabled: true, assignee: '' }))).toThrow();
});

test('the conversation reply sent to the provider carries no union of objects', () => {
    const wire = z.toJSONSchema(ReplySchema, { target: 'draft-7' });
    expect(JSON.stringify(wire)).not.toContain('oneOf');
    expect(() => assertStrictOutputSchema(wire)).not.toThrow();
    expect(ReplySchema.shape.pickupChange.parse(null)).toBeNull();
    expect(ReplySchema.shape.pickupChange.parse({ enabled: false, assignee: '' })).toEqual({ enabled: false, assignee: '' });
});
