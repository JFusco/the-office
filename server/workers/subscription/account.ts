import { createHash } from 'node:crypto';
import { lstatSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { codexHome } from './codex-home';
import { z } from 'zod';
import type { Context } from './request';

const organizationId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const emailAddress = z.email();
const timestamp = /^(\d{4}-\d{2}-(\d{2}))T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;

function expiration(value: unknown) {
    const match = typeof value === 'string' ? timestamp.exec(value) : null;
    // Date.parse normalizes some impossible dates. Check the local calendar date before conversion.
    if (!match || new Date(match[1] + 'T00:00:00Z').getUTCDate() !== Number(match[2])) return NaN;
    return Date.parse(match[0]);
}

// Compare metadata only. Never open or copy the CLI's credential file.
export function codexRevision(ctx: Context) {
    const directory = codexHome(ctx);
    const isolated = ctx.review?.recovery?.isolatedCodex;
    if (isolated) {
        for (const path of [dirname(directory), directory]) {
            const info = lstatSync(path);
            if (!info.isDirectory() || realpathSync(path) !== path || info.uid !== process.getuid?.() || (info.mode & 0o077))
                throw Error('Unsafe isolated Codex directory');
        }
    }
    const path = join(directory, 'auth.json');
    const s = lstatSync(path, { bigint: true });
    if (realpathSync(path) !== path || !s.isFile() || s.nlink !== 1n || s.uid !== BigInt(process.getuid!()))
        throw Error('Unbound login');
    if (isolated && (s.mode & 0o077n)) throw Error('Unsafe isolated login');
    const revision = [s.dev, s.ino, s.ctimeNs].join('/');
    return isolated ? 'isolated/' + revision : revision;
}

export function account(ctx: Context, stdout: string, stderr: string, now: number) {
    if (ctx.provider === 'codex') {
        if ((stdout + stderr).trim() !== 'Logged in using ChatGPT') throw Error('Expected ChatGPT');
        return codexRevision(ctx);
    }
    const login = JSON.parse(stdout);
    if (stderr.trim() || login.loggedIn !== true || login.authMethod !== 'claude.ai' ||
        login.apiProvider !== 'firstParty' || login.apiKeySource || login.storedClaudeAiLogin !== true ||
        login.subscriptionType !== 'max' || login.planTier !== 'max_20x' ||
        login.configDirectory !== join(ctx.home, '.claude') ||
        !emailAddress.safeParse(login.email).success ||
        typeof login.orgId !== 'string' || !organizationId.test(login.orgId) ||
        login.orgId !== login.storedLoginOrganizationUuid || !(expiration(login.loginExpiresAt) > now + 90_000))
        throw Error('Expected current personal subscription');
    return createHash('sha256').update(JSON.stringify([login.orgId, login.email])).digest('hex');
}
