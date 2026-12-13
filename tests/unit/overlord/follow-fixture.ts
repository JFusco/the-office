import { expect, onTestFinished, vi } from 'vitest';
import { recordIncidentEvent } from '../../../server/incidents/record-event';
import type { RepairAdmission } from '../../../server/overlord/authorize-repair';
import { followAction } from '../../../server/overlord/follow-action';
import { followJournal } from '../../../server/overlord/follow-journal';
import { followRepair, scopedBindings, type Follow, type FollowIO } from '../../../server/overlord/follow-repair';
import { digest, repairCase, type bindEvent, type startEvent } from '../../../server/overlord/repair-case';
import { repairAction, type RepairAction } from '../../../server/overlord/repair-action';
import { REPO } from '../incidents/github-fake';
import { later, world } from '../incidents/repair/repair-wait-fixture';
import { ENABLED, FIX, reviewRoute } from '../incidents/repair/resume-fixture';
import { admission, proof } from './repair-fixture';

type Event = ReturnType<typeof startEvent> | NonNullable<ReturnType<typeof bindEvent>>;
export const operations = ['issue', 'push', 'draft', 'ready', 'merge'] as const;

/** Reload the saved journal at every wake. The remote repository is synthetic, the two SQLite records are real. */
export function progression(lose?: RepairAction['kind'] | Event['kind']) {
    const w = world([], [], ['1', '2'], { stop: { kind: 'source-closed', at: 't1' } });
    onTestFinished(() => { w.store.close(); w.db.close(); });
    const incident = () => w.ledger.get(w.id)!;
    const key = repairCase(incident()).key;
    const a = admission();
    a.claim = a.search.claim = key;
    const journal = followJournal(w.store);
    journal.save({ key, id: w.id, instance: 'fixture', source: a.source, policy: digest('policy'),
        stage: 'diagnose', reason: '', verified: {} });
    const read = () => journal.find(key)!;
    const { candidate, review, head, tree, branch, base } = proof(a);
    const checks = { pr: 59, head, tree, base, green: true, mergeable: true };
    const search = a.search;
    const status = { approved: true, idle: true, control: ENABLED };
    const saved = new Map<string, { action: RepairAction; record: string }>();
    const dispatch: string[] = [], recover: string[] = [];
    const lost = (kind: string) => {
        if (kind === lose) { lose = undefined; throw Error('Lost response'); }
    };
    const publish: FollowIO['publish'] = async (action, intent, recovery) => {
        expect(read().pending).toEqual({ action, intent });
        expect(repairAction(action).payload).toEqual(action);
        if (recovery) {
            recover.push(action.kind);
            expect(saved.get(intent)?.action).toEqual(action);
            return saved.get(intent)!.record;
        }
        expect(saved.has(intent)).toBe(false);
        dispatch.push(action.kind);
        let record = 'https://github.com/' + REPO;
        switch (action.kind) {
            case 'issue': search.issue = { number: 38, labels: action.labels }; record += '/issues/38'; break;
            case 'push': search.branch = { name: action.branch, head: action.head }; record += '/tree/' + action.branch; break;
            case 'draft':
                search.pull = { number: 59, branch: action.branch, head: action.head, base: action.base, state: 'draft' };
                record += '/pull/59'; break;
            case 'ready': search.pull!.state = 'ready'; record += '/pull/59'; break;
            case 'merge':
                search.pull!.state = 'merged';
                search.main = FIX;
                search.branch = null;
                a.merge = { pr: action.pr, base, head: action.head, tree, commit: FIX, onMain: true };
                record += '/commit/' + FIX;
        }
        saved.set(intent, { action: structuredClone(action), record });
        lost(action.kind);
        return record;
    };
    const event = vi.fn(async (value: object, reserve: () => void) => {
        const e = value as Event;
        reserve();
        recordIncidentEvent(w.ledger, w.id, e.eventId, e.expectedRevision, e.kind === 'repair-started' ? {
            kind: e.kind, request: { kind: e.kind, issue: e.issue },
            issue: { repository: REPO, number: e.issue, url: 'https://github.com/' + REPO + '/issues/' + e.issue },
        } : {
            kind: e.kind, request: { kind: e.kind, bindings: e.bindings, reference: e.reference },
            fix: { commit: e.reference, onMain: true, pullRequest: null },
        }, later(e.kind === 'repair-started' ? 1 : 2));
        lost(e.kind);
    });
    const deploy = vi.fn(async () => {
        expect(read()).toMatchObject({ launch: 'reserved', merge: FIX, fixEvent: incident().fixes!.at(-1)!.event });
        return true;
    });
    const prepare = vi.fn(async (name: string) => { expect(name).toBe(branch); return { candidate, review }; });
    const diagnose = vi.fn<FollowIO['diagnose']>(async () => ({ route: 'display', summary: 'Fixture' }));
    const io: FollowIO = {
        save: journal.save, diagnose, prepare, approved: () => status.approved, publish, event, deploy,
        drift: () => undefined, refused: () => false,
        publication: (step, input) => followAction(read(), step, input),
        async inspect(): Promise<RepairAdmission> {
            const row = read(), current = incident();
            const routes = repairCase(current).subjects.map(subject => ({ ...subject, disposition: 'route' as const,
                route: reviewRoute(subject.subject.split('/').at(-1)!), boundary: { kind: 'stage-left' as const, stage: 'review' } }));
            return { ...a, incident: current, revision: current.revision, now: later(2), bindings: scopedBindings(current, routes),
                verified: new Map(Object.entries(row.verified) as [RepairAction['kind'], string][]),
                candidate: row.candidate, review: row.review };
        },
        inspectRelease: async () => ({ incident: incident(), control: status.control, events: w.ledger.events(w.id) }),
        idle: async () => status.idle,
    };
    const step = () => followRepair(read(), io);
    const until = async (done: (row: Follow) => boolean) => {
        for (let i = 0; i < 14 && !done(read()); i++) await step();
        if (!done(read())) throw Error('Progress stopped at ' + read().stage + ' ' + read().reason);
    };
    const bind = async () => { a.checks = checks; await until(row => row.merge === FIX); };
    return { w, a, io, read, journal, checks, status, dispatch, recover, event, prepare, diagnose, deploy, review, step, until, bind };
}
