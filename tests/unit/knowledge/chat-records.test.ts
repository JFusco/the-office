import { expect, it } from 'vitest';
import { chatRecords } from '../../../server/knowledge/chat-records';
import { learningLesson, knowledgeStore } from './knowledge-fixture';
it('finds older relevant guidance, distinguishes hypotheses and limits retired material to history', () => {
    const f = knowledgeStore();
    try {
        const k = f.store.state.knowledge!;
        k.lessons = [learningLesson('old',{ statement:'Verify the scanner lock',revision:3 }),
            ...Array.from({length:50},(_,i)=>learningLesson(String(i),{updatedAt:'2026-12-01'})),
            learningLesson('unconfirmed',{tier:'hypothesis',statement:'Verify the scanner lock'}),
            learningLesson('retired',{status:'retired'})];
        const view = chatRecords(k,'scanner lock');
        expect(view.lessons.records[0]).toMatchObject({id:'old',revision:3,tier:'guidance'});
        expect(view.awaitingReview.records[0].tier).toBe('hypothesis');
        expect(view.historical).toBeUndefined();
        expect(chatRecords(k,'What did we do before?').historical?.records[0].status).toBe('retired');
    } finally { f.close(); }
});
