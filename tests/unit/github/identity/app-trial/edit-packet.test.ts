import { expect, test } from 'vitest';
import { bindEditPacket, EditTrialPacket, editPatchTarget } from '../../../../../server/github/identity/app-trial/edit-packet';
import { AppTrialPacket } from '../../../../../server/github/identity/app-trial/trial-packet';
import { parseGitHubApp } from '../../../../../server/github/identity/app-config';
import { digest } from '../../../../../server/store/readback-evidence';
import { PACKET, PROJECT } from './support/trial-fixture';
import { AFTER, BEFORE, editPacket, entryFor, ISSUE, NUMBER, PULL, TARGET, TITLE } from './support/edit-fixture';

const packet = () => EditTrialPacket.parse(editPacket());

test('the description packet binds its pull request, issue, exact body-only payload and the trial adapter, with no provider read', () => {
    const trial = bindEditPacket(PROJECT, packet());
    expect(trial).toMatchObject({ route: 'pr-edit', kind: 'pr', number: NUMBER, operation: 'github-pr-edit-trial', target: TARGET, entry: entryFor(editPacket()) });
    expect(Object.keys(trial.payload)).toEqual(['number', 'issue', 'body', 'pull']);
    expect(trial.payload).toEqual({ number: NUMBER, issue: ISSUE, body: AFTER, pull: { id: PULL.id, nodeId: PULL.nodeId, head: PULL.head, base: PULL.base } });
    expect(editPatchTarget(trial)).toMatchObject({ number: NUMBER, url: TARGET, head: PULL.head.sha, bodyChanged: true,
        beforeSha256: digest({ title: TITLE, body: BEFORE }), selectedSha256: digest({ title: TITLE, body: AFTER }) });
});

test('the entry the packet approves is exactly the pending entry start-up parses', () => {
    const entry = entryFor(editPacket());
    const parsed = parseGitHubApp({ appId: PACKET.appId, installationId: PACKET.installationId, botLogin: PACKET.botLogin, botId: PACKET.botId,
        keySource: { kind: 'keychain', service: 'office-github-app-test', account: 'fixture' },
        repositories: { 'the-office': { repository: 'JFusco/the-office', repositoryId: PACKET.repositoryId } }, writes: { 'the-office': { 'pr-edit': entry } } },
        [{ id: 'the-office', provider: 'github', repository: 'JFusco/the-office' }]);
    expect(parsed!.writes['the-office']['pr-edit']).toEqual(bindEditPacket(PROJECT, packet()).entry);
});

test('description and comment packets never parse as each other, and unknown fields are refused', () => {
    expect(() => AppTrialPacket.parse(editPacket())).toThrow();
    expect(() => EditTrialPacket.parse(PACKET)).toThrow();
    expect(() => EditTrialPacket.parse({ ...editPacket(), marker: 'x' })).toThrow();
    const raw = editPacket();
    expect(() => EditTrialPacket.parse({ ...raw, edit: { ...raw.edit, title: 'New title' } })).toThrow();
    expect(() => EditTrialPacket.parse({ ...raw, edit: { ...raw.edit, body: 'x'.repeat(1001) } })).toThrow();
});

test.each<[string, (raw: ReturnType<typeof editPacket>) => void, RegExp]>([
    ['another project', raw => { raw.projectId = 'brain'; }, /not the approved one/],
    ['an unchanged body', raw => { raw.edit.body = raw.edit.before.body; }, /does not change the description/],
    ['a pre-state digest over other text', raw => { raw.edit.before.body = 'other'; }, /pre-state digest/],
    ['a pre-state digest over other history', raw => { raw.edit.before.revision.edits = 1; }, /pre-state digest/],
    ['a body that is not the approved change', raw => { raw.edit.body = `${AFTER}!`; }, /does not match the approved change/],
    ['another issue link', raw => { raw.edit.issue = ISSUE + 1; }, /does not match the approved change/],
    ['another head', raw => { raw.edit.pull.head.sha = 'd'.repeat(40); }, /does not match the approved change/],
])('binding refuses %s', (_name, change, error) => {
    const raw = editPacket();
    change(raw);
    expect(() => bindEditPacket(PROJECT, EditTrialPacket.parse(raw))).toThrow(error);
});

test('binding refuses a body the store would redact when it saves the intent, since the claim sends the saved payload', () => {
    const raw = editPacket(undefined, `${AFTER} https://example.test/callback?code=sample`);
    expect(() => bindEditPacket(PROJECT, EditTrialPacket.parse(raw))).toThrow(/text the Office redacts/);
});
