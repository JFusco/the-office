import {mkdtempSync,writeFileSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {expect,test} from 'vitest';
import {z} from 'zod';
import {ReplySchema} from '../../../server/conversations/conversations';
import {ResultSchema} from '../../../server/workers/agents';
import {MaintenanceSchema} from '../../../server/maintenance/maintenance';
import {assertWorkerSchema,assertStrictOutputSchema,completedOutput} from '../../../server/workers/structured-output';
import {workerFailure,command} from '../../../server/workers/process';
test('every conversation reply field is required, including nullable pickupChange, at every schema depth',()=>{
 for(const schema of [ReplySchema,ResultSchema,MaintenanceSchema])expect(()=>assertStrictOutputSchema(z.toJSONSchema(schema,{target:'draft-7'}))).not.toThrow();
 expect(z.toJSONSchema(ReplySchema).required).toContain('pickupChange');
 expect(()=>assertStrictOutputSchema(z.toJSONSchema(z.object({optional:z.string().optional()}).strict()))).toThrow('required must include optional');
});
test('a union of objects is refused locally with its path, where the provider would refuse it at every run',()=>{
 const union=z.discriminatedUnion('enabled',[z.object({enabled:z.literal(false)}).strict(),z.object({enabled:z.literal(true),assignee:z.string()}).strict()]);
 const wire=z.toJSONSchema(z.object({pickupChange:union.nullable()}).strict(),{target:'draft-7'});
 expect(JSON.stringify(wire)).toContain('oneOf');
 expect(()=>assertStrictOutputSchema(wire)).toThrow('Invalid Office response schema at schema.properties.pickupChange.anyOf[0]: oneOf is not permitted');
 // A nullable object and a plain union stay anyOf, which the provider accepts.
 const accepted=z.toJSONSchema(z.object({value:z.object({name:z.string()}).strict().nullable(),either:z.union([z.string().min(1),z.number()])}).strict(),{target:'draft-7'});
 expect(JSON.stringify(accepted)).toContain('anyOf');
 expect(JSON.stringify(accepted)).not.toContain('oneOf');
 expect(()=>assertStrictOutputSchema(accepted)).not.toThrow();
});
test('structured model failures outrank unrelated stderr authentication warnings and redact secrets',()=>{
 const message='Invalid schema: missing pickupChange';
 expect(workerFailure('codex',1,JSON.stringify({type:'turn.failed',error:{message:JSON.stringify({error:{message}})}}),'failed to refresh OAuth tokens for server atlassian')).toBe(`codex exited 1: ${message}`);
 expect(workerFailure('codex',1,JSON.stringify({type:'error',message:'Bearer secret-value'}),'')).not.toContain('secret-value');
});
test('real worker process surfaces its structured stdout error instead of warning-only stderr',async()=>{
 await expect(command(process.execPath,['-e',`process.stderr.write('unrelated startup warning');process.stdout.write(JSON.stringify({type:'turn.failed',error:{message:'Invalid schema: missing field'}})+'\\n');process.exit(1)`])).rejects.toThrow('Invalid schema: missing field');
});

test('output-limit recovery accepts only the completed bounded schema-valid result in this worker session',()=>{
 const root=mkdtempSync(resolve(tmpdir(),'office-output-')),other=mkdtempSync(resolve(tmpdir(),'office-output-other-')),schema=z.object({done:z.boolean()}).strict();
 try{
  expect(completedOutput(root,'max_output_tokens',schema)).toBeUndefined();writeFileSync(resolve(root,'completed-output.json'),JSON.stringify({done:true}));
  expect(completedOutput(root,'max_output_tokens',schema)).toEqual({done:true});expect(completedOutput(root,'network timeout',schema)).toBeUndefined();
  // A writable worker stopped by the total time limit after saving its checkpoint has a complete answer; a reader or stalled worker does not.
  expect(completedOutput(root,new Error('codex timed out; previous action outcome must be reconciled'),schema)).toEqual({done:true});
  expect(completedOutput(root,'codex read timed out; saved observations retained; safe to retry the read',schema)).toBeUndefined();expect(completedOutput(root,'codex stopped producing output; inspect the retained worker evidence',schema)).toBeUndefined();
  // Only the runner's own message, at the end of the error: a provider error that quotes it does not qualify.
  expect(completedOutput(root,'codex exited 1: codex timed out; previous action outcome must be reconciled (quoted by provider)',schema)).toBeUndefined();expect(completedOutput(root,'claude timed out; previous action outcome must be reconciled',schema)).toBeUndefined();
  writeFileSync(resolve(root,'completed-output.json'),'{}');expect(completedOutput(root,'max_output_tokens',schema)).toBeUndefined();
  rmSync(resolve(root,'completed-output.json'));writeFileSync(resolve(other,'result.json'),JSON.stringify({done:true}));symlinkSync(resolve(other,'result.json'),resolve(root,'completed-output.json'));expect(completedOutput(root,'max_output_tokens',schema)).toBeUndefined();
 }finally{rmSync(root,{recursive:true,force:true});rmSync(other,{recursive:true,force:true});}
});

test('Claude authentication and structured failures retain the actionable message',()=>{
 const auth={type:'assistant',isApiErrorMessage:true,error:'authentication_failed',message:{content:[{type:'text',text:'Not logged in · Please run /login'}]}};
 expect(workerFailure('claude',1,JSON.stringify(auth),'')).toContain('Not logged in · Please run /login');
 expect(workerFailure('claude',1,JSON.stringify({type:'result',subtype:'error_during_execution',is_error:true,errors:['Usage limit reached']}),'')).toContain('Usage limit reached');
 expect(workerFailure('claude',1,'','')).toContain('No provider diagnostic was returned');
});


test('validate the actual schema produced for each adapter and preserve strict Codex checks on rollback', () => {
    const emitted = (schema: z.ZodType) => z.toJSONSchema(schema, { target: 'draft-7' });
    for (const provider of ['claude', 'codex'] as const) {
        expect(() => assertWorkerSchema(provider, emitted(ReplySchema))).not.toThrow();
        expect(() => assertWorkerSchema(provider, emitted(z.array(z.string())))).toThrow('root object');
    }
    const url = emitted(z.strictObject({ nested: z.array(z.strictObject({ link: z.url() })) }));
    expect(() => assertWorkerSchema('codex', url)).toThrow('URI format');
    expect(() => assertWorkerSchema('claude', url)).not.toThrow();
    const optional = emitted(z.strictObject({ key: z.string().optional() }));
    expect(() => assertWorkerSchema('claude', optional)).not.toThrow();
    expect(() => assertWorkerSchema('codex', optional, false)).toThrow('required must include key');
});
