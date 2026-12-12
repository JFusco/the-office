import { realpathSync } from 'node:fs';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { resolve,sep } from 'node:path';
import type { z } from 'zod';
// Codex strict output schemas require every object property to be required.
// Optional values must use null so model requests fail locally, before startup.
// They also refuse `oneOf`, which a discriminated union of objects becomes.
export function assertStrictOutputSchema(schema:unknown,path='schema'):void{
 if(!schema||typeof schema!=='object')return;
 const node=schema as Record<string,any>;
 if(Array.isArray(node.oneOf))throw new Error(`Invalid Office response schema at ${path}: oneOf is not permitted. Use one object with nullable fields instead of a union of objects.`);
 if(node.type==='object'||node.properties){
  const missing=Object.keys(node.properties||{}).filter(k=>!node.required?.includes(k));
  if(missing.length)throw new Error(`Invalid Office response schema at ${path}: required must include ${missing.join(', ')}. Use nullable fields instead of optional fields.`);
 }
 for(const [key,value] of Object.entries(node)){
  if(Array.isArray(value))value.forEach((child,index)=>assertStrictOutputSchema(child,`${path}.${key}[${index}]`));
  else if(value&&typeof value==='object')assertStrictOutputSchema(value,`${path}.${key}`);
 }
}

// Check the adapter's actual draft-7 output, after conversion. Both Office result readers
// consume objects. Only Codex requires all fields and rejects strict oneOf and URI formats.
export function assertWorkerSchema(provider: 'codex' | 'claude', schema: unknown, enabled = true): void {
    if (provider === 'codex') assertStrictOutputSchema(schema);
    if (!enabled) return;
    if (!schema || typeof schema !== 'object' || !('type' in schema) || schema.type !== 'object')
        throw new Error('Invalid Office response schema: expected a root object for ' + provider);
    if (provider === 'codex') assertCodexFormats(schema);
}

function assertCodexFormats(node: unknown): void {
    if (!node || typeof node !== 'object') return;
    if ('format' in node && node.format === 'uri') throw new Error('Invalid Office response schema: Codex strict output cannot use URI format');
    for (const value of Object.values(node)) assertCodexFormats(value);
}

/** The runner's own message when a writable worker reaches its total time limit. */
export const TIMED_OUT_WRITER=/\bcodex timed out; previous action outcome must be reconciled$/;

// Recover a completed writable worker's own result, never repeat its actions. The worker saves the
// checkpoint only after all its work is finished, so a response cut off by the output limit, or a
// process stopped by the time limit after that save, still has a complete answer.
export function completedOutputWithProof<T>(root:string,error:unknown,schema:z.ZodType<T>):{result:T;checkpointSha256:string}|undefined {
    if (!/max_output_tokens/.test(String(error)) && !TIMED_OUT_WRITER.test(String(error))) return;
    try {
        const path = realpathSync(resolve(root, 'completed-output.json'));
        if (!path.startsWith(realpathSync(root) + sep)) return;
        const checkpoint = readBoundedNoFollowSync(path, 256000);
        if ('text' in checkpoint) return { result: schema.parse(JSON.parse(checkpoint.text)), checkpointSha256: checkpoint.sha256 };
    } catch { return; }
}

export function completedOutput<T>(root:string,error:unknown,schema:z.ZodType<T>):T|undefined {
    return completedOutputWithProof(root, error, schema)?.result;
}
