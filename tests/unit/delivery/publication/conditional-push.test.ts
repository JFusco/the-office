import { expect,test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync,rmSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pushArguments,forwardUpdate } from '../../../../server/delivery/publication/conditional-push';

test('the native compare-and-swap updates one forward branch and recognizes an already published head as a no-op',()=>{
    const root=mkdtempSync(resolve(tmpdir(),'office-conditional-ref-')), remote=resolve(root,'remote.git');
    const git=(args:string[],cwd=root)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']});
    try {
        git(['init','-q','--bare',remote]);git(['init','-q','-b','candidate']);git(['config','user.name','Fixture']);
        git(['config','user.email','fixture@example.test']);git(['remote','add','origin',remote]);
        const commit=(v:string)=>{writeFileSync(resolve(root,'file'),v);git(['add','file']);git(['commit','-qm',v]);return git(['rev-parse','HEAD']).trim();};
        const older=commit('older'),old=commit('old'),head=commit('new');
        git(['push','origin',old+':refs/heads/candidate']);
        const args=pushArguments(head,'candidate',old);
        expect(forwardUpdate(git(args),head,'candidate',old)).toBe(true);
        expect(forwardUpdate(git(args),head,'candidate',old)).toBe(false);
        git(['update-ref','refs/heads/candidate',older,head],remote);
        expect(()=>git(args)).toThrow(); expect(git(['rev-parse','refs/heads/candidate'],remote).trim()).toBe(older);
        git(['update-ref','-d','refs/heads/candidate',older],remote);
        expect(()=>git(args)).toThrow();
        expect(pushArguments(head,'candidate')).toEqual(['push','origin',head+':refs/heads/candidate']);
    } finally {rmSync(root,{recursive:true,force:true});}
});
