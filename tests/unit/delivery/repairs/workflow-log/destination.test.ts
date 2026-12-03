import { chmodSync, symlinkSync, renameSync } from 'node:fs';
import { dirname } from 'node:path';
import { expect,test } from 'vitest';
import { logDestination } from '../../../../../server/delivery/repairs/workflow-log/destination';
import { logFixture } from './fixture';
test('private invocation paths refuse escapes, replacement and public directories', () => {
    const f = logFixture(), p = logDestination(f.root,f.owner,true), dir = dirname(p.archive);
    expect(() => logDestination(f.root,{...f.owner,job:'..'},true)).toThrow();
    chmodSync(dir,0o755); expect(p.check).toThrow(); chmodSync(dir,0o700);
    renameSync(dir,dir+'.old'); symlinkSync(dir+'.old',dir); expect(p.check).toThrow();
});
