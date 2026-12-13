import type { Lesson } from '../../src/shared';

/** Only the project suggestion shown for review travels. Private votes and Joe's notes stay in the Office. */
export function proposalIssue(lesson:Lesson, marker:string) {
    const quoted = (text:string) => text.split(/\r?\n/).map(line=>'> '+line).join('\n');
    return [
        '## Proposed change', quoted(lesson.statement),
        '## Context',quoted(lesson.when),quoted(lesson.detail),
        ...(lesson.paths.length ? ['## Relevant paths',quoted(lesson.paths.join('\n'))] : []),
        '## Acceptance criteria',quoted(lesson.check),
        'Confirm the current behavior and verify the change through normal project review.',
        'Project proposal from the Office Review Table, filed through Harper after owner approval.',marker,
    ].join('\n\n');
}
