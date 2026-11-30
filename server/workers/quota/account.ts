import { createHash } from 'node:crypto';
import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, resolve } from 'node:path';
import { readBoundedNoFollowSync } from '../../store/owned-artifact';
import type { command } from '../process';

const UUID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
export function accountKey(member: unknown, organization: unknown): string | undefined {
    if (typeof member !== 'string' || !UUID.test(member) || typeof organization !== 'string' || !UUID.test(organization)) return;
    return createHash('sha256').update('claude.ai/' + organization.toLowerCase() + '/' + member.toLowerCase()).digest('hex');
}

export interface Subscription { key: string; projects: string; current?: () => boolean }

/** The CLI reports the active login. Its nonsecret account metadata supplies the member UUID. */
export async function currentSubscription(execute: typeof command, cwd: string): Promise<Subscription | undefined> {
    try {
        const login = JSON.parse(await execute('claude', ['auth','status','--json'], {cwd,readOnly:true,timeout:10000}));
        if (login.loggedIn !== true || login.authMethod !== 'claude.ai' || login.apiProvider !== 'firstParty' ||
            typeof login.subscriptionType !== 'string' || !login.subscriptionType || typeof login.email !== 'string' ||
            !login.email || typeof login.projectsDirectory !== 'string' || !isAbsolute(login.projectsDirectory) ||
            typeof login.configDirectory !== 'string' || !isAbsolute(login.configDirectory)) return;
        const config = login.configDirectory === resolve(homedir(),'.claude') ? resolve(homedir(),'.claude.json') : resolve(login.configDirectory,'.claude.json');
        const original = lstatSync(config);
        if (realpathSync(config) !== config || original.uid !== process.getuid?.()) return;
        const current = () => {
            try { const st = lstatSync(config); return st.ino === original.ino && st.dev === original.dev && st.ctimeMs === original.ctimeMs; }
            catch { return false; }
        };
        const metadata = readBoundedNoFollowSync(config, 4 * 1024 * 1024, {singleLink:true});
        if ('reason' in metadata) return;
        const account = JSON.parse(metadata.text).oauthAccount;
        if (account?.emailAddress !== login.email || account.organizationUuid !== login.orgId) return;
        const key = accountKey(account.accountUuid,account.organizationUuid);
        if (key && current() && realpathSync(login.projectsDirectory) === login.projectsDirectory) return {key,projects:login.projectsDirectory,current};
    } catch { /* A login that cannot be identified supplies no cross-job quota authority. */ }
}
