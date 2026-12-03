import { writeFileSync, rmSync } from 'node:fs';
import { expect,test } from 'vitest';
import { ghLaunchProfile } from '../../../../../server/delivery/repairs/workflow-log/launch-profile';
import { logFixture } from './fixture';
import { auditGhOptions } from '../../../../../server/delivery/recovery/workflow-audit/transport';

test('the effective launch must match the pinned config, host, args, working directory and destination',() => {
    const f = logFixture(), cwd = f.store.project.repo, profile = ghLaunchProfile(cwd);
    const launch = profile.launch(['api'],'/reserved',1024), env = {...f.service,...auditGhOptions.env,GH_HOST:'github.com'};
    expect(() => launch.finish()).toThrow('observation-incomplete');
    launch.check(f.binary,['api'],cwd,env,'/reserved',1024); launch.finish();
    for(const fn of [
        () => launch.check(f.binary,['api','mutated'],cwd,env,'/reserved',1024),
        () => launch.check(f.binary,['api'],cwd,env,'/different',1024),
        () => launch.check(f.binary,['api'],cwd,{...env,GH_CONFIG_DIR:cwd},'/reserved',1024),
        () => launch.check(f.binary,['api'],'/different',env,'/reserved',1024),
    ]) expect(fn).toThrow();
    writeFileSync(f.config,'version: 1\ncolor: always\n'); expect(() => launch.finish()).toThrow('profile-changed');
    rmSync(f.config); expect(() => ghLaunchProfile(cwd)).toThrow('configuration-unavailable');
});

test('a replaceable higher executable ancestor invalidates the bound path at resolution and launch', () => {
    const f = logFixture(), cwd = f.store.project.repo;
    const profile = ghLaunchProfile(cwd);
    const env = { ...f.service, ...auditGhOptions.env, GH_HOST: 'github.com' };
    f.events.writableAncestor = true;
    expect(() => profile.launch(['--version']).check(f.binary, ['--version'], cwd, env, undefined, undefined)).toThrow('executable-uncertain');
    expect(() => ghLaunchProfile(cwd)).toThrow('executable-uncertain');
});

test('uncertain effective ACLs on the image or a higher ancestor refuse the launch despite unchanged root ownership and mode', () => {
    const f = logFixture(), cwd = f.store.project.repo;
    const profile = ghLaunchProfile(cwd);
    for (const uncertain of [f.binary, f.root, '/']) {
        f.events.verifiedAcls = paths => !paths.includes(uncertain);
        expect(() => profile.launch(['--version']).check(f.binary,['--version'],cwd,{...f.service,...auditGhOptions.env,GH_HOST:'github.com'},undefined,undefined)).toThrow('executable-uncertain');
        expect(() => ghLaunchProfile(cwd)).toThrow('executable-uncertain');
    }
});
