import { expect, test } from 'vitest';
import { acceptRetrospective } from '../../../server/knowledge/accept-retrospective';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import { catalogLine } from '../../../server/knowledge/lookup/catalog-line';
import { unblockBrief } from '../../../server/knowledge/unblock-brief';
import { job, knowledgeStore, learningLesson } from './knowledge-fixture';
import { savedState } from '../store/saved-state-fixture';

const unblock = { known: 'The live PR body fails lint:pr.', decision: 'A metadata-only blocker is not a source repair.', next: 'Morgan republishes the validated body.' };
const catalog = { now: { kind: 'learning' as const, ref: 'now', url: '', detail: 'Current run' } };

test('a parked run stores Harper\'s brief for that subject; it is shown until the blocker is confirmed resolved', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, blocked = job({ status: 'blocked', detail: 'PR body invalid' });
        store.state.coordination!.jobs!.push(blocked);
        const accept = (id: string, trigger: 'parked' | 'completed', jobId: string) => acceptRetrospective(store, { id, jobId, key: 'GH-1', trigger }, { catalog }, { summary: 'Done', lessons: [], unblock }, 'claim');
        accept('r-done', 'completed', 'other-job');
        expect(k.unblockBriefs).toBeUndefined();
        accept('r-parked', 'parked', blocked.id);
        const text = unblockBrief(k, { kind: 'job', id: blocked.id });
        expect(text).toContain('UNBLOCK BRIEF'); expect(text).toContain(`Known: ${unblock.known}`); expect(text).toContain(`Next: ${unblock.next}`);
        expect(unblockBrief(k, { kind: 'job', id: 'other-job' })).toBe('');
        expect(unblockBrief(k, undefined)).toBe('');

        reconcileBlockerFollowups(store);
        expect(unblockBrief(k, { kind: 'job', id: blocked.id })).not.toBe('');
        blocked.status = 'completed'; reconcileBlockerFollowups(store);
        expect(unblockBrief(k, { kind: 'job', id: blocked.id })).toBe('');
    } finally { close(); }
});

test('a retrospective accepted after the blocker is confirmed resolved leaves no brief behind', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, blocked = job({ status: 'blocked', detail: 'PR body invalid' });
        store.state.coordination!.jobs!.push(blocked);
        reconcileBlockerFollowups(store);
        blocked.status = 'completed'; reconcileBlockerFollowups(store);
        acceptRetrospective(store, { id: 'r-late', jobId: blocked.id, key: 'GH-1', trigger: 'parked' }, { catalog }, { summary: 'Done', lessons: [], unblock }, 'claim');
        expect(unblockBrief(k, { kind: 'job', id: blocked.id })).not.toBe('');
        reconcileBlockerFollowups(store);
        expect(unblockBrief(k, { kind: 'job', id: blocked.id })).toBe('');
        expect(k.followups!.find(item => item.id === `job:${blocked.id}`)!.disposition).toBe('confirmed');
        const persisted = savedState<any>(store).knowledge;
        expect(persisted.unblockBriefs?.[`job:${blocked.id}`]).toBeUndefined();
    } finally { close(); }
});

test('the catalog line names lessons that were not supplied and stays quiet about supplied ones', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        k.lessons = [learningLesson('given', { when: 'Supplied situation' }), learningLesson('other', { when: 'Reviewing a lockfile change' }), learningLesson('idea', { tier: 'hypothesis', when: 'Unverified idea' }), learningLesson('old', { status: 'retired', when: 'Retired situation' })];
        const line = catalogLine(k, { selected: [{ scope: 'project', id: 'given', revision: 1 }] });
        expect(line).toContain('1 more lesson, for example: Reviewing a lockfile change');
        for (const absent of ['Supplied situation', 'Unverified idea', 'Retired situation']) expect(line).not.toContain(absent);
        expect(catalogLine(undefined, { selected: [] })).toBe('ALSO AVAILABLE BY LOOKUP: Brain technology notes (frameworks and CMS platforms).');
    } finally { close(); }
});

test('the catalog counts omitted checked guidance only at its exact stage', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        const project = checkedProjectKey(store.project);
        k.lessons = [
            learningLesson('ordinary', { when: 'Reviewing a lockfile change' }),
            learningLesson('checked', { when: 'Rehashing comparison files', checkedStage: 'github-implement', checkedProject: project }),
        ];
        const publish = catalogLine(k, { selected: [] }, 'github-publish', project);
        expect(publish).toContain('1 more lesson, for example: Reviewing a lockfile change');
        expect(publish).not.toContain('Rehashing comparison files');
        expect(catalogLine(k, { selected: [] }, 'github-implement', project)).toContain(
            '2 more lessons, for example: Reviewing a lockfile change | Rehashing comparison files');
        expect(catalogLine(k, { selected: [] }, 'github-implement', 'github:sample/replacement')).not.toContain('Rehashing comparison files');
    } finally { close(); }
});
