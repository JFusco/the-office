import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import type { Store } from '../../../server/store/store';
import { coverageInputs } from '../../../server/knowledge/filing-eligibility';
import { evidenceOfGap } from '../../browser/fixtures/lesson-coverage';

export function confirmed(store: Store) {
    const { id: project, repository, target } = store.project;
    const knowledge = store.state.knowledge!;
    for (const lesson of knowledge.lessons) {
        if (lesson.repositoryInstruction?.status !== 'proposed') continue;
        if (!lesson.evidence.length) lesson.evidence.push({ kind: 'finding', ref: 'fixture', url: '', detail: 'A verified failure' });
        lesson.repositoryInstruction.coverage = { ...evidenceOfGap(lesson.revision, lesson.evidence[0].ref),
            project, repository, target, inputs: coverageInputs(knowledge, lesson, checkedProjectKey(store.project)), checkedAt: store.clock.now().toISOString() };
    }
}
