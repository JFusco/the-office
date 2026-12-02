import { constants, accessSync, lstatSync, realpathSync } from 'node:fs';
import { basename, dirname, delimiter, isAbsolute, join, sep } from 'node:path';
import { homedir } from 'node:os';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'yaml';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { auditGhOptions } from '../../recovery/workflow-audit/transport';
import type { ReceiptReason } from './receipt';
import { executableAclsExcludeGrants } from './executable-acl';
export class ProfileGap extends Error { constructor(public readonly reason: ReceiptReason) { super(reason); } }

function executablePathFacts(path: string) {
    const stat = lstatSync(path);
    let writable = true;
    try { accessSync(path, constants.W_OK); }
    catch (error) {
        if (!['EACCES', 'EPERM', 'EROFS'].includes((error as NodeJS.ErrnoException).code ?? '')) throw error;
        writable = false;
    }
    return { ...stat, directory: stat.isDirectory(), file: stat.isFile(), writable };
}

function image(path: string, facts: typeof executablePathFacts, acls: typeof executableAclsExcludeGrants, candidate?: string) {
    const actual = realpathSync(path);
    if (basename(actual) !== 'gh' || candidate && (actual === candidate || actual.startsWith(candidate + sep))) throw new ProfileGap('executable-uncertain');
    // Spawn resolves a pathname. Every canonical ancestor must be controlled by the system
    // administrator and inaccessible for writing by the service account.
    const parents: string[] = [];
    const aclNodes: { path: string; dev: number; ino: number }[] = [];
    for (let dir = dirname(actual); ; dir = dirname(dir)) {
        const stat = facts(dir);
        if (!stat.directory || stat.uid !== 0 || stat.mode & 0o022 || stat.writable) throw new ProfileGap('executable-uncertain');
        aclNodes.push({path:dir, dev:stat.dev, ino:stat.ino});
        parents.push([stat.dev, stat.ino, ...(dir === dirname(actual) ? [stat.ctimeMs] : [])].join('/'));
        if (dir === dirname(dir)) break;
    }
    const stat = facts(actual);
    if (!stat.file || stat.uid !== 0 || stat.mode & 0o022 || stat.writable) throw new ProfileGap('executable-uncertain');
    aclNodes.push({path:actual, dev:stat.dev, ino:stat.ino});
    if (!acls(aclNodes)) throw new ProfileGap('executable-uncertain');
    accessSync(actual, constants.X_OK);
    const read = readBoundedBytesNoFollowSync(actual, 128 * 1024 * 1024);
    if (!('bytes' in read) || read.identity.dev !== stat.dev || read.identity.ino !== stat.ino)
        throw new ProfileGap('executable-uncertain');
    return { actual, parents, identity: read.identity, sha256: read.sha256 };
}
function config(env: NodeJS.ProcessEnv) {
    const root = env.GH_CONFIG_DIR || join(env.XDG_CONFIG_HOME || join(env.HOME || homedir(), '.config'), 'gh');
    try {
        if (!isAbsolute(root) || realpathSync(root) !== root) throw new Error();
        const c = readBoundedBytesNoFollowSync(join(root, 'config.yml'), 128 * 1024);
        if (!('bytes' in c) || String(parse(c.bytes.toString(), { maxAliasCount: 0 })?.version) !== '1') throw new Error();
        return { root, sha256: c.sha256, identity: c.identity };
    } catch { throw new ProfileGap('configuration-unavailable'); }
}

/** Service PATH is resolved once, outside the candidate. Only the digest and supported version leave this scope. */
export function ghLaunchProfile(cwd: string, candidate?: string, service = process.env, facts = executablePathFacts, acls = executableAclsExcludeGrants) {
    // Unit callers must choose a synthetic service profile explicitly.
    if (process.env.VITEST && service === process.env) throw new ProfileGap('executable-uncertain');
    let initial: ReturnType<typeof image> | undefined;
    for (const dir of (service.PATH || '').split(delimiter)) {
        if (!isAbsolute(dir)) continue;
        const path = join(dir, 'gh');
        try { accessSync(path, constants.X_OK); } catch { continue; }
        try { initial = image(path, facts, acls, candidate); } catch { throw new ProfileGap('executable-uncertain'); }
        break;
    }
    if (!initial) throw new ProfileGap('executable-uncertain');
    const binary = initial, expected = config(service);
    function verify(env: NodeJS.ProcessEnv) {
        try { if (!isDeepStrictEqual(image(binary.actual, facts, acls, candidate), binary)) throw new Error(); }
        catch { throw new ProfileGap('executable-uncertain'); }
        if (!isDeepStrictEqual(config(env), expected)) throw new ProfileGap('profile-changed');
    }
    return { binary: binary.actual, sha256: binary.sha256, verify,
        launch(args: string[], output?: string, limit?: number) {
            let observed: NodeJS.ProcessEnv | undefined;
            return { check(program: string, argv: string[], dir: string | undefined, env: NodeJS.ProcessEnv, destination: string | undefined, maximum: number | undefined) {
                if (program !== binary.actual || dir !== cwd || !isDeepStrictEqual(args, argv) || output !== destination || limit !== maximum ||
                    env.GH_HOST !== 'github.com' || env.GH_FORCE_TTY !== undefined ||
                    Object.entries(auditGhOptions.env).some(([key,value]) => env[key] !== value) ||
                    Object.keys(env).some(key => env[key] && /^(DYLD_|LD_PRELOAD$|LD_LIBRARY_PATH$|GH_DEBUG$)/.test(key))) throw new ProfileGap('profile-changed');
                verify(env); observed = { ...env };
            }, finish() { if (!observed) throw new ProfileGap('observation-incomplete'); verify(observed); verify(service); } };
        } };
}
