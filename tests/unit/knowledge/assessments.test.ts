import { expect, it } from 'vitest';
import { knowledgeSnapshot } from '../../../server/knowledge/knowledge-snapshot';
import { learningLesson, knowledgeStore } from './knowledge-fixture';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';

it('reports local checked actions without leaking proof, provider or unrelated observations', () => {
    const f = knowledgeStore();
    try {
        const k = f.store.state.knowledge!;
        k.lessons = [learningLesson('local', { checkedStage: 'github-review', checkedProject: 'github:a/b' })];
        const row = { project:'github:a/b', at:'2026-12-10', stage:'github-review', lesson:{scope:'project',id:'local',revision:1},
            result:'confirmed', offered:false, cited:false, source:'private proof' } as ObservedAction;
        k.observedActions = [row,{...row,project:'github:c/d',result:'contradicted'}];
        const view = knowledgeSnapshot('a',k,row.project)!;
        expect(view.lessons[0].assessment).toMatchObject({status:'Independently confirmed',contradictions:0,lastConfirmed:row.at});
        expect(view.checkSummaries).toHaveLength(1);
        expect(JSON.stringify(view)).not.toContain('private proof');
        expect(k.lessons[0].assessment).toBeUndefined();
    } finally { f.close(); }
});
