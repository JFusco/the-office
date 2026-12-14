import { expect, test } from 'vitest';
import type { EffectIntent } from '../../../../../src/shared';
import type { PatchEdit } from '../../../../../src/contracts/pr-metadata';
import { editQualification } from '../../../../../server/github/identity/app-trial/edit-qualification';
import { isFirstAppEdit } from '../../../../../server/github/identity/app-trial/first-edit';
import { APP } from '../support/route-fixture';
import { botEditor, editProof, entry, firstEditWithoutCreation, HUMAN, snapshot } from '../support/pr-edit-proof';

const TARGET = 'https://github.com/JFusco/brain/pull/7', BRAIN = { id: 'brain', repository: 'JFusco/brain' };
const BOT = botEditor(APP);
const proof = (change?: (intent: EffectIntent) => void) => editProof('office-app-trial:brain:pr-edit:7', BRAIN, TARGET, APP, change);
const after = (intent: EffectIntent) => (intent.patchObservation!.firstRead!.after as { history: ReturnType<typeof snapshot> }).history;

/** Rewrites the proof's histories as a first edit: an unedited baseline, then the original entry and the App's edit. */
function firstEdit(original: PatchEdit['editor'] = HUMAN, edit: PatchEdit = entry('UCE_new', 1, BOT), originalAt?: string) {
    return (intent: EffectIntent) => {
        const observation = intent.patchObservation!, target = observation.target, created = '2026-11-26T11:00:00Z';
        observation.before = { at: 'x', history: snapshot(target, target.beforeSha256, [], false) };
        observation.firstRead!.after = { at: '2026-11-26T12:01:30Z', history: snapshot(target, target.selectedSha256, [entry('UCE_original', 1, original, originalAt ?? created), edit], true) };
    };
}

test('a dispatch-observed single App edit qualifies with its edit id, the numeric bot id and the pinned REST login', () => {
    expect(editQualification(proof())).toEqual({ record: 'UCE_new', target: TARGET, transition: 'pull request description edited',
        actor: { login: APP.botLogin, id: APP.botId }, observedAt: '2026-11-26T12:01:30Z' });
});

test.each<[string, (intent: EffectIntent) => void]>([
    ['a reconciliation read', intent => { intent.patchObservation!.firstRead!.source = 'reconciliation'; }],
    ['an incomplete read', intent => { intent.patchObservation!.firstRead!.status = 'incomplete'; }],
    ['refused content', intent => { intent.patchObservation!.firstRead!.content = { at: 'x', outcome: 'refused' }; }],
    ['a user editor with the bot login', intent => { after(intent).edits[1].editor = { ...HUMAN, login: APP.botLogin }; }],
    ['another bot', intent => { after(intent).edits[1].editor = { ...BOT, databaseId: APP.botId + 1 }; }],
    ['an editor without a numeric id', intent => { delete after(intent).edits[1].editor!.databaseId; }],
    ['two new edits on an edited baseline', intent => { after(intent).edits.push(entry('UCE_third', 2, BOT)); after(intent).revision.lastEditId = 'UCE_third'; }],
    ['a matching body with no new edit', intent => { after(intent).edits.pop(); after(intent).revision.lastEditId = 'UCE_old'; }],
    ['a first edit without the created entry', intent => firstEditWithoutCreation(intent, APP)],
    ['another adapter', intent => { intent.operation = 'github-pr-body'; intent.writer!.binding.adapter = 'github-pr-body'; }],
    ['another authorization', intent => { intent.authorization = 'office-harness'; }],
    ['an activation grant', intent => { intent.writer!.grant = { kind: 'activation', activationEffectId: 'x' }; }],
    ['no recorded dispatch', intent => { intent.dispatchedAt = ''; }],
    ['another target', intent => { intent.patchObservation!.target.url = 'https://github.com/JFusco/brain/pull/8'; }],
])('nothing qualifies from %s', (_name, change) => {
    expect(editQualification(proof(change))).toBeUndefined();
});

test('the App\'s first edit of a never-edited description qualifies only in its one unambiguous shape', () => {
    expect(editQualification(proof(firstEdit()))).toMatchObject({ record: 'UCE_new', transition: 'pull request description first edited', actor: { id: APP.botId } });
    const shapes: [string, (intent: EffectIntent) => void][] = [
        ['an original entry by the App itself', firstEdit(BOT)],
        ['an original entry with no editor', firstEdit(null)],
        ['an original entry carrying the pinned bot id under another login', firstEdit({ ...BOT, login: 'renamed' })],
        ['an original entry not dated at creation', firstEdit(HUMAN, undefined, '2026-11-26T11:00:01Z')],
        ['an App edit dated at creation', firstEdit(HUMAN, entry('UCE_new', 1, BOT, '2026-11-26T11:00:00Z'))],
        ['a person\'s first edit', firstEdit(HUMAN, entry('UCE_new', 1, HUMAN))],
        ['a baseline that was already edited', intent => { firstEdit()(intent); const before = intent.patchObservation!.before as { history: ReturnType<typeof snapshot> }; before.history.includesCreatedEdit = true; }],
        ['a third entry', intent => { firstEdit()(intent); after(intent).edits.push(entry('UCE_third', 0, HUMAN)); }],
    ];
    for (const [name, change] of shapes) expect(editQualification(proof(change)), name).toBeUndefined();
});

test('the first-edit rule is not the shared comparison: an edited baseline never takes it', () => {
    const intent = proof();
    expect(isFirstAppEdit(intent.patchObservation!, intent.writer!)).toBe(false);
});
