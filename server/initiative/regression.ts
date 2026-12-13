import { realpathSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { CommandFailure, type command } from '../workers/process';
import type { Suggestion } from '../../src/contracts/initiative';
import { narrowScope } from './paths';

/** Only a self-contained regression using the repository's Node test format is eligible.
 * Re-run exactly the candidate tests with only the affected module changed. */
export async function proveRegression(p: Suggestion, base: string, head: string, cwd: string, execute: typeof command) {
    if (p.category !== 'bug') return;
    if (!narrowScope(p) || ![base,head].every(x => /^[a-f0-9]{40}$/.test(x))) throw Error('Unbounded regression');
    const dir = realpathSync(mkdtempSync(join(tmpdir(),'employee-check-')));
    const source = p.paths.find(path=>/^(lib|src)\//.test(path))!;
    const tests = p.paths.filter(path=>path!==source);
    const copy = async (revision:string,path:string) => {
        mkdirSync(dirname(join(dir,path)),{recursive:true});
        const bytes = await execute('git',['show',revision+':'+path],{cwd,timeout:5000,readOnly:true,stdoutLimit:256*1024});
        writeFileSync(join(dir,path),bytes,{mode:0o600});
    };
    try {
        for (const path of tests) await copy(head,path);
        let failed = '';
        for (const revision of [base,head]) {
            await copy(revision,source);
            let log = '';
            try {
                await execute(process.execPath,['--permission','--allow-fs-read='+dir,'--test','--test-isolation=none','--test-reporter=tap',...tests],
                    {cwd:dir,replaceEnv:{HOME:dir},timeout:30000,stdoutLimit:128*1024,
                        onOutput:(stream,s)=>{if (stream==='stdout') log+=s;}});
            } catch (e) {
                if (revision !== base || !(e instanceof CommandFailure) || e.interrupted || e.nativeExitCode !== 1) throw e;
                const failures = [...log.matchAll(/^not ok \d+ - (.+)$/gm)];
                const diagnostic = log.slice((failures[0]?.index ?? 0) + (failures[0]?.[0].length ?? 0)).split(/^  \.\.\.$/m)[0];
                if (failures.length !== 1 || !/^  code: ['"]ERR_ASSERTION['"]$/m.test(diagnostic) ||
                    !/^# fail 1$/m.test(log)) throw Error('Expected one identified assertion failure');
                failed = failures[0][1];
            }
            const passes = log.split('\n').filter(line=>/^ok \d+ - /.test(line) && line.replace(/^ok \d+ - /,'')===failed);
            if (!failed || /#\s*(?:skip|todo)\b/i.test(failed) || revision === head &&
                (passes.length !== 1 || !/^# fail 0$/m.test(log) || /^not ok /m.test(log)))
                throw Error('The same assertion must fail on the original module and pass on this candidate');
        }
    } finally { rmSync(dir,{recursive:true,force:true}); }
}
