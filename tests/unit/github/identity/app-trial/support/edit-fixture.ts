import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../../../../../../server/store/store';
import { bindGitHubIdentity } from '../../../../../../server/github/identity/identity-runtime';
import type { QualifyEntry } from '../../../../../../server/github/identity/app-config';
import type { InstallationTokens } from '../../../../../../server/github/identity/installation-token';
import { currentPrincipal } from '../../../../../../server/github/identity/write-credential-scope';
import { changeDigest } from '../../../../../../server/github/identity/write-boundary';
import { canonicalDigest } from '../../../../../../server/github/identity/route-entry';
import { PR_EDIT_TRIAL_OPERATION } from '../../../../../../server/github/identity/trial-grant';
import { editPreState } from '../../../../../../server/github/identity/app-trial/edit-packet';
import { runAppTrial } from '../../../../../../server/github/identity/app-trial/trial-route';
import { descriptionRevision } from '../../../../../../server/delivery/publication/description-history';
import { CLOSING_LINK_QUERY } from '../../../../../../server/delivery/publication/closing-link-query';
import { PIN_COURIER_PR_QUERY } from '../../../../../../server/delivery/intake/dependency-bots/pin-courier-read';
import { appBlock, BOT as REST_BOT, OPERATOR as REST_OPERATOR, PACKET, PROJECT } from './trial-fixture';

/** A made-up scratch pull request and the issue it closes: never a live target. */
export const EDIT_ID = 'office-app-trial:the-office:pr-edit:9002:fixture';
export const NUMBER = 9002, ISSUE = 9003, REPO = 'JFusco/the-office';
export const TARGET = `https://github.com/${REPO}/pull/${NUMBER}`, ISSUE_URL = `https://github.com/${REPO}/issues/${ISSUE}`;
export const PULL = { number: NUMBER, id: 3000000002, nodeId: 'PR_fixture9002', head: { sha: 'c'.repeat(40), ref: 'office-app-trial-scratch' }, base: { ref: 'main' } };
export const TITLE = 'Scratch pull request for the description trial';
export const BEFORE = `Closes #${ISSUE}\n\nScratch description.`, AFTER = `Closes #${ISSUE}\n\nScratch description, edited once by the Office App trial.`;
export const CREATED = '2026-11-27T00:00:00Z';
export const APP_PRINCIPAL = `app:${PACKET.installationId}`;
const NOW = Date.parse('2026-11-28T06:00:00.000Z');
const OPERATOR = { login: 'JFusco', id: 'U_operator', __typename: 'User' };
const BOT = { login: PACKET.botLogin.replace('[bot]', ''), id: 'BOT_office', __typename: 'Bot', databaseId: PACKET.botId };

export type Edit = { id: string; createdAt: string; editedAt: string; deletedAt: null; editor: Record<string, unknown> | null };
/** The pull request's description as GitHub records it: the first edit also lists the original text, dated at creation. */
export interface Description { title: string; body: string; includesCreatedEdit: boolean; lastEditedAt: string | null; edits: Edit[]; openedByApp?: boolean }
const unedited = (): Description => ({ title: TITLE, body: BEFORE, includesCreatedEdit: false, lastEditedAt: null, edits: [] });
let editSeconds = 0;
export function editDescription(pr: Description, body: string, editor: Record<string, unknown>) {
    const at = new Date(NOW + 1000 * ++editSeconds).toISOString().replace('.000Z', 'Z');
    if (!pr.includesCreatedEdit) {
        pr.edits.push({ id: 'UCE_original', createdAt: at, editedAt: CREATED, deletedAt: null, editor: { ...(pr.openedByApp ? BOT : OPERATOR) } });
        pr.includesCreatedEdit = true;
    }
    pr.edits.unshift({ id: `UCE_${editSeconds}`, createdAt: at, editedAt: at, deletedAt: null, editor: { ...editor } });
    pr.lastEditedAt = at; pr.body = body;
}
export const operatorEdit = (pr: Description, body: string) => editDescription(pr, body, OPERATOR);

/** The packet for `before`, with its own correctly computed digests. */
export function editPacket(before: Description = unedited(), body = AFTER, pull = PULL) {
    // The fixture keeps GitHub's raw editor shape; the revision fingerprints only what both shapes share.
    const revision = descriptionRevision(before as unknown as Parameters<typeof descriptionRevision>[0]);
    const payload = { number: pull.number, issue: ISSUE, body, pull: { id: pull.id, nodeId: pull.nodeId, head: { ...pull.head }, base: { ...pull.base } } };
    return {
        projectId: 'the-office', repository: REPO, repositoryId: PACKET.repositoryId, appId: PACKET.appId, installationId: PACKET.installationId,
        botLogin: PACKET.botLogin, botId: PACKET.botId, effectId: EDIT_ID,
        beforeDigest: canonicalDigest(editPreState({ title: before.title, body: before.body, revision })),
        expectedDigest: changeDigest({ id: EDIT_ID, operation: PR_EDIT_TRIAL_OPERATION, target: `https://github.com/${REPO}/pull/${pull.number}`, payload }),
        edit: { pull: structuredClone(pull), issue: ISSUE, before: { title: before.title, body: before.body, revision }, body },
    };
}
export const entryFor = (packet: ReturnType<typeof editPacket>): QualifyEntry => ({ mode: 'qualify', effectId: packet.effectId, installationId: packet.installationId,
    repositoryId: packet.repositoryId, adapter: PR_EDIT_TRIAL_OPERATION, target: TARGET, beforeDigest: packet.beforeDigest, expectedDigest: packet.expectedDigest });

export type ReadKind = 'repository' | 'pull' | 'closing-references' | 'closing-issue-pages' | 'closing-link' | 'edit-history' | 'linked-issue' | 'dependency-bot-body';
export interface EditHooks {
    /** Runs before each read of this kind, with the principal it runs under; a throw answers the read with that error. */
    read?: (kind: ReadKind, principal: string) => void;
    /** The PATCH lands and its response is lost. */
    lose?: boolean;
    /** Runs as GitHub receives the PATCH, before it applies. */
    beforePatch?: () => void;
    /** Changes one edit-history answer before it is returned, as a GitHub that moved would answer. */
    history?: (answer: Record<string, unknown>, principal: string) => void;
    /** Runs as the App token is issued. */
    atToken?: () => void;
    /** The issue's closing links GitHub reports; the bound issue by default. */
    links?: () => number[];
}

/**
 * An isolated `the-office` store bound to an injected identity runtime and a counted GitHub for one scratch pull
 * request: every call records its argv and principal, a PATCH applies as the bot under the App token, and nothing
 * reaches a live provider.
 */
export function editOffice(before: Description = unedited()) {
    const folder = realpathSync(mkdtempSync(join(tmpdir(), 'edit-trial-'))), path = join(folder, 'office.sqlite');
    const packet = editPacket(structuredClone(before));
    let config = appBlock({ 'pr-edit': entryFor(packet) });
    const pr = structuredClone(before), hooks: EditHooks = {};
    const counts = { tokens: 0, permissions: [] as unknown[], issued: [] as unknown[], patches: [] as { principal: string; input: unknown }[], calls: [] as { args: string[]; input?: string; principal: string }[] };
    const tokens = { token: async (request: { installationId: number; repositoryId: number; permissions?: unknown }) => {
        counts.tokens++; counts.issued.push({ installationId: request.installationId, repositoryId: request.repositoryId }); counts.permissions.push(request.permissions); hooks.atToken?.();
        return { token: 'synthetic', expiresAt: NOW + 3_600_000, permissions: {}, ...request };
    } } as unknown as InstallationTokens;
    const open = () => {
        const store = new Store(path, { ...PROJECT, repo: folder }, folder, { now: () => new Date(NOW), monotonic: () => NOW });
        bindGitHubIdentity(store, { config: () => config, tokens: () => tokens, operatorLogin: async () => 'JFusco' });
        return store;
    };
    let store = open();
    const read = (kind: ReadKind) => hooks.read?.(kind, currentPrincipal());
    const links = () => (hooks.links?.() ?? [ISSUE]).map(number => ({ number, url: `https://github.com/${REPO}/issues/${number}` }));
    const rest = () => ({ number: NUMBER, id: PULL.id, node_id: PULL.nodeId, html_url: TARGET, state: 'open', merged: false, locked: false, title: pr.title, body: pr.body,
        user: pr.openedByApp ? { ...REST_BOT, type: 'Bot' } : { ...REST_OPERATOR, type: 'User' },
        head: { sha: PULL.head.sha, ref: PULL.head.ref, repo: { full_name: REPO } }, base: { ref: 'main', repo: { full_name: REPO } } });
    const description = () => ({ number: NUMBER, url: TARGET, state: 'OPEN', baseRefName: 'main', headRefName: PULL.head.ref, headRefOid: PULL.head.sha,
        title: pr.title, body: pr.body, createdAt: CREATED, lastEditedAt: pr.lastEditedAt, includesCreatedEdit: pr.includesCreatedEdit,
        userContentEdits: { totalCount: pr.edits.length, nodes: structuredClone(pr.edits), pageInfo: { hasNextPage: false } } });
    const execute = async (program: string, args: string[], options?: { input?: string }) => {
        const principal = currentPrincipal();
        counts.calls.push({ args: [program, ...args], ...(options?.input ? { input: options.input } : {}), principal });
        if (args[0] === 'pr' && args[1] === 'view') { read('closing-references'); return JSON.stringify({ closingIssuesReferences: links() }); }
        if (args.includes('PATCH')) {
            const input = JSON.parse(options!.input!);
            counts.patches.push({ principal, input });
            hooks.beforePatch?.();
            editDescription(pr, input.body, principal === 'operator' ? OPERATOR : BOT);
            if (hooks.lose) throw new Error('gh timed out; previous action outcome must be reconciled');
            return JSON.stringify(rest());
        }
        if (args[1] === 'graphql') {
            const { query } = JSON.parse(options!.input!);
            const repository = (pullRequest: unknown) => JSON.stringify({ data: { repository: { nameWithOwner: REPO, pullRequest } } });
            if (query.includes('userContentEdits')) { read('edit-history'); const answer = description(); hooks.history?.(answer, currentPrincipal()); return repository(answer); }
            if (query.includes('OfficePickupClosingIssues')) { read('closing-issue-pages'); return repository({ number: NUMBER, url: TARGET, closingIssuesReferences: { nodes: links(), pageInfo: { hasNextPage: false, endCursor: null } } }); }
            if (query === CLOSING_LINK_QUERY) { read('closing-link'); return repository({ number: NUMBER, headRefOid: PULL.head.sha, closingIssuesReferences: { nodes: links().map(({ url }) => ({ url })), pageInfo: { hasNextPage: false } } }); }
            if (query === PIN_COURIER_PR_QUERY) { read('dependency-bot-body'); return repository({ id: PULL.nodeId, url: TARGET, state: 'OPEN', headRefOid: PULL.head.sha, body: pr.body, lastEditedAt: pr.lastEditedAt, editor: null, closingIssuesReferences: { nodes: links(), pageInfo: { hasNextPage: false } } }); }
            throw new Error(`unexpected GraphQL query: ${query.slice(0, 60)}`);
        }
        const target = args[1];
        if (target === `repos/${REPO}`) { read('repository'); return JSON.stringify({ id: PACKET.repositoryId, full_name: REPO }); }
        if (target === `repos/${REPO}/pulls/${NUMBER}`) { read('pull'); return JSON.stringify(rest()); }
        if (target === `repos/${REPO}/issues/${ISSUE}`) { read('linked-issue'); return JSON.stringify({ number: ISSUE, html_url: ISSUE_URL, state: 'open' }); }
        throw new Error(`gh: Not Found (HTTP 404): ${args.join(' ')}`);
    };
    const fixture = {
        get store() { return store; }, packet, pr, hooks, counts, execute,
        configure(writes: unknown) { config = appBlock(writes); },
        reopen() { store.close(); store = open(); return store; },
        run: (mode: 'check' | 'run' = 'run', sent: object = packet) => runAppTrial(store, execute as never, { mode, packet: sent }),
        effects: () => (store.db.prepare('SELECT id FROM effects ORDER BY id').all() as { id: string }[]).map(row => row.id),
        cleanup() { try { store.close(); } catch { /* already closed */ } rmSync(folder, { recursive: true, force: true }); },
    };
    return fixture;
}
export type EditOffice = ReturnType<typeof editOffice>;
