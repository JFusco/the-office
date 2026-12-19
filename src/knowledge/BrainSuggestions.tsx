import { useEffect, useState } from 'react';
import { officeTime } from '../contracts/office-time';
import { knowledgeEnter, knowledgeStagger } from './presentation';
import { Button, Card, CheckField, Count, SectionTitle, Select, Tag, fieldLabel, mutedCopy, selectField, summary } from '../ui';
import { Brain, Check, GitPullRequest } from '../ui/icons';
import { saveProjectSetting } from '../office/settings/useProjectSetting';
import type { suggestionPage } from '../../server/knowledge/preview-store';

type Page = ReturnType<typeof suggestionPage>;
const ratings = ['Useful', 'Skip'] as const;

export default function BrainSuggestions() {
    const [data, setData] = useState<Page>();
    const [project, setProject] = useState('');
    const [offset, setOffset] = useState(0);
    const [pending, setPending] = useState(true);
    const [error, setError] = useState('');
    const [revision, setRevision] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setPending(true);
        setError('');
        fetch('/api/knowledge/brain-suggestions?' + new URLSearchParams({ project, offset: String(offset) }), { signal: controller.signal })
            .then(async response => {
                if (!response.ok) throw Error();
                const result = await response.json();
                if (!controller.signal.aborted) setData(result);
            }).catch(() => { if (!controller.signal.aborted) { setData(undefined); setError('Could not load suggestions.'); } })
            .finally(() => { if (!controller.signal.aborted) setPending(false); });
        return () => controller.abort();
    }, [project, offset, revision]);

    async function save(id: string, action: string, payload: object) {
        setPending(true);
        try {
            await saveProjectSetting(fetch, id, action, payload);
            setRevision(count => count + 1);
        } catch { setError('Could not save. Try again.'); setPending(false); }
    }

    if (!data) return error ? <p role="alert">{error} <Button onClick={() => setRevision(count => count + 1)}>Retry</Button></p>
        : <p role="status">Loading private suggestions…</p>;
    const selected = data.projects.find(item => item.id === project);
    return <section className="min-w-0 border-b border-section-rule pb-5" aria-label="Brain suggestions">
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
                <SectionTitle className="mb-1"><Brain size={20}/> Brain suggestions <Count>{data.total}</Count></SectionTitle>
                <p className={mutedCopy}>Harper’s private preview{import.meta.env.MODE === 'harper-preview' && ' · Synthetic retrospectives'}<span className="block">Nothing sent to Brain</span></p>
            </div>
            <label className={fieldLabel + " max-compact:w-full"}>Project
                <Select className={selectField} value={project} disabled={pending} onChange={event => { setOffset(0); setProject(event.target.value); }}>
                    <option value="">All projects</option>
                    {data.projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                </Select>
            </label>
        </div>
        {selected && <div className="mt-3">
            <CheckField checked={selected.enabled} disabled={pending} onChange={event => void save(selected.id, 'configure-brain-suggestions', { enabled: event.target.checked })}>
                Preview future suggestions for {selected.name}
            </CheckField>
        </div>}
        <p className="mt-3 text-12 text-muted" role="status">
            {data.useful} useful · {data.skipped} skipped · {data.covered} already covered · {data.held} held
        </p>
        <details className="text-12 text-muted">
            <summary className={summary}>Delivery counts</summary>
            <p>{data.eligible} eligible · {data.total} suggestions · {data.duplicates} duplicates · {data.excluded} excluded · {data.none} without a suggestion</p>
        </details>
        {error && <p role="alert">{error}</p>}
        <div key={project + offset} className={knowledgeStagger} aria-busy={pending}>
            {data.rows.map(row => <Card key={row.key} as="article" className={knowledgeEnter}>
                <div className="flex flex-wrap items-center gap-2 text-12">
                    <strong>{row.project}</strong>
                    <span className="text-muted">{officeTime(row.date, 'day')}</span>
                    <Tag tone={row.observed ? 'passed' : 'working'} className="text-11">{row.label}</Tag>
                </div>
                <div className="space-y-1">
                    <h4 className="text-16 font-heading leading-snug">{row.practice}</h4>
                    <p className="text-14 leading-relaxed text-muted">{row.why}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <details className="peer min-w-0 flex-1 basis-52 text-13 open:basis-full">
                        <summary className={summary}>Evidence and coverage</summary>
                        <div className="mt-3 grid grid-cols-2 gap-3 max-compact:grid-cols-1">
                            <dl className="space-y-3 rounded-7 border border-card-line bg-paper p-3">
                                <div>
                                    <dt className="font-heading">When to use it</dt>
                                    <dd className="mt-1 leading-relaxed text-muted">{row.when}</dd>
                                </div>
                                <div>
                                    <dt className="font-heading">How to check</dt>
                                    <dd className="mt-1 leading-relaxed text-muted">{row.check}</dd>
                                </div>
                            </dl>
                            <dl className="space-y-3 rounded-7 border border-card-line bg-paper p-3">
                                <div>
                                    <dt className="font-heading">{row.observed ? 'Observed on the merge' : 'Verification'}</dt>
                                    <dd className="mt-1 leading-relaxed text-muted">{row.observed ?? 'No independent result on the merged revision.'}</dd>
                                </div>
                                <div>
                                    <dt className="font-heading">Brain coverage</dt>
                                    <dd className="mt-1 leading-relaxed text-muted">No matching practice in the completed Brain search.</dd>
                                </div>
                            </dl>
                        </div>
                    </details>
                    <p className={mutedCopy + ' hidden items-center gap-2 peer-open:flex'}><GitPullRequest size={14}/> PR #{row.pr} · Validation {row.candidate.slice(0, 7)} · Merge {row.revision.slice(0, 7)}</p>
                    <div className="flex gap-control-gap" role="group" aria-label={'Feedback for ' + row.practice}>
                        {ratings.map(rating => {
                            const rated = row.rating === rating;
                            return <Button key={rating} aria-pressed={rated} title={rated ? 'Clear feedback' : undefined} variant={rated ? 'primary' : 'secondary'} disabled={pending} onClick={() => void save(row.projectId, 'rate-brain-suggestion', { key: row.key, rating: rated ? null : rating })}>
                                {rated && <Check/>}{rating}
                            </Button>;
                        })}
                    </div>
                </div>
            </Card>)}
        </div>
        {!data.total && <Card>No suggestions to review for {selected?.name || 'these projects'}.</Card>}
        {data.covered > 0 && <p className={mutedCopy}>Already covered by Brain · {data.covered}</p>}
        {data.held > 0 && <p className={mutedCopy}>Held until the Brain lookup is complete · {data.held}</p>}
        {data.total > 20 && <div className="flex gap-control-gap">
            <Button disabled={pending || !offset} onClick={() => setOffset(offset - 20)}>Previous</Button>
            <Button disabled={pending || offset + 20 >= data.total} onClick={() => setOffset(offset + 20)}>Next</Button>
        </div>}
    </section>;
}
