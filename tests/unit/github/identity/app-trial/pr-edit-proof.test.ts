import { afterEach, expect, test } from 'vitest';
import type { EffectIntent } from '../../../../../src/shared';
import type { RouteEntry } from '../../../../../server/github/identity/app-config';
import { prEditProofRefusal } from '../../../../../server/github/identity/app-trial/pr-edit-proof';
import { promoteRoute } from '../../../../../server/github/identity/route-activation';
import { appConfig, APP, routeFixture, type RouteFixture } from '../support/route-fixture';
import { editProof, firstEditWithoutCreation } from '../support/pr-edit-proof';

let f: RouteFixture | undefined;
afterEach(() => { f?.cleanup(); f = undefined; });

const PROOF = 'office-app-trial:brain:pr-edit:7', TARGET = 'https://github.com/JFusco/brain/pull/7', BRAIN = { id: 'brain', repository: 'JFusco/brain' };
const active: RouteEntry = { mode: 'office-app', proofEffectIds: [PROOF] };
const proof = (change?: (intent: EffectIntent) => void) => editProof(PROOF, BRAIN, TARGET, APP, change);
const receiptReads = (intent: EffectIntent) => (intent.receipt as { scopedReads: { principal: string; reads: { read: string; outcome: string }[] } }).scopedReads;
const promote = (intent: EffectIntent, config = appConfig({ 'pr-edit': active })) => {
    f = routeFixture();
    f.store.putEffect(intent);
    return promoteRoute(f.store, config, 'pr-edit', active as never);
};

test('a dispatch-observed App edit with every App-scoped read ok promotes pr-edit', () => {
    expect(prEditProofRefusal(appConfig(), 'pr-edit', proof())).toBeUndefined();
    expect(promote(proof())).toEqual({ ok: true, activationId: PROOF });
});

test.each<[string, (intent: EffectIntent) => void]>([
    ['no read report', intent => { delete (intent.receipt as Record<string, unknown>).scopedReads; }],
    ['a forbidden linked-issue read', intent => { receiptReads(intent).reads.find(read => read.read === 'linked-issue')!.outcome = 'forbidden'; }],
    ['a read missing', intent => { receiptReads(intent).reads.pop(); }],
    ['a read repeated in place of another', intent => { const reads = receiptReads(intent).reads; reads[reads.length - 1] = { ...reads[0] }; }],
    ['reads made as the operator', intent => { receiptReads(intent).principal = 'operator'; }],
    ['reads made under another installation', intent => { receiptReads(intent).principal = `app:${APP.installationId + 1}`; }],
])('promotion refuses a pr-edit proof with %s', (_name, change) => {
    const intent = proof(change);
    expect(intent.qualification).toBeDefined();
    expect(promote(intent)).toEqual({ ok: false, reason: expect.stringContaining('App-scoped token did not pass every read') });
});

test.each<[string, (intent: EffectIntent) => void]>([
    ['a first read made by reconciliation', intent => { intent.patchObservation!.firstRead!.source = 'reconciliation'; }],
    ['an incomplete first read', intent => { intent.patchObservation!.firstRead!.status = 'incomplete'; }],
    ['a pull request opened by the App', intent => { (intent.receipt as { openerId: number }).openerId = APP.botId; }],
    ['missing opener evidence', intent => { delete (intent.receipt as Record<string, unknown>).openerId; }],
    ['a first edit without the created entry', intent => firstEditWithoutCreation(intent, APP)],
    ['a harness metadata adapter', intent => { intent.operation = 'github-pr-metadata'; intent.writer!.binding.adapter = 'github-pr-metadata'; }],
    ['an operator authorization', intent => { intent.authorization = 'office-harness'; }],
    ['no recorded dispatch', intent => { intent.dispatchedAt = ''; }],
])('promotion refuses %s even with a saved qualification', (_name, change) => {
    const intent = proof();
    change(intent);
    expect(promote(intent)).toEqual({ ok: false, reason: 'a pr-edit proof is not a dispatch-observed edit by the pinned App bot' });
});

test('a saved qualification that does not recompute from the observation is refused', () => {
    const intent = proof();
    intent.qualification = { ...intent.qualification!, record: 'UCE_other' };
    expect(promote(intent)).toEqual({ ok: false, reason: 'a pr-edit proof is not a dispatch-observed edit by the pinned App bot' });
});

test('pr-edit promotion needs the configured numeric bot id', () => {
    const config = appConfig({ 'pr-edit': active });
    delete config.botId;
    expect(promote(proof(), config)).toEqual({ ok: false, reason: 'a pr-edit proof needs the configured numeric bot id' });
});

test('other routes are untouched by the pr-edit requirements', () => {
    const intent = proof();
    delete (intent.receipt as Record<string, unknown>).scopedReads;
    expect(prEditProofRefusal(appConfig(), 'comment', intent)).toBeUndefined();
});
