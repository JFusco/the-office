import { useEffect, useState } from 'react';
import { officeDate } from '../../../../src/contracts/office-time';
import { knowledgeEnter, knowledgeStagger } from '../../../../src/knowledge/presentation';
import { Button, Card, Count, SectionTitle, Select, Tag, fieldLabel, mutedCopy, selectField, summary } from '../../../../src/ui';
import { Brain, Check } from '../../../../src/ui/icons';
import { projects } from './suggestions';
import type { Suggestion } from '../../../../server/knowledge/brain-suggestion';

const ratings = ['Useful', 'Skip'] as const;
type Rating = typeof ratings[number];

export default function BrainSuggestions() {
    const [rows, setRows] = useState<Suggestion[] | null>();
    useEffect(() => {
        const controller = new AbortController();
        fetch('/__fixture/harper', { signal: controller.signal }).then(response => response.ok ? response.json() : null)
            .then(setRows).catch(() => { if (!controller.signal.aborted) setRows(null); });
        return () => controller.abort();
    }, []);
    if (!rows) return <p role="status">{rows === null ? 'Sample reviews unavailable.' : 'Reviewing sample deliveries…'}</p>;
    return <SuggestionList rows={rows}/>;
}

function SuggestionList({ rows }: { rows: Suggestion[] }) {
    const [project, setProject] = useState('');
    const [feedback, setFeedback] = useState(() => new Map(rows.map(row => [row.key, sessionStorage.getItem('harper/' + row.key)])));
    const filtered = rows.filter(row => !project || row.project === project);
    const visible = filtered.filter(row => 'practice' in row);
    const count = (rating: Rating) => visible.filter(row => feedback.get(row.key) === rating).length;
    const covered = filtered.filter(row => row.label === 'covered');
    const held = filtered.filter(row => row.label === 'held');

    function rate(key: string, rating: Rating) {
        const next = feedback.get(key) === rating ? null : rating;
        if (next) sessionStorage.setItem('harper/' + key, next);
        else sessionStorage.removeItem('harper/' + key);
        setFeedback(new Map(feedback).set(key, next));
    }

    return <section className="min-w-0 border-b border-section-rule pb-5" aria-label="Brain suggestions">
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
                <SectionTitle className="mb-1"><Brain size={20}/> Brain suggestions <Count>{visible.length}</Count></SectionTitle>
                <p className={mutedCopy}>Harper’s private preview · Synthetic retrospectives<span className="block">Nothing sent to Brain</span></p>
            </div>
            <label className={fieldLabel + " max-compact:w-full"}>Project
                <Select className={selectField} value={project} onChange={event => setProject(event.target.value)}>
                    <option value="">All projects</option>
                    {projects.map(name => <option key={name}>{name}</option>)}
                </Select>
            </label>
        </div>
        <p className="mt-3 text-12 text-muted" role="status">
            {count('Useful')} useful · {count('Skip')} skipped · {covered.length} already covered · {held.length} held
        </p>
        <div key={project} className={knowledgeStagger}>
            {visible.map(row => <Card key={row.key} as="article" className={knowledgeEnter}>
                <div className="flex flex-wrap items-center gap-2 text-12">
                    <strong>{row.project}</strong>
                    <span className="text-muted">{officeDate(row.date)}</span>
                    <Tag tone={row.observed ? 'passed' : 'working'} className="text-11">{row.label}</Tag>
                </div>
                <div className="space-y-1">
                    <h4 className="text-16 font-heading leading-snug">{row.practice}</h4>
                    <p className="text-14 leading-relaxed text-muted">{row.why}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <details className="min-w-0 flex-1 basis-52 text-13 open:self-start">
                        <summary className={summary}>Evidence and coverage</summary>
                        <div className="mt-2 space-y-2">
                            <p><strong>Check</strong> · {row.check}</p>
                            <p><strong>{row.observed ? 'Observed' : 'Proposed'}</strong> · {row.observed ?? 'This check has not been run.'}</p>
                            <p><strong>Brain</strong> · No matching practice in the completed sample search.</p>
                            <p className={mutedCopy}>Harper retrospective · {row.review} · Sample revision {row.revision}</p>
                        </div>
                    </details>
                    <div className="flex gap-control-gap" role="group" aria-label={'Feedback for ' + row.review}>
                        {ratings.map(rating => {
                            const selected = feedback.get(row.key) === rating;
                            return <Button key={rating} aria-pressed={selected} title={selected ? 'Clear feedback' : undefined} variant={selected ? 'primary' : 'secondary'} onClick={() => rate(row.key, rating)}>
                                {selected && <Check/>}{rating}
                            </Button>;
                        })}
                    </div>
                </div>
            </Card>)}
        </div>
        {!visible.length && <Card>No suggestions to review for {project || 'these projects'}.</Card>}
        {covered.length > 0 && <p className={mutedCopy}>Already covered by Brain · {covered.map(row => row.review).join(', ')}</p>}
        {held.length > 0 && <p className={mutedCopy}>Held until the Brain lookup is complete · {held.map(row => row.review).join(', ')}</p>}
    </section>;
}
