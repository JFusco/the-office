import { expect, test } from 'vitest';
import { mirrorOfficeKnowledge, synchronizeMethods } from '../../../../server/knowledge/office-lessons';
import { selectLessons } from '../../../../server/knowledge/lesson-selection';
import { checkedProjectKey } from '../../../../server/knowledge/lesson-for-project';
import { officeKnowledgeSnapshot, storeKnowledgeSnapshot } from '../../../../server/knowledge/knowledge-snapshot';
import { knowledgePromptStore } from '../../../../server/knowledge/office-state-view';
import { knowledgeMap } from '../../../../server/knowledge/map/projection';
import { knowledgeActivity } from '../../../../server/knowledge/activity';
import { officeSearch } from '../../../../server/knowledge/retrieval';
import { catalogLine } from '../../../../server/knowledge/lookup/catalog-line';
import { referenceVisible } from '../../../../server/knowledge/lookup/reference-scope';
import { assertBriefingScope } from '../../../../server/knowledge/task-briefing';
import { retrospectiveLessons } from '../../../../server/knowledge/retrospective-lessons';
import { wikiRepair } from '../../../../server/knowledge/sharing/methods';
import { committedProofs } from '../../../../server/knowledge/sharing/committed-proof';
import { retireLesson } from '../../../../server/knowledge/lesson-commands';
import type { KnowledgeContext } from '../../../../server/knowledge/context';
import type { Lesson } from '../../../../src/contracts/knowledge';
import { control, repair } from './fixture';
import { learningLesson } from '../knowledge-fixture';

test('a served reference respects a later ordinary stage exclusion and stays available for other stages', () => {
    const { store, local } = repair(75), project = store.project.id;
    const context = { stores: new Map([[project, store]]) } as KnowledgeContext;
    local.lessons = [learningLesson('ordinary', { stages: ['implement'] })];
    const [hit] = officeSearch(context, project, 'ordinary', 5, 'github-implement');
    local.stageExceptions = [{ id: 'ordinary', revision: 1, stage: 'github-implement', project: checkedProjectKey(store.project) }];
    expect(referenceVisible(context, project, hit.reference, 'github-implement')).toBe(false);
    expect(referenceVisible(context, project, hit.reference, 'github-publish')).toBe(true);
    expect(referenceVisible(context, project, hit.reference)).toBe(true);
});

test('a project exception suppresses just this method through every route, including a stale mirror', async () => {
    const a = repair(71), b = repair(72), c = repair(73, { fault: 'local' }), d = repair(74);
    const stores = [a.store, b.store, c.store, d.store], office = control(), stage = wikiRepair.stage;
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    a.local.lessons.push(learningLesson('release', { statement: 'Place this local release marker' }));
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    const project = c.store.project.id, recipient = checkedProjectKey(c.store.project);
    const before = selectLessons(c.store, { stage });
    expect(before.selected).toHaveLength(1);
    expect(selectLessons(c.store, { stage: 'github-review' }).selected).toHaveLength(0);
    const hits = () => officeSearch(context, project, 'derived', 5, stage);
    const reference = hits()[0].reference;
    expect(referenceVisible(context, project, reference, stage)).toBe(true);
    expect(catalogLine(c.local, { selected: [] }, stage, recipient)).toContain('1 more lesson');
    expect(retrospectiveLessons(c.local, 'github', [stage], 10, recipient).activeLessons).toHaveLength(1);
    expect(JSON.stringify(c.local.officeLessons)).not.toContain('local release marker');
    await c.observe();
    expect(c.local.observedActions).toMatchObject([{ corroboration: { failure: 'local' } }]);
    const ledger = office.knowledge();
    const officeView = (f: typeof c) => officeKnowledgeSnapshot(f.store.project.id, ledger, f.local, checkedProjectKey(f.store.project))!;
    expect(officeView(c).lessons).toEqual([]);
    expect(officeView(d).lessons).toMatchObject([{ status: 'active', automatic: {} }]);
    expect(ledger.lessons).toHaveLength(1);
    expect(selectLessons(c.store, { stage }).selected).toEqual([]);
    expect(hits()).toEqual([]);
    expect(catalogLine(c.local, { selected: [] }, stage, recipient)).not.toContain('1 more lesson');
    expect(referenceVisible(context, project, reference, stage)).toBe(false);
    expect(() => assertBriefingScope(context, project, before, stage)).toThrow();
    expect(retrospectiveLessons(c.local, 'github', [stage], 10, recipient).activeLessons).toEqual([]);
    synchronizeMethods(office, stores);
    expect(c.local.officeLessons).toEqual([]);
    expect(selectLessons(d.store, { stage }).selected).toHaveLength(1);
    expect(office.knowledge().lessons).toMatchObject([{ status: 'active' }]);
});

test('equivalent ordinary approvals keep their citations, stage exceptions and human retirements', async () => {
    const a = repair(76), b = repair(77), failed = repair(78, { fault: 'local' }), retired = repair(79);
    const stores = [a.store, b.store, failed.store, retired.store], office = control(), stage = wikiRepair.stage;
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    const approval = learningLesson('approved', {
        when: wikiRepair.when, statement: wikiRepair.statement, check: wikiRepair.check, stages: ['repair'],
        detail: 'Joe reviewed the local workflow.',
        evidence: [{ kind: 'learning', ref: 'original-proof', url: 'https://example.com/original', detail: 'Original evidence' }],
    });
    a.local.lessons.push(structuredClone(approval));
    a.store.save();
    expect(committedProofs(a.store, wikiRepair)).toEqual([]);
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    expect(office.knowledge().lessons).toHaveLength(1);
    const reference = { scope: 'project' as const, id: approval.id, revision: approval.revision };
    expect(selectLessons(a.store, { stage }).selected).toEqual([reference]);
    expect(failed.local.officeLessons).toHaveLength(1);
    failed.local.lessons.push(structuredClone(approval));
    retired.local.lessons.push(structuredClone(approval));
    const project = failed.store.project.id, recipient = checkedProjectKey(failed.store.project);
    const hits = (at: string) => officeSearch(context, project, 'derived', 5, at);
    const [hit] = hits(stage);
    expect(hits(stage)).toHaveLength(1);
    expect(hit).toMatchObject({ reference: { lesson: reference }, citation: approval.evidence[0].url });
    expect(selectLessons(failed.store, { stage }).selected).toEqual([reference]);
    expect(catalogLine(failed.local, { selected: [reference] }, stage, recipient)).not.toContain('more lesson');

    await failed.observe();
    expect(selectLessons(failed.store, { stage }).selected).toEqual([]);
    expect(hits(stage)).toEqual([]);
    expect(catalogLine(failed.local, { selected: [] }, stage, recipient)).not.toContain('more lesson');
    expect(referenceVisible(context, project, hit.reference, stage)).toBe(false);
    const otherStage = 'github-repair';
    expect(selectLessons(failed.store, { stage: otherStage }).selected).toEqual([reference]);
    expect(hits(otherStage)).toEqual([hit]);
    expect(referenceVisible(context, project, hit.reference, otherStage)).toBe(true);
    expect(catalogLine(failed.local, { selected: [] }, otherStage, recipient)).toContain('1 more lesson');
    expect(failed.local.lessons[0]).toEqual(approval);

    retireLesson(retired.store, approval.id);
    await retired.observe();
    expect(selectLessons(retired.store, { stage }).selected).toEqual([]);
    expect(committedProofs(retired.store, wikiRepair)).toEqual([]);
    expect(retired.local.lessons[0]).toMatchObject({ id: approval.id, status: 'retired', retiredBy: 'human' });
    expect(retired.local.lessonHistory?.[0]).toEqual(approval);
});

test.each([{ stages: ['any'] }, { stages: ['repair', 'review'] }] satisfies Pick<Lesson, 'stages'>[])(
    'a broad project approval takes precedence and its human retirement stays local ($stages)', async ({ stages }) => {
        const a = repair(84), b = repair(85), recipient = repair(86), neighbor = repair(87);
        const { store, local } = recipient, stores = [a.store, b.store, store, neighbor.store], office = control();
        const { when, statement, check, stage } = wikiRepair;
        const approval = learningLesson('broad-approval', { when, statement, check, stages,
            evidence: [{ kind: 'learning', ref: 'approved', url: 'https://example.com/prior', detail: 'Original approval' }] });
        local.lessons.push(approval);
        const context = { stores: new Map(stores.map(s => [s.project.id, s])) } as KnowledgeContext;
        const hits = () => officeSearch(context, store.project.id, 'derived', 5, stage);
        await a.observe();
        await b.observe();
        synchronizeMethods(office, stores);
        const reference = { scope: 'project', id: approval.id, revision: approval.revision };
        expect(selectLessons(store, { stage }).selected).toEqual([reference]);
        expect(hits()).toMatchObject([{ reference: { lesson: reference }, citation: approval.evidence[0].url }]);
        retireLesson(store, approval.id);
        synchronizeMethods(office, stores);
        expect(selectLessons(store, { stage }).selected).toEqual([]);
        expect(hits()).toEqual([]);
        expect(selectLessons(neighbor.store, { stage }).selected).toMatchObject([{ scope: 'office' }]);
    });

test('a shared failure withholds an equivalent ordinary approval only at the contradicted stage', async () => {
    const a = repair(90), b = repair(91), broken = repair(92, { fault: 'shared' }), recipient = repair(93);
    const { store, local } = recipient, office = control(), stores = [a.store, b.store, broken.store, store];
    const context = { stores: new Map(stores.map(entry => [entry.project.id, entry])) } as KnowledgeContext;
    const project = store.project.id, key = checkedProjectKey(store.project), stage = wikiRepair.stage;
    const approval = learningLesson('reviewed', {
        when: wikiRepair.when, statement: wikiRepair.statement, check: wikiRepair.check, stages: ['repair'], revision: 3,
        evidence: [{ kind: 'learning', ref: 'manual', url: 'https://example.com/proof', detail: 'Original review' }],
    });
    local.lessons.push(structuredClone(approval));
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    const supplied = selectLessons(store, { stage });
    const [hit] = officeSearch(context, project, 'derived', 5, stage);
    expect(hit.citation).toBe(approval.evidence[0].url);
    expect(supplied.selected).toEqual([{ id: approval.id, scope: 'project', revision: approval.revision }]);
    expect(() => assertBriefingScope(context, project, supplied, stage)).not.toThrow();
    await broken.observe();
    synchronizeMethods(office, stores);
    expect(selectLessons(store, { stage }).selected).toEqual([]);
    expect(officeSearch(context, project, 'derived', 5, stage)).toEqual([]);
    expect(referenceVisible(context, project, hit.reference, stage)).toBe(false);
    expect(catalogLine(local, { selected: [] }, stage, key)).not.toContain('more lesson');
    expect(retrospectiveLessons(local, 'github', [stage], 10, key).activeLessons).toEqual([]);
    expect(() => assertBriefingScope(context, project, supplied, stage)).toThrow();
    const unaffected = 'github-repair';
    expect(selectLessons(store, { stage: unaffected }).selected).toEqual(supplied.selected);
    expect(officeSearch(context, project, 'derived', 5, unaffected)).toEqual([hit]);
    expect(referenceVisible(context, project, hit.reference, unaffected)).toBe(true);
    expect(catalogLine(local, { selected: [] }, unaffected, key)).toContain('1 more lesson');
    expect(retrospectiveLessons(local, 'github', [unaffected], 10, key).activeLessons).toMatchObject(supplied.selected);
    expect(() => assertBriefingScope(context, project, supplied, unaffected)).not.toThrow();
    expect(local.lessons).toEqual([approval]);
});

const sharedExclusions: Pick<Lesson, 'scope' | 'stages'>[] = [
    { scope: 'office', stages: ['repair'] },
    { scope: 'office', stages: ['any'] },
    { scope: 'project', stages: ['any'] },
    { scope: 'office', stages: ['repair', 'review'] },
    { scope: 'project', stages: ['repair', 'review'] },
];
test.each(sharedExclusions)('shared suspension withholds ordinary $scope advice for $stages only at the checked stage', ({ scope, stages }) => {
    const { store, local } = repair(94), project = store.project.id, { when, statement, check, stage } = wikiRepair;
    const context = { stores: new Map([[project, store]]) } as KnowledgeContext;
    const approval = learningLesson('approved', { scope, stages, when, statement, check, originProjectId: project,
        evidence: [{ kind: 'learning', ref: 'approval', url: 'https://example.com/approval', detail: 'Approval evidence' }] });
    if (scope === 'office') local.officeLessons = [approval];
    else local.lessons.push(approval);
    const before = selectLessons(store, { stage }), hits = (at: string) => officeSearch(context, project, 'derived', 5, at);
    expect(before.selected).toEqual([{ scope, id: approval.id, revision: approval.revision }]);
    const original = hits(stage);
    expect(original).toMatchObject([{ citation: approval.evidence[0].url }]);
    local.suspendedMethods = [wikiRepair.registered.family + '@' + wikiRepair.registered.version];
    expect(selectLessons(store, { stage }).selected).toEqual([]);
    expect(hits(stage)).toEqual([]);
    expect(() => assertBriefingScope(context, project, before, stage)).toThrow();
    const otherStage = 'github-repair';
    expect(selectLessons(store, { stage: otherStage }).selected).toEqual(before.selected);
    expect(hits(otherStage)).toEqual(original);
    expect(() => assertBriefingScope(context, project, before, otherStage)).not.toThrow();
});

test('an ordinary Office approval respects a local failure only in the affected repository and stage', async () => {
    const failed = repair(95, { fault: 'local' }), other = repair(96), office = control();
    const stores = [failed.store, other.store], project = failed.store.project.id, { when, statement, check, stage } = wikiRepair;
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    const approval = learningLesson('office-approved', { scope: 'office', when, statement, check, stages: ['repair'] });
    office.updateKnowledge(knowledge => knowledge.lessons.push(approval));
    mirrorOfficeKnowledge(office, stores);
    const before = selectLessons(failed.store, { stage });
    expect(before.selected).toEqual([{ scope: 'office', id: approval.id, revision: approval.revision }]);
    await failed.observe();
    const hits = (at: string) => officeSearch(context, project, 'derived', 5, at);
    for (const refresh of [false, true]) {
        if (refresh) mirrorOfficeKnowledge(office, stores);
        expect(selectLessons(failed.store, { stage }).selected).toEqual([]);
        expect(hits(stage)).toEqual([]);
        expect(() => assertBriefingScope(context, project, before, stage)).toThrow();
        expect(selectLessons(failed.store, { stage: 'github-repair' }).selected).toEqual(before.selected);
        expect(hits('github-repair')).toMatchObject([{ reference: { lesson: before.selected[0] } }]);
        expect(() => assertBriefingScope(context, project, before, 'github-repair')).not.toThrow();
        expect(selectLessons(other.store, { stage }).selected).toEqual(before.selected);
        expect(failed.local.officeLessons).toHaveLength(1);
    }
    expect(office.knowledge().lessons).toEqual([approval]);
    failed.store.project.repository += '-replacement';
    expect(selectLessons(failed.store, { stage }).selected).toEqual(before.selected);
});

test('a changed repository inherits neither the old local decision nor the old project binding', async () => {
    const a = repair(80), b = repair(81), blocked = repair(82, { fault: 'local' });
    const office = control(), stores = [a.store, b.store, blocked.store], stage = wikiRepair.stage;
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    for (const f of [a, b, blocked]) await f.observe();
    synchronizeMethods(office, stores);
    expect(selectLessons(a.store, { stage }).selected).toMatchObject([{ scope: 'project' }]);
    expect(selectLessons(blocked.store, { stage }).selected).toEqual([]);
    const original = structuredClone(a.local.lessons);
    for (const f of [a, blocked]) f.store.project.repository += '-replacement';
    synchronizeMethods(office, stores);
    for (const f of [a, blocked]) {
        const { selected } = selectLessons(f.store, { stage });
        expect(selected).toMatchObject([{ scope: 'office' }]);
        const [mirror] = f.local.officeLessons!;
        expect(mirror).not.toHaveProperty('checkedProject');
        const project = f.store.project.id;
        const snapshot = storeKnowledgeSnapshot(project, f.store)!;
        const [old] = f.local.lessons;
        expect(old.checkedProject).not.toBe(checkedProjectKey(f.store.project));
        expect(snapshot.lessons).toEqual([]);
        expect(knowledgePromptStore(f.store).state.knowledge?.lessons).toEqual([]);
        expect(knowledgeMap(context, project).nodes.some(node => node.id === 'lesson:project:' + old.id)).toBe(false);
        expect(snapshot.officeLessons).toMatchObject(selected);
        expect(snapshot).not.toHaveProperty('observedActions');
        expect(snapshot).not.toHaveProperty('wikiCandidates');
        expect(knowledgePromptStore(f.store).state.knowledge?.officeLessons).toMatchObject(selected);
        expect(knowledgeMap(context, project).nodes.some(node => node.id === 'lesson:office:' + mirror.id)).toBe(true);
        expect(knowledgeActivity(context, project).events.some(event => event.id === 'lesson:' + mirror.id)).toBe(true);
        f.local.suspendedMethods = [wikiRepair.registered.family];
        expect(storeKnowledgeSnapshot(project, f.store)?.officeLessons).toEqual([]);
        f.local.suspendedMethods = [];
        mirror.checkedProject = f.local.lessons[0].checkedProject;
        expect(selectLessons(f.store, { stage }).selected).toEqual([]);
        expect(committedProofs(f.store, wikiRepair)).toEqual([]);
    }
    expect(a.local.lessons).toEqual(original);
});

test.each(sharedExclusions.filter(row => row.scope === 'project'))(
    'a local contradiction withholds $stages project advice only at the checked stage', async ({ stages }) => {
        const f = repair(97, { fault: 'local' }), project = f.store.project.id;
        const { when, statement, check, stage } = wikiRepair;
        const context = { stores: new Map([[project, f.store]]) } as KnowledgeContext;
        const approval = learningLesson('local-review', { when, statement, check, stages,
            evidence: [{ kind: 'learning', ref: 'prior', url: 'https://example.com/prior', detail: 'Original approval' }] });
        const recipient = checkedProjectKey(f.store.project);
        const retired = learningLesson('checked-retired', { when, statement, check, stages: ['repair'], status: 'retired',
            retiredBy: 'human', checkedMethod: wikiRepair.registered, checkedStage: stage, checkedProject: recipient });
        f.local.lessons.push(structuredClone(approval), structuredClone(retired));
        const before = selectLessons(f.store, { stage });
        const hits = (at: string) => officeSearch(context, project, 'derived', 5, at);
        expect(before.selected).toEqual([{ scope: 'project', id: approval.id, revision: approval.revision }]);
        expect(hits(stage)).toMatchObject([{ citation: approval.evidence[0].url }]);
        await f.observe();
        expect(f.local.observedActions).toMatchObject([{ result: 'contradicted', lesson: { id: retired.id } }]);
        expect(selectLessons(f.store, { stage }).selected).toEqual([]);
        expect(hits(stage)).toEqual([]);
        expect(catalogLine(f.local, { selected: [] }, stage, recipient)).not.toContain('more lesson');
        expect(retrospectiveLessons(f.local, 'github', [stage], 10, recipient).activeLessons).toEqual([]);
        expect(() => assertBriefingScope(context, project, before, stage)).toThrow();
        expect(selectLessons(f.store, { stage: 'github-repair' }).selected).toEqual(before.selected);
        expect(hits('github-repair')).toMatchObject([{ citation: approval.evidence[0].url }]);
        expect(f.local.lessons).toEqual([approval, retired]);
    });
