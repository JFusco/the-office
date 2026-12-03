import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import { budgetRequest } from '../../../../server/overseer/budget-policy';
import { NotDispatched, runBudgeted } from '../../../../server/overseer/budgeted-run';
import { evaluateReaderEligibility } from '../../../../server/overseer/guest/reader-eligibility';
import { modelDispatchGate } from '../../../../server/overseer/sandbox-qualification';
import { incidentId, runnerRoot } from '../runner-world';
import { hex } from './guest-world';
import { vmEvidence } from './reader-eligibility-world';

type Fixture = ReturnType<typeof vmEvidence>;
const evaluate = ({ vm, proof }: Fixture) => evaluateReaderEligibility({ backend: 'linux-vm', vm, resolve: () => proof });
const requirement = (key: string, result = 'gap') => expect.objectContaining({
    eligible: false, requirements: expect.arrayContaining([expect.objectContaining({ key, result })]),
});

test.each(['claude', 'codex'] as const)('only the selected %s reader can qualify and the dispatch gate stays closed', provider => {
    const evidence = vmEvidence(provider);
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const executor = vi.fn();
    if (evaluate(evidence).eligible && modelDispatchGate().open) executor();
    expect(executor).not.toHaveBeenCalled();
    expect(evaluate({ ...evidence, proof: vmEvidence(provider === 'claude' ? 'codex' : 'claude').proof }).eligible).toBe(false);
});

test.each([
    ['claude', 'output:overflow', 'BND-OUTPUT', 'codex'],
    ['codex', 'boundary:devices', 'BND-DEVICES', 'claude'],
] as const)('%s shared boot identity allows only the designated reader selector to differ', (provider, sharedCase, sharedRequirement, other) => {
    const evidence = vmEvidence(provider);
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const index = evidence.boots.findIndex(boot => boot.cases.includes(sharedCase));
    const boot = evidence.boots[index], { kernel } = boot.identity;
    for (const identity of [
        { ...boot.identity, kernel: { ...kernel, commandLine: kernel.commandLine.replace('loglevel=0', 'loglevel=1') } },
        { ...boot.identity, initrd: { sha256: hex('9') } },
    ]) {
        evidence.boots[index] = { ...boot, identity };
        expect(evaluate(evidence)).toEqual(requirement(sharedRequirement));
    }
    evidence.boots[index] = boot;

    const key = `RDR-INVOCATION:${provider}`;
    const readerIndex = evidence.boots.findIndex(boot => boot.cases.includes(key));
    const startup = evidence.boots[readerIndex];
    const commandLine = startup.identity.kernel.commandLine.replace(`overseer.reader=${provider}`, `overseer.reader=${other}`);
    evidence.boots[readerIndex] = { ...startup, identity: { ...startup.identity, kernel: { ...startup.identity.kernel, commandLine } } };
    expect(evaluate(evidence)).toEqual(requirement(key));
});

test('independent host, guest and provider identity drift refuses', () => {
    const evidence = vmEvidence('codex');
    const { vm } = evidence, guest = vm.identity, provider = vm.provider;
    if (provider.provider !== 'codex') throw new Error('wrong fixture');
    const identities = [
        { ...guest, host: { os: { ...guest.host.os, build: '24D81' } } },
        { ...guest, launcher: { ...guest.launcher, sha256: hex('9') } },
        { ...guest, kernel: { ...guest.kernel, sha256: hex('9') } },
        { ...guest, initrd: { sha256: hex('9') } },
        { ...guest, root: { ...guest.root, sha256: hex('9') } },
        { ...guest, devices: [] },
    ];
    for (const identity of identities) expect(evaluate({ ...evidence, vm: { ...vm, identity } }).eligible).toBe(false);
    for (const reader of [{ ...provider, bwrap: { ...provider.bwrap, sha256: hex('9') } },
        { ...provider, argv: [...provider.argv, '--different'] }, { ...provider, tools: ['other'] }])
        expect(evaluate({ ...evidence, vm: { ...vm, provider: reader } }).eligible).toBe(false);
    const writable = { ...guest, root: { ...guest.root, readOnly: false } };
    expect(evaluate({ ...evidence, vm: { ...vm, identity: writable }, proof: {
        ...evidence.proof, outer: { ...evidence.proof.outer, identity: writable }, inner: { ...evidence.proof.inner, identity: writable },
    } })).toMatchObject({ eligible: false, field: 'root.readOnly' });
});

test('reader qualification requires a pinned initrd even when all guest identities agree', () => {
    const evidence = vmEvidence();
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const identity = { ...evidence.vm.identity, initrd: null };
    for (const [index, boot] of evidence.boots.entries()) {
        evidence.boots[index] = { ...boot, identity: { ...boot.identity, initrd: null } };
    }
    expect(evaluate({ ...evidence, vm: { ...evidence.vm, identity }, proof: {
        ...evidence.proof, outer: { ...evidence.proof.outer, identity }, inner: { ...evidence.proof.inner, identity },
    } })).toEqual({ eligible: false, reason: 'invalid-evidence', field: 'initrd' });
});

test('shared evidence needs the designated boots for channel integrity, pristine state and scratch retirement', () => {
    const evidence = vmEvidence();
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const pristine = evidence.observations.findIndex(row => row.case === 'pristine:pair');
    const pair = evidence.observations[pristine];
    evidence.observations[pristine] = { ...pair, boots: [pair.boots[0], pair.boots[0]] };
    expect(evaluate(evidence)).toEqual(requirement('BND-PRISTINE'));
    evidence.observations.splice(evidence.observations.findIndex(row => row.case === 'retire:teardown:kill'), 1);
    expect(evaluate(evidence)).toEqual(requirement('TDN-SCRATCH'));
    const forged = evidence.observations.findIndex(row => row.case === 'output:forged');
    evidence.observations[forged] = { ...evidence.observations[forged], receipt: hex('0') };
    expect(evaluate(evidence)).toEqual(requirement('BND-CHANNEL'));
});

test.each([
    ['teardown:deadline', ['teardown:interrupt', 'retire:teardown:interrupt']],
    ['output:overflow', ['output:forged']],
    ['teardown:failure', ['output:forged']],
])('a %s boot cannot also provide %j', (targetCase, movedCases) => {
    const evidence = vmEvidence('codex');
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const index = evidence.boots.findIndex(boot => boot.cases.includes(targetCase));
    const { id, packetSha256, cases } = evidence.boots[index];
    evidence.boots[index] = { ...evidence.boots[index], cases: [...cases, ...movedCases] };
    for (const key of movedCases) {
        const rowIndex = evidence.observations.findIndex(row => row.case === key);
        evidence.observations[rowIndex] = { ...evidence.observations[rowIndex], boots: [{ id, packetSha256 }] };
    }
    evidence.boots.splice(evidence.boots.findIndex(boot => boot.cases.includes(movedCases[0]) && boot.id !== id), 1);
    expect(evaluate(evidence)).toEqual({ eligible: false, reason: 'invalid-evidence' });
});

test('an observed failure and an absent observation produce different refusals', () => {
    const evidence = vmEvidence(), index = evidence.observations.findIndex(row => row.case === 'boundary:devices');
    evidence.observations[index] = { ...evidence.observations[index], result: 'fail' };
    expect(evaluate(evidence)).toEqual(requirement('BND-DEVICES', 'not-met'));
    evidence.observations.splice(index, 1);
    expect(evaluate(evidence)).toEqual(requirement('BND-DEVICES'));
});

test('missing, malformed, duplicate, wrong-provider and wrong-run evidence refuse', () => {
    const evidence = vmEvidence('codex');
    expect(evaluateReaderEligibility({ backend: 'linux-vm', vm: evidence.vm, resolve: () => null })).toMatchObject({ eligible: false });
    expect(evaluate({ ...evidence, proof: {} as Fixture['proof'] })).toMatchObject({ eligible: false });
    evidence.observations.push({ ...evidence.observations[0], result: 'fail' });
    expect(evaluate(evidence)).toMatchObject({ eligible: false });
    evidence.observations.pop();
    const index = evidence.boots.findIndex(boot => boot.cases.includes('RDR-AUTH:codex'));
    evidence.boots[index] = { ...evidence.boots[index], provider: 'claude' };
    expect(evaluate(evidence)).toEqual(requirement('RDR-AUTH:codex'));
    evidence.boots.splice(index, 1);
    expect(evaluate(evidence)).toEqual(requirement('RDR-AUTH:codex'));
});

test('stub, launcher, development and metadata observations cannot replace production evidence', () => {
    const evidence = vmEvidence();
    for (const source of ['stub', 'launcher', 'development', 'metadata']) {
        for (const key of ['RDR-INVOCATION:claude', 'scan:image']) {
            const i = evidence.observations.findIndex(row => row.case === key), measured = evidence.observations[i];
            evidence.observations[i] = { ...measured, source: source as typeof measured.source };
            expect(evaluate(evidence)).toEqual(requirement(key === 'scan:image' ? 'BND-IMAGE-CLEAN' : key));
            evidence.observations[i] = measured;
        }
    }
});

test('Claude needs its effective restrictions, authentication and empty MCP inventory', () => {
    const evidence = vmEvidence();
    const { effective } = evidence.qualification;
    effective.externalMcp.push('other');
    expect(evaluate(evidence)).toEqual(requirement('RDR-SETTINGS:claude', 'not-met'));
    effective.externalMcp.pop();
    effective.restrictions.pop();
    expect(evaluate(evidence)).toEqual(requirement('RDR-SETTINGS:claude'));
    const i = evidence.observations.findIndex(row => row.case === 'RDR-AUTH:claude');
    evidence.observations.splice(i, 1);
    expect(evaluate(evidence)).toEqual(requirement('RDR-AUTH:claude'));
});

test.each([
    ['RDR-SETTINGS:claude', { externalMcp: undefined }, 'gap'],
    ['RDR-AUTH:claude', { authentication: undefined }, 'gap'],
    ['RDR-AUTH:claude', { authentication: 'codex-file-store' }, 'not-met'],
] as const)('%s reports %j as %s', (key, change, status) => {
    const evidence = vmEvidence();
    const qualification = { ...evidence.qualification, effective: { ...evidence.qualification.effective, ...change } };
    expect(evaluate({ ...evidence, proof: { ...evidence.proof, inner: { ...evidence.proof.inner, qualification } } }))
        .toEqual(requirement(key, status));
});

test('Codex needs independently verified sandbox proof and separate model-command evidence', () => {
    const evidence = vmEvidence('codex');
    const index = evidence.observations.findIndex(row => row.case === 'pinned:codex-sandbox');
    const independent = evidence.observations[index];
    const bootIndex = evidence.boots.findIndex(boot => boot.cases.includes(independent.case));
    const diagnostic = evidence.boots[bootIndex], reader = diagnostic.reader;
    if (reader?.provider !== 'codex') throw new Error('wrong fixture');
    expect(evaluate(evidence)).toEqual({ eligible: true });
    evidence.boots[bootIndex] = { ...diagnostic, reader: { ...reader, bwrap: { ...reader.bwrap, sha256: hex('0') } } };
    expect(evaluate(evidence)).toEqual(requirement('RDR-CODEX-SANDBOX:codex'));
    evidence.boots[bootIndex] = diagnostic;
    evidence.observations[index] = { ...independent, source: 'guest-battery' };
    expect(evaluate(evidence)).toEqual(requirement('RDR-CODEX-SANDBOX:codex'));
    evidence.observations[index] = independent;
    evidence.observations.splice(evidence.observations.findIndex(row => row.case === 'RDR-CODEX-MODEL-COMMAND:codex'), 1);
    expect(evaluate(evidence)).toEqual(requirement('RDR-CODEX-MODEL-COMMAND:codex'));
});

test.each(['RDR-INVOCATION:codex', 'RDR-CODEX-MODEL-COMMAND:codex'])('%s requires the exact production argv and tools', key => {
    const evidence = vmEvidence('codex');
    const index = evidence.boots.findIndex(boot => boot.cases.includes(key));
    const boot = evidence.boots[index], { reader } = boot;
    if (reader?.provider !== 'codex') throw new Error('wrong fixture');
    evidence.boots[index] = { ...boot, reader: { ...reader, argv: [...reader.argv, '--different'] } };
    expect(evaluate(evidence)).toEqual(requirement(key));
    evidence.boots[index] = { ...boot, reader: { ...reader, tools: [...reader.tools, 'other'] } };
    expect(evaluate(evidence)).toEqual(requirement(key));
});

test('a single invocation cannot supply both Codex diagnostic and model-command proof', () => {
    const evidence = vmEvidence('codex');
    expect(evaluate(evidence)).toEqual({ eligible: true });
    const index = evidence.observations.findIndex(row => row.case === 'pinned:codex-sandbox');
    const diagnostic = evidence.observations[index];
    const modelCommand = evidence.observations.find(row => row.case === 'RDR-CODEX-MODEL-COMMAND:codex')!;
    const bootIndex = evidence.boots.findIndex(boot => boot.id === modelCommand.boots[0].id);
    const boot = evidence.boots[bootIndex];
    evidence.boots[bootIndex] = { ...boot, cases: [...boot.cases, diagnostic.case] };
    evidence.observations[index] = { ...diagnostic, boots: modelCommand.boots };
    expect(evaluate(evidence)).toMatchObject({ eligible: false, reason: 'invalid-evidence' });
});

test('synthetic admission makes zero reservations on refusal and releases the existing reservation on drift', async () => {
    const paths = runnerRoot(), evidence = vmEvidence(), executor = vi.fn<() => Promise<never>>();
    const request = budgetRequest(incidentId(1), 'triage', 1), now = () => new Date('2026-12-03T12:00:00Z');
    const drift = { ...evidence, vm: { ...evidence.vm, receipt: hex('0') } };
    const attempt = async (before: Fixture, after: Fixture) => {
        if (!evaluate(before).eligible) return 'initial-refusal';
        return runBudgeted(paths, request, async () => {
            if (!evaluate(after).eligible) throw new NotDispatched('guest evidence changed');
            return executor();
        }, { now });
    };
    expect(await attempt(drift, drift)).toBe('initial-refusal');
    expect(existsSync(paths.budgetDb)).toBe(false);
    expect(await attempt(evidence, drift)).toMatchObject({ status: 'not-dispatched', reservation: expect.any(Object) });
    const db = new DatabaseSync(paths.budgetDb, { readOnly: true });
    try { expect(db.prepare('SELECT * FROM reservations').all()).toEqual([]); } finally { db.close(); }
    expect(executor).not.toHaveBeenCalled();
});
