import {it,expect} from 'vitest';
import {existsSync} from 'node:fs';
import {answer,base} from './fixture';
import {proveRegression} from '../../../server/initiative/regression';
import {CommandFailure, type command} from '../../../server/workers/process';

it('requires an assertion failure and the very same passing check after swapping only the module',async()=>{
    const p={...answer().proposal!,category:'bug' as const,paths:['src/unit.js','tests/unit.test.js']};
    let directory='',calls=0,name='sample';
    const execute: typeof command=async (program,args,opts)=>{
        if(program==='git')return args[1];
        expect(args).toContain('--permission');
        directory=opts!.cwd!;
        if(++calls%2) {
            opts!.onOutput?.('stdout',"not ok 1 - sample\n  ---\n  code: 'ERR_ASSERTION'\n  ...\n# fail 1\n");
            throw Object.assign(new CommandFailure('Assertion','other',true),{nativeExitCode:1});
        }
        opts!.onOutput?.('stdout','ok 1 - '+name+'\n# fail 0\n');
        return '';
    };
    await proveRegression(p,base,'b'.repeat(40),'isolated',execute);
    expect(existsSync(directory)).toBe(false);
    name='different';
    await expect(proveRegression(p,base,'b'.repeat(40),'isolated',execute)).rejects.toThrow(/same assertion/);
    await expect(proveRegression(p,base,'b'.repeat(40),'isolated',async()=>'' )).rejects.toThrow(/same assertion/);
});

import {command as executeLocal} from '../../../server/workers/process';
it('executes the isolated test with the production Node runner and the two source revisions',async()=>{
    const p={...answer().proposal!,category:'bug' as const,paths:['src/unit.cjs','tests/unit.test.cjs']};
    const execute:typeof command=async(program,args,opts)=>{
        if(program==='git')return args[1].endsWith('.test.cjs')?
            "const test=require('node:test');const assert=require('node:assert/strict');test('addition',()=>assert.equal(require('../src/unit.cjs')(3,1),4));":
            args[1].startsWith(base)?'module.exports=(a,b)=>a-b;':'module.exports=(a,b)=>a+b;';
        if(program!==process.execPath)throw Error('Unexpected command');
        return executeLocal(program,args,opts);
    };
    const head='b'.repeat(40);
    await proveRegression(p,base,head,'isolated',execute);
    await expect(proveRegression(p,head,head,'isolated',execute)).rejects.toThrow(/same assertion/);
});
it('refuses an unrelated assertion or error code mentioned in a test title',async()=>{
    const p={...answer().proposal!,category:'bug' as const,paths:['src/unit.js','tests/new.test.js']};
    const execute:typeof command=async(program,args,opts)=>{
        if(program==='git')return args[1];
        opts!.onOutput?.('stdout',"not ok 1 - ERR_ASSERTION\n  code: 'ERR_OTHER'\n  ...\nnot ok 2 - unrelated\n  code: 'ERR_ASSERTION'\n  ...\n# fail 2\n");
        throw Object.assign(new CommandFailure('Test','other',true),{nativeExitCode:1});
    };
    await expect(proveRegression(p,base,'b'.repeat(40),'isolated',execute)).rejects.toThrow(/identified assertion/);
});
