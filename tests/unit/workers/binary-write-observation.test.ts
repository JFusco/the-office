import { closeSync, mkdtempSync, openSync, renameSync, rmSync, writeFileSync, writeSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect,test } from 'vitest';
import { observeBinaryWrite, type WriteObservation } from '../../../server/workers/binary-write-observation';

test.each(['same bytes','same inode changed','replacement'])('descriptor accounting with %s binds only what this writer actually observed',scenario => {
    const root = mkdtempSync(join(tmpdir(),'office-output-proof-')), path = join(root,'archive');
    const result: WriteObservation[] = [];
    const fd = openSync(path,'wx',0o600);
    try {
        const observed = observeBinaryWrite(fd,path,1024,{invocation:crypto.randomUUID(),checkDestination() {},completed:o=>result.push(o)});
        const chunk = Buffer.from('abcd');
        for (const part of [chunk.subarray(0,2),chunk.subarray(2)]) {
            const accepted = writeSync(fd,part);
            observed.wrote(part.subarray(0,accepted));
        }
        if(scenario === 'same inode changed') {
            const other = openSync(path,'r+');
            try { writeSync(other,Buffer.from('wxyz'),0,4,0); } finally { closeSync(other); }
        }
        if(scenario === 'replacement') { renameSync(path,path+'.old'); writeFileSync(path,chunk,{mode:0o600}); }
        observed.compare(); closeSync(fd); observed.finish(42,true,true,false);
        expect(result[0]).toMatchObject({ accepted:4, officePid:process.pid, childPid:42, initial:{size:0},
            result:scenario === 'replacement' ? 'conflicting-identity' : scenario === 'same inode changed' ? 'conflicting-bytes' : 'matched' });
    } finally { rmSync(root,{recursive:true,force:true}); }
});
