import { expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { fixture } from './fixture';

it('serializes both clients and refuses an expired or already consumed claim', () => {
    const {claim, state} = fixture('codex');
    const first = claim();
    try {
        expect(claim).toThrow();
        state.now+=120000;
        expect(() => first.dispatch()).toThrow('Claim lost');
    } finally { first.close(); }
    const second = claim();
    try {
        second.dispatch();
        expect(claim).toThrow('Outstanding launch');
        expect(() => second.dispatch()).toThrow('Claim lost');
        second.release();
        expect(() => second.dispatch()).toThrow('Claim lost');
    } finally { second.close(); }
});

it.each([false,true])('survives owner death with dispatch=%s', dispatched => {
    const {state,claim}=fixture('claude');
    const source=pathToFileURL(join(process.cwd(),'server/workers/subscription/slot.ts')).href;
    const program=[
        'import { reserve } from '+JSON.stringify(source),
        'const slot = reserve('+JSON.stringify(join(state.dir,'slot'))+', Date.now)',
        dispatched?'slot.dispatch()':'slot.assertCurrent()',
        "process.kill(process.pid,'SIGKILL')",
    ].join(';');
    const child=spawnSync(process.execPath,['--import','tsx','--input-type=module','-e',program],{timeout:10000});
    expect(child.error).toBeUndefined();
    expect(child.signal,child.stderr?.toString()).toBe('SIGKILL');
    if(dispatched) expect(claim).toThrow('Outstanding launch');
    else claim().close();
});
