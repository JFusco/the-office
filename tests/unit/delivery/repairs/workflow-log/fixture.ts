import { closeSync, lstatSync, mkdirSync, openSync, readFileSync, realpathSync, writeFileSync, writeSync } from 'node:fs';
import { join } from 'node:path';
import { vi } from 'vitest';
import type { WorkflowLogOwner } from '../../../../../src/contracts/workflow-log-input';
import { ciFixture, instructionRead, newHead } from '../../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { logDestination } from '../../../../../server/delivery/repairs/workflow-log/destination';
import * as profiles from '../../../../../server/delivery/repairs/workflow-log/launch-profile';
import { observeBinaryWrite } from '../../../../../server/workers/binary-write-observation';
import { zipWithName } from '../../recovery/workflow-audit/fixture';

export function logFixture() {
    const f = ciFixture(), root = realpathSync(f.root);
    const service = { PATH: join(root,'tools'), GH_CONFIG_DIR: join(root,'config') };
    mkdirSync(service.PATH, { mode: 0o700 }); mkdirSync(service.GH_CONFIG_DIR, { mode: 0o700 });
    const binary = join(service.PATH, 'gh'), config = join(service.GH_CONFIG_DIR, 'config.yml');
    writeFileSync(binary, 'synthetic service image', { mode: 0o500 });
    writeFileSync(config, 'version: 1\nsecret_fixture: PRIVATE_FIXTURE\n');
    Object.assign(f.pr, { merged_at: '2026-11-09T01:00:00Z', merge_commit_sha: newHead });
    Object.assign(f.job, { stage: 'ci-recovery', status: 'working', mergeCommit: newHead });
    const run = { ...f.run, head_sha: newHead, head_branch: 'main', event: 'push' }, runs = [run];
    const prompts: string[] = [], gets: string[] = [];
    const readOnly: (boolean | undefined)[] = [];
    const events = {
        beforeLaunch: (_cmd: string, _env: NodeJS.ProcessEnv) => {},
        beforeCompare: (_path: string, _fd: number) => {},
        afterGet: (): void | Promise<void> => {},
        afterVersion: () => {},
        inventory: (_n: number) => {},
        getFailed: false,
        writableAncestor: false,
        verifiedAcls: (_paths: string[]) => true,
    };
    const realProfile = profiles.ghLaunchProfile;
    vi.spyOn(profiles, 'ghLaunchProfile').mockImplementation((cwd, candidate) => realProfile(cwd, candidate, service, path => {
        const stat = lstatSync(path);
        // Synthetic ownership and permissions apply only to the executable trust check.
        const writable = events.writableAncestor && path === root;
        return { ...stat, uid: writable ? 501 : 0, mode: stat.mode & ~0o022,
            directory: stat.isDirectory(), file: stat.isFile(), writable };
    }, nodes => events.verifiedAcls(nodes.map(n => n.path))));
    let inventories = 0;
    f.delivery.api = async p => {
        if (!p.startsWith('actions/runs?head_sha=')) throw new Error('Unexpected fixture read '+p);
        events.inventory(++inventories);
        return { total_count: runs.length, workflow_runs: structuredClone(runs) };
    };
    f.delivery.verifyPR = async () => f.pr;
    const archive = zipWithName('verify/3_Unit tests.txt', Buffer.from('begin\n##[error]Unique failed-step line from ZIP\nend'));
    const ciExecute = f.delivery.execute;
    f.delivery.execute = async (program, args, opts = {}) => {
        // The PM starts in the primary checkout, so the Office first reads AGENTS.md at the fetched target.
        if (program === 'git' && instructionRead({ bin: program, args })) return ciExecute(program, args, opts);
        if (program !== binary || !opts.readOnly || opts.probeGitHubQuota !== false) throw Error('Unexpected fixture command');
        const env = { ...service, ...opts.env };
        events.beforeLaunch(args[0],env);
        opts.checkLaunch?.(program, args, opts.cwd, env, opts.stdoutPath, opts.stdoutLimit);
        if (args[0] === '--version') { events.afterVersion(); return 'gh version 2.100.0 (synthetic)'; }
        if (!opts.stdoutPath || !opts.stdoutLimit || !opts.observeBinaryWrite || args.slice(0,5).join(' ') !== 'api --hostname github.com --method GET')
            throw new Error('Missing exact binary read profile');
        opts.observeBinaryWrite.checkDestination();
        const fd = openSync(opts.stdoutPath,'wx',0o600);
        let observer: ReturnType<typeof observeBinaryWrite>;
        try {
            observer = observeBinaryWrite(fd,opts.stdoutPath,opts.stdoutLimit,opts.observeBinaryWrite);
            gets.push(args[5]);
            writeSync(fd,archive); observer.wrote(archive); events.beforeCompare(opts.stdoutPath,fd); observer.compare();
        }
        finally { closeSync(fd); }
        observer.finish(1234,true,!events.getFailed,false);
        await events.afterGet();
        if (events.getFailed) throw new Error('synthetic nonzero exit');
        return '';
    };
    f.engine.agents.run = async (_role, task, _schema, options) => {
        prompts.push(task);
        readOnly.push(options?.readOnly);
        return { outcome:'needs-human', issue:0, summary:'fixture diagnosis', receipts:[] } as any;
    };
    const recover = () => claimedDelivery(f.store,f.job,() => f.delivery.recoverMergeCI(f.job));
    const owner: WorkflowLogOwner = { project:f.store.project.id, repository:f.store.project.repository, job:f.job.id,
        merge:newHead, run:run.id, attempt:1, invocation:crypto.randomUUID() };
    const receipt = (o: WorkflowLogOwner) => JSON.parse(readFileSync(logDestination(root,o).receipt,'utf8'));
    return { ...f, root, service, binary, config, run, runs, prompts, readOnly, gets, events, archive, recover, owner, receipt };
}
