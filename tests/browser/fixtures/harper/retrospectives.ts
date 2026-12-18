import { job, knowledgeStore, result } from '../../../unit/knowledge/knowledge-fixture';
import { runRetrospective, type KnowledgeRunner } from '../../../../server/knowledge/run-retrospective';
import { captureLearning } from '../../../../server/knowledge/learning-events';
import { maintainLearning } from '../../../../server/knowledge/learning-maintenance';
import { completedId } from '../../../../server/knowledge/retrospective-triggers';
import type { KnowledgeContext } from '../../../../server/knowledge/context';
import type { Suggestion, SuggestionSource } from '../../../../server/knowledge/brain-suggestion';
import { examples, type Example } from './suggestions';

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');
const revision = (prefix: string) => prefix.padEnd(40, '0');
const origin = (sample: Pick<Example, 'project' | 'claim' | 'review' | 'revision'>) => ({
    project: slug(sample.project), repository: 'fixture/' + slug(sample.project),
    jobId: sample.claim, review: sample.review, revision: revision(sample.revision),
});

// Neither the preview nor the ordinary review can contact a provider. Each sample owns a temporary Office store.
export function sampleReview(sample: Example) {
    const { project, repository, revision: commit } = origin(sample);
    const fixture = knowledgeStore({ id: project, name: sample.project, repository,
        provider: 'github', repo: 'fixture-repo', target: 'main' }, sample.date + 'T17:00:00Z');
    const { store } = fixture;
    const done = job({ id: sample.claim, requestedAt: store.clock.now().toISOString(), detail: sample.review,
        status: 'completed', stage: 'closeout', pr: 12, mergeCommit: commit, steps: [
            { stage: 'validate', result: result('validate', { commit, summary: sample.check }) },
            { stage: 'closeout', result: result('closeout', { commit }) },
        ] });
    store.state.coordination!.jobs!.push(done);
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'validate', '0', done.steps[0].result, sample.check);
    maintainLearning(store);
    const evidenceId = store.state.knowledge!.pending[0]?.opportunities?.[0]?.evidence[0]?.ref ?? '';
    const { practice, why, check } = sample;
    const source: SuggestionSource = { ...origin(sample), kind: sample.source, evidenceId, claim: { practice, why, check },
        proof: sample.proof && { ...sample.proof, ...origin(sample.proof), evidenceId } };
    store.db.exec('CREATE TABLE preview (id TEXT PRIMARY KEY, item TEXT NOT NULL)');
    const note = { id: 'guide', title: 'Sample practice', path: 'knowledge/guide.md', contentSha256: 'a'.repeat(64) };
    const context: KnowledgeContext = {
        stores: new Map([[store.project.id, store]]),
        brain: {
            snapshot: async () => {
                if (sample.coverage === 'unavailable') throw Error('Offline');
                return 'b'.repeat(40);
            },
            search: async () => sample.coverage === 'gap' ? [] : sample.coverage === 'covered' ? [note] : [note, { ...note, path: 'missing' }],
            read: async (_, path) => {
                if (path === 'missing') throw Error('Missing');
                return { text: sample.practice, contentSha256: note.contentSha256 };
            },
        },
        preview: { source, save: row => {
            store.db.prepare('INSERT INTO preview VALUES (?, ?)').run(row.key, JSON.stringify(row));
        } },
    };
    const proposal = { practice, why, check, evidenceId };
    const runner: KnowledgeRunner = async (prompt, schema) => schema.parse({ summary: 'Reviewed the sample delivery.', lessons: [],
        ...(prompt.includes('brainSuggestion') ? { brainSuggestion: proposal } : {}) });
    const run = (model = runner) => runRetrospective(store, model, store.state.knowledge!.pending[0]?.id ?? completedId(done), context);
    const rows = () => store.db.prepare('SELECT item FROM preview').all().map(row => JSON.parse(String(row.item)) as Suggestion);
    return { ...fixture, context, done, proposal, run, rows };
}

export async function previewRows() {
    const rows: Suggestion[] = [];
    for (const sample of examples) {
        const review = sampleReview(sample);
        try {
            await review.run();
            if (!review.store.state.knowledge!.retrospectives.length) throw Error('Sample review failed');
            rows.push(...review.rows());
        } finally { review.close(); }
    }
    return rows.sort((a, b) => b.date.localeCompare(a.date));
}
