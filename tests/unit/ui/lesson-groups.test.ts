import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { officeTime } from '../../../src/contracts/office-time';
import { lessonKey, groupRecords, matchingSources, summarize } from '../../../src/knowledge/lesson-groups';
import { LessonGroup, RelatedLessons } from '../../../src/knowledge/LessonGroup';
import { learningLesson } from '../knowledge/knowledge-fixture';

test('identical actions fold while path, stage, scope, prerequisite, instruction and check differences survive', () => {
    const source = learningLesson('a', { statement: 'Run case A', paths: ['x', 'y'] });
    const lessons = [source, { ...source, id: 'b', paths: ['y', 'x'], revision: 2 },
        { ...source, id: 'c', paths: ['z'] }, { ...source, id: 'd', stages: ['repair' as const] },
        { ...source, id: 'e', scope: 'office' as const }, { ...source, id: 'f', when: 'After sign-off' },
        { ...source, id: 'g', statement: 'Run case a' }, { ...source, id: 'h', check: 'Verify the owner' }];
    const groups = summarize(groupRecords(lessons, lessonKey));
    expect(groups).toHaveLength(7);
    expect(groups[0].related.map(l => l.id)).toEqual(['b']);
    expect(matchingSources(lessons, source)).toEqual([source, lessons[1]]);
    expect(matchingSources(lessons, { ...source, revision: 3 })).toEqual([]);
    expect(matchingSources([{ ...source, status: 'retired' }, ...lessons.slice(1)], source)).toEqual([]);
});

test('Library expands both source revisions with their dates and citations', () => {
    const lessons = [1, 2].map(revision => learningLesson('source' + revision, {
        statement: 'Look for the saved file', revision, createdAt: `2026-10-0${revision}T12:00:00Z`,
        evidence: [{ kind: 'job', ref: 'proof' + revision, url: 'https://example.invalid/' + revision, detail: 'Proof ' + revision }],
    }));
    const render = (sources = lessons, hit = lessons[0]) =>
        renderToStaticMarkup(createElement(RelatedLessons, { sources: matchingSources(sources, hit) }));
    const html = render();
    expect(html).toContain('Related lessons (2)');
    expect(html.match(/<article\b/g)).toHaveLength(2);
    for (const source of lessons) {
        expect(html.split('revision ' + source.revision)).toHaveLength(2);
        expect(html.split(officeTime(source.createdAt))).toHaveLength(2);
        expect(html.split(source.evidence[0].url)).toHaveLength(2);
    }
    expect(render(lessons, { ...lessons[0], revision: 3 })).toBe('');
    expect(render([lessons[0]])).toBe('');
});

test('a collapsed group expands to each source revision, citation and individual control', () => {
    const lessons = [1, 2].map(revision => learningLesson('source' + revision, {
        statement: 'Look for the saved file', revision,
        evidence: [{ kind: 'job', ref: 'proof' + revision, url: 'https://example.invalid/' + revision, detail: 'Proof ' + revision }],
    }));
    const [lesson] = summarize(groupRecords(lessons, lessonKey));
    const html = renderToStaticMarkup(createElement(LessonGroup, { lesson, actions: source => 'Retire ' + source.id }));
    expect(html).toMatch(/<details.*<summary.*Related lessons \(1\).*Retire source2.*<\/details>/);
    for (const source of lessons) {
        expect(html).toContain('Retire ' + source.id);
        expect(html).toContain('revision ' + source.revision);
        expect(html).toContain(source.evidence[0].url);
    }
});
