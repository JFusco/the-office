import { expect, test, vi } from 'vitest';
import { withFollowCheckpoint, withFollowClaim } from '../../../server/overlord/follow-checkpoint';
import { operations, permitsRepair } from '../../../server/overlord/follow-operations';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import { followWorker } from '../../../server/overlord/follow-worker';
import { publicationRoutes } from '../../../server/overlord/publication-identity';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { APP } from '../github/identity/support/route-fixture';
import { reviewRoute } from '../incidents/repair/resume-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';
import { recordedRoutes } from './follow-routes-fixture';
import { admission } from './repair-fixture';

function setup() {
    const base = admission({ id: '1' });
    const { incident, source, claim } = base;
    incident.cause.kind = 'display-regression';
    const policy: FollowPolicy = { ...diagnostic, mode: 'deliver',
        grant: { claim, source, files: ['src/health/status.ts'], test: 'tests/unit/ui/row.test.ts',
            bindings: repairCase(incident).subjects.map(s => ({ ...s, disposition: 'route', route: reviewRoute('1'),
                boundary: { kind: 'stage-left', stage: 'review' } })) } };
    const hash = digest(policy);
    const row = { id: incident.id, key: claim, source, policy: hash, instance: 'fixture', stage: 'diagnose' as const,
        reason: '', verified: {} };
    return { base, incident, source, claim, row, hash, policy };
}

test('only a positively identified display stop with an exact dispatchable route has publication authority', () => {
    const f = setup();
    const permitted = () => permitsRepair(f.row, f.incident, f);
    expect(permitted()).toBe(true);
    f.incident.cause.kind = 'storage';
    expect(permitted()).toBe(false);
    f.incident.cause.kind = 'display-regression';
    f.policy.grant!.bindings[0].digest = digest('changed');
    expect(permitted()).toBe(false);
    f.policy.grant!.bindings = [];
    expect(permitted()).toBe(false);
});

test.each(['match', 'inspection', 'last idle read', 'generated', 'old controller', 'controller during verification',
    'controller during final idle', 'changed tip', 'withdrawn', 'issue', 'push', 'draft', 'ready', 'merge'] as const)(
    'deployment admission rechecks the exact fix and all activations for %s', async change => {
    const { data, dir } = await checkpointFixture();
    const { base, incident, policy, row } = setup();
    const merge = 'f'.repeat(40), fixEvent = 'bind-' + digest('original');
    const advanced = change === 'generated' || change === 'old controller' || change === 'changed tip' || change === 'withdrawn' ||
        change === 'controller during verification' || change === 'controller during final idle';
    base.search.main = advanced ? 'd'.repeat(40) : merge;
    let verified = false, capable = change !== 'old controller';
    base.merge = { pr: 12, commit: merge, base: row.source, head: 'b'.repeat(40), tree: 'c'.repeat(40), onMain: true };
    incident.state = 'shipped';
    incident.fixes = [{ event: fixEvent, commit: merge, bindings: policy.grant!.bindings,
        pullRequest: null, boundAt: base.now.toISOString(), onMain: true }];
    const late = structuredClone(incident);
    late.fixes![0].event = 'bind-' + digest('recurrence');
    const unexpected = async () => { throw Error('Unexpected write'); };
    const permitted = await withFollowCheckpoint(data, true, async session => {
        policy.repositoryId = APP.repositoryId;
        const routes = recordedRoutes(session.store, data, policy.hook);
        routes.all();
        const saved = { ...row, stage: 'release' as const, merge, fixEvent, policy: session.hash };
        return operations({ data, dir, row: saved, session: { ...session, policy }, current: session.current,
            generated: { capable: () => capable, async verify() {
                verified = true;
                if (change === 'controller during verification') capable = false;
                return true;
            } },
            office: { async active(_id, _original, idle) {
                if (idle && verified && change === 'controller during final idle') capable = false;
                if (idle && !advanced && change !== 'match' && change !== 'inspection' && change !== 'last idle read') routes.revoke(change);
                const replaced = verified && change === 'withdrawn' || change === (idle ? 'last idle read' : 'inspection');
                return { incident: replaced ? late : incident, source: row.source, instance: row.instance };
            }, event: unexpected, inspectRelease: unexpected, evidence: unexpected } }, {
            approvedBot: () => APP,
            inspectRepair: async input => {
                const seen = await input.incident();
                return seen && { ...base, incident: seen, publication: publicationRoutes(input.store, data, APP, policy) };
            },
            followWorker: () => ({ diagnose: unexpected, prepare: unexpected }),
            publishApproved: unexpected,
        }).idle(change === 'changed tip' ? merge : base.search.main);
    });
    expect(verified).toBe(advanced && change !== 'old controller' && change !== 'changed tip');
    expect(permitted).toBe(change === 'match' || change === 'generated');
});

test.each(['match', 'stale packet', 'changed during diagnosis', 'different fingerprint', 'different incident', 'different source'] as const)(
    'diagnosis remains bound to the inspected evidence with %s', async fault => {
        const { data, dir } = await checkpointFixture();
        const { base, incident, row, policy } = setup();
        const packet = { incident: { id: incident.id, revision: incident.revision, fingerprint: incident.fingerprint },
            release: { status: 'verified', commit: row.source }, evidence: 'Original evidence' };
        if (fault === 'stale packet') incident.revision++;
        if (fault === 'different fingerprint') packet.incident.fingerprint = digest('other');
        if (fault === 'different incident') packet.incident.id = 'inc-' + '9'.repeat(16);
        if (fault === 'different source') packet.release.commit = '9'.repeat(40);
        const unexpected = async () => { throw Error('Unexpected action'); };
        const publish = vi.fn(unexpected);
        const sessionWorker = vi.fn(async () => {
            if (fault === 'changed during diagnosis') {
                incident.revision++;
                incident.cause.text = 'Revised evidence';
            }
            return { provider: 'codex' as const, session: 'fixture', result: { route: 'display', summary: 'Fixture result' } };
        });
        await withFollowCheckpoint(data, true, async session => {
            row.policy = session.hash;
            session.journal.save(row);
            const step = () => withFollowClaim(session, row.key, undefined, async (claim, current) =>
                operations({ data, dir, row: session.journal.find(row.key)!, session: { ...session, policy }, current,
                    office: { active: async () => ({ incident: structuredClone(incident), source: row.source, instance: row.instance }),
                        inspectRelease: unexpected, event: unexpected, evidence: async () => ({ packet }) } }, {
                    approvedBot: () => APP, publishApproved: publish,
                    inspectRepair: async input => {
                        const seen = await input.incident();
                        return seen && { ...base, incident: seen, revision: seen.revision };
                    },
                    followWorker: (config, saved, workdir, root, bot, owns, recheck, evidence) =>
                        followWorker(config, saved, workdir, root, bot, owns, recheck, evidence, unexpected, sessionWorker),
                }).step(claim, () => { throw Error('Unexpected launch'); }));
            if (fault === 'match') {
                await expect(step()).resolves.toMatchObject({ stage: 'prepare' });
                expect(session.journal.find(row.key)?.diagnosis?.route).toBe('display');
            } else {
                await expect(step()).rejects.toThrow();
                expect(session.journal.find(row.key)).toMatchObject({ stage: 'diagnose' });
                expect(session.journal.find(row.key)?.diagnosis).toBeUndefined();
            }
            expect(sessionWorker).toHaveBeenCalledTimes(fault === 'match' || fault === 'changed during diagnosis' ? 1 : 0);
            expect(publish).not.toHaveBeenCalled();
        });
    });

test.each(['request-contract', 'display-regression', 'diagnose-only', 'issue-only', 'revoked', 'revoked-after-issue'])(
    'diagnoses %s and verifies authority again at publication', async kind => {
    const { data, dir } = await checkpointFixture();
    const { base, incident, row, policy } = setup();
    policy.repositoryId = APP.repositoryId;
    if (kind === 'diagnose-only') {
        policy.mode = 'diagnose';
        delete policy.grant;
    }
    if (kind === 'request-contract') {
        incident.cause.kind = kind;
        incident.cause.source = 'worker-failure';
        incident.subjects[0].kind = 'worker-contract';
        row.key = base.claim = base.search.claim = policy.grant!.claim = repairCase(incident).key;
        Object.assign(policy.grant!.bindings[0], repairCase(incident).subjects[0]);
    }
    const publish = vi.fn(async () => ({ record: 'https://github.com/JFusco/the-office/issues/38' }));
    const diagnose = vi.fn(async () => ({ route: 'display' as const, summary: 'Suspected text mismatch' }));
    const unexpected = async () => { throw Error('Unexpected action'); };
    const event = vi.fn(async () => {});
    await withFollowCheckpoint(data, true, async session => {
        const routes = recordedRoutes(session.store, data, policy.hook);
        if (kind === 'issue-only') routes.promote('issue');
        else if (kind !== 'diagnose-only') routes.all();
        row.policy = session.hash;
        session.journal.save(row);
        const step = () => withFollowClaim(session, row.key, undefined, async (claim, current) => {
            const saved = session.journal.find(row.key)!;
            return operations({ data, dir, row: saved, session: { ...session, policy }, current,
                office: { active: async () => ({ incident, source: row.source, instance: row.instance }),
                    event, inspectRelease: unexpected, evidence: unexpected } }, {
                approvedBot: () => APP,
                inspectRepair: async input => {
                    if (!await input.incident()) return null;
                    if (saved.issue) {
                        base.search.issue = { number: saved.issue, labels: base.issueLabels };
                        base.verified = new Map([['issue' as const, saved.verified.issue!]]);
                    }
                    return { ...base, publication: publicationRoutes(input.store, input.data, input.bot, input.policy) };
                },
                followWorker: (_config, _row, _dir, _data, _bot, _current, recheck) => ({
                    async diagnose() { expect(await recheck()).toBe(true); return diagnose(); }, prepare: unexpected,
                }),
                publishApproved: publish,
            }).step(claim, () => { throw Error('Unexpected deployment'); });
        });
        await step();
        if (kind === 'revoked') routes.revoke('ready');
        await step();
        expect(diagnose).toHaveBeenCalledOnce();
        expect(event).not.toHaveBeenCalled();
        const saved = session.journal.find(row.key);
        if (kind === 'request-contract') {
            expect(saved).toMatchObject({ stage: 'held', diagnosis: { route: 'sensitive' } });
            expect(publish).not.toHaveBeenCalled();
        } else if (kind === 'diagnose-only' || kind === 'issue-only') {
            expect(saved).toMatchObject({ stage: 'held', diagnosis: { route: 'display' } });
            expect(publish).not.toHaveBeenCalled();
        } else if (kind === 'revoked') {
            expect(saved?.reason).toBe('App route unavailable');
            expect(publish).not.toHaveBeenCalled();
        } else {
            expect(publish).toHaveBeenCalledOnce();
            expect(saved).toMatchObject({ issue: 38, stage: 'deliver' });
            if (kind === 'revoked-after-issue') routes.revoke('merge');
            await step();
            if (kind === 'revoked-after-issue') {
                expect(event).not.toHaveBeenCalled();
                expect(session.journal.find(row.key)?.reason).toBe('App route unavailable');
            } else expect(event).toHaveBeenCalledWith(row.id, expect.objectContaining({ kind: 'repair-started', issue: 38 }));
            expect(publish).toHaveBeenCalledOnce();
        }
        expect(routes.token).not.toHaveBeenCalled();
    });
});

test('requires the grant to account explicitly for every open subject, including exclusions', () => {
    const { row, incident, policy, hash } = setup();
    incident.subjects.push({ ...structuredClone(incident.subjects[0]), id: '2' });
    const { key, subjects } = repairCase(incident);
    row.key = policy.grant!.claim = key;
    const permitted = () => permitsRepair(row, incident, { policy, hash });
    expect(permitted()).toBe(false);
    const bindings = policy.grant!.bindings;
    const other = subjects.find(s => s.subject !== bindings[0].subject)!;
    bindings.push({ ...other, disposition: 'no-route', reason: 'Explicitly held by operator' });
    expect(permitted()).toBe(true);
    bindings.push(bindings[0]);
    expect(permitted()).toBe(false);
    bindings.pop();
    bindings[1] = bindings[0];
    expect(permitted()).toBe(false);
});
