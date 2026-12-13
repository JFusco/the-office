import { expect,it } from 'vitest';
import { selectLessons } from '../../../server/knowledge/lesson-selection';
import { learningLesson, knowledgeStore } from './knowledge-fixture';
it('surfaces the relevant scanner lesson without changing the budget or admitting hypotheses',()=>{
    const f=knowledgeStore();
    try {
        const k=f.store.state.knowledge!, paths=['scripts/source-scan.mjs'];
        k.lessons=[learningLesson('scanner',{paths,statement:'Compare retained scan artifacts.'.padEnd(290,'x')}),
            learningLesson('unverified',{paths,tier:'hypothesis'}), ...Array.from({length:24},(_,i)=>learningLesson(String(i),{createdAt:'2026-12-01',statement:'x'.repeat(270)+i}))];
        const before=selectLessons(f.store,{stage:'github-review'});
        expect(before.omitted.some(l=>l.id==='scanner')).toBe(true);
        const after=selectLessons(f.store,{stage:'github-review',paths});
        expect(after.selected[0].id).toBe('scanner');
        expect(after.selected.some(l=>l.id==='unverified')).toBe(false);
        expect(after.text.length).toBeLessThanOrEqual(4000);
        expect(selectLessons(f.store,{stage:'github-review',topic:'scan artifacts'}).selected[0].id).toBe('scanner');
    } finally { f.close(); }
});
