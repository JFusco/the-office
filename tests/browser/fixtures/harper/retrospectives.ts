import { job, knowledgeStore, result } from '../../../unit/knowledge/knowledge-fixture';
import { runRetrospective, type KnowledgeRunner } from '../../../../server/knowledge/run-retrospective';
import { captureLearning } from '../../../../server/knowledge/learning-events';
import { maintainLearning } from '../../../../server/knowledge/learning-maintenance';
import { completedId } from '../../../../server/knowledge/retrospective-triggers';
import type { KnowledgeContext } from '../../../../server/knowledge/context';
import { learningDigest } from '../../../../server/knowledge/digest';
import { previewStore } from '../../../../server/knowledge/preview-store';
import { examples, type Example } from './suggestions';

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');
const revision = (prefix: string) => prefix.padEnd(40, '0');
const origin = (sample: Pick<Example, 'project' | 'claim' | 'review' | 'revision'>) => ({
    project: slug(sample.project), repository: 'JFusco/' + slug(sample.project),
    jobId: sample.claim, review: sample.review, revision: revision(sample.revision),
});

// Neither the preview nor the ordinary review can contact a provider. Each sample owns a temporary Office store.
export function sampleReview(sample: Example, existing?: ReturnType<typeof knowledgeStore>) {
    const { project, repository, revision: commit } = origin(sample);
    const fixture = existing ?? knowledgeStore({ id: project, name: sample.project, repository,
        provider: 'github', repo: 'fixture-repo', target: 'main' }, sample.date + 'T17:00:00Z');
    const { store } = fixture;
    fixture.advance(Date.parse(sample.date + 'T17:00:00Z') - store.clock.now().getTime());
    const records = previewStore(store);
    if (!existing) records.apply({ action: 'configure-brain-suggestions', enabled: true });
    const candidate = (commit.startsWith('f') ? 'e' : 'f') + commit.slice(1);
    const summary = sample.when + ' ' + sample.check;
    const done = job({ head: candidate, id: sample.claim, requestedAt: store.clock.now().toISOString(), detail: sample.review,
        status: 'completed', stage: 'closeout', pr: 12 + store.state.coordination!.jobs!.length, mergeCommit: commit, steps: [
            { stage: 'validate', result: result('validate', { commit: candidate, summary, evidence: [
                { kind: 'checks', id: 'check', commit: candidate, summary, path: 'checks', url: '', environment: 'sample', observedAt: sample.date },
            ] }) },
            { stage: 'closeout', result: result('closeout', { commit }) },
        ] });
    store.state.coordination!.jobs!.push(done);
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'validate', '1', done.steps[0].result, summary);
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'closeout', '2', done.steps[1].result, done.steps[1].result.summary, 'work', true);
    maintainLearning(store);
    const evidenceId = store.state.knowledge!.pending[0]?.opportunities?.[0]?.evidence[0]?.ref ?? '';
    const { practice, when, why, check } = sample;
    const source = { ...origin(sample), kind: sample.source, evidenceId, candidate,
        proof: sample.proof && { ...sample.proof, ...origin(sample.proof), evidenceId,
            claimDigest: learningDigest({ practice, when, why, check }) } };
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
        preview: { source, store: records },
    };
    const proposal = { practice, when, why, check, evidenceId };
    const runner: KnowledgeRunner = async (prompt, schema) => schema.parse({ summary: 'Reviewed the sample delivery.', lessons: [],
        ...(prompt.includes('brainSuggestion') ? { brainSuggestion: proposal } : {}) });
    const run = (model = runner) => runRetrospective(store, model, store.state.knowledge!.pending[0]?.id ?? completedId(done), context);
    return { ...fixture, context, done, proposal, run, records, rows: records.rows };
}

// Use one disposable Office database per project, including when a project has multiple deliveries.
export async function previewOffice() {
    const projects = new Map<string, ReturnType<typeof sampleReview>>();
    const close = () => projects.forEach(review => review.close());
    try {
        for (const sample of [...examples].reverse()) {
            const review = sampleReview(sample, projects.get(slug(sample.project)));
            projects.set(review.store.project.id, review);
            await review.run();
            if (!review.store.state.knowledge!.retrospectives.some(item => item.jobId === review.done.id)) throw Error('Sample review failed');
        }
        const stores = [...projects.values()].map(review => review.records);
        for (const store of stores) store.apply({ action: 'configure-brain-suggestions', enabled: false });
        return { close, stores: new Map([...projects].map(([id, review]) => [id, review.store])) };
    } catch (error) { close(); throw error; }
}
