import { KnowledgeMotion, KnowledgeReveal } from '../KnowledgeReveal';
import { useEffect, useMemo, useState } from 'react';
import { Button, CheckField, cx, Select, selectField, inputField, fieldLabel, interactive } from '../../ui';
import type { KnowledgeMap, KnowledgeNode } from '../../contracts/knowledge-views';
import { useKnowledgeView } from '../useKnowledgeView';
import { Constellation } from './Constellation';
import { displayScene, initialSelection, type MapSelection, selectRecord } from './display-scene';
import { segmentedRingLayout } from './layout';
import { MapNodePanel } from './MapNodePanel';
import { MapBrowser } from './MapBrowser';
import { knowledgeEnter } from '../presentation';
import { buttonClasses } from '../../ui/button-styles';

const mapTheme = 'text-map-ink [--color-drawer:var(--color-map-panel)] [--color-paper:var(--color-map-panel)] [--color-ink:var(--color-map-ink)] [--color-muted:var(--color-map-muted)] [--color-secondary:var(--color-map-panel)] [--color-secondary-hover:var(--color-map-hover)] [--color-secondary-line:var(--color-map-line)] [--color-control-hover-line:var(--color-map-accent)] [--color-roster-hover:var(--color-map-hover)] [--color-field-line:var(--color-map-hairline)] [--color-field-hover:var(--color-map-accent)] [--color-focus:var(--color-map-accent)] [--color-link:var(--color-map-accent)] [--color-select-chevron:var(--color-map-muted)] [--color-drawer-line:var(--color-map-line)] [--color-drawer-rule:var(--color-map-line)] [--color-section-rule:var(--color-map-line)] [--color-tag:var(--color-map-panel)] [--color-tag-line:var(--color-map-line)] [--color-tag-ink:var(--color-map-muted)]';

/** A reset keeps what the viewer chose to show. */
const keep = (prior: MapSelection): MapSelection => ({ ...initialSelection, filter: prior.filter, activity: prior.activity, technical: prior.technical });
const filterNames = { all: 'All shown knowledge', lesson: 'Lessons', technical: 'Brain notes', assignment: 'Employee activity', employee:'Employees', specialty:'Specialties', memory:'Memories', investigation:'Investigations', meeting:'Meetings', proposal:'Proposals', decision:'Decisions', outcome:'Outcomes' } as const;

export function MapView({ project, initialNode = '', onRecord, reduced = true }: { project: string; initialNode?: string; onRecord?:(record:import('../../scene/OfficeScene').Selection)=>void; reduced?: boolean }) {
    const [scope, setScope] = useState('project'), [selection, setSelection] = useState<MapSelection>({...initialSelection,selected:initialNode}), [highlight, setHighlight] = useState('');
    const [page,setPage] = useState({id:'',offset:0});
    const offset = page.id === selection.selected ? page.offset : 0;
    const focus = selection.selected && /^(employee|memory|meeting|specialty|investigation|decision|proposal|outcome|assignment|lesson|technical):/.test(selection.selected)
        ? `&focus=${encodeURIComponent(selection.selected)}&offset=${offset}` : '';
    const { data:loaded, error, refresh, refreshing } = useKnowledgeView<KnowledgeMap>(project, `map?scope=${scope}${focus}`);
    const [last,setLast] = useState<{project:string;scope:string;map:KnowledgeMap}>();
    useEffect(()=>{ if (loaded) setLast({project,scope,map:loaded}); },[loaded,project,scope]);
    const data = loaded ?? (!error && last?.project===project && last.scope===scope ? last.map : null);
    const layout = useMemo(() => data && segmentedRingLayout(data.nodes), [data]);
    const view = useMemo(() => data && layout ? displayScene(data, selection, layout) : null, [data, selection, layout]);
    const selectNode = (node: KnowledgeNode) => { setPage({id:node.id,offset:0}); setHighlight(''); setSelection(prior => selectRecord(prior, node)); };
    const selectGroup = (group: string) => { setHighlight(''); setSelection(prior => ({ ...prior, group, selected: '', query: '', page: 0 })); };
    return <section aria-labelledby="brain-graph-heading">
        <h2 id="brain-graph-heading" className="sr-only">Brain</h2>
        <div className="flex flex-wrap items-center gap-control-gap">
            <label className="min-w-44 flex-1"><span className="sr-only">Find a node</span><input className={inputField} placeholder="Find a node…" value={selection.query} onChange={event => setSelection(prior => ({ ...prior, query: event.target.value, selected: '', group: '', page: 0 }))}/></label>
            <details className="relative" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }} onKeyDown={event => { if (event.key === 'Escape' && event.currentTarget.open) { event.preventDefault(); event.stopPropagation(); event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus(); } }}>
                <summary className={cx(buttonClasses(),interactive,'list-none [&::-webkit-details-marker]:hidden')}>View options</summary>
                <div className="absolute right-0 top-full z-20 mt-2 grid w-80 max-w-[calc(100vw-4rem)] gap-4 rounded-4 border border-secondary-line bg-paper p-card-padding shadow-button">
                    <label className={fieldLabel}><span>View scope</span><Select className={selectField} value={scope} onChange={event => { setSelection(keep); setScope(event.target.value); }}><option value="project">This project and Office-wide lessons</option><option value="global">Global · approved Office-wide lessons</option></Select></label>
                    <label className={fieldLabel}><span>Show</span><Select className={selectField} value={selection.filter} onChange={event => setSelection({ ...keep(selection), filter: event.target.value as MapSelection['filter'] })}>{Object.entries(filterNames).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</Select></label>
                </div>
            </details>
            <Button onClick={() => { setSelection(keep); refresh(); }}>Refresh Brain</Button>
        </div>
        <div className="my-3 flex flex-wrap gap-x-section-gap gap-y-control-gap"><CheckField className="w-fit" checked={selection.activity} onChange={event => setSelection(prior => ({ ...keep(prior), activity: event.target.checked }))}>Include employee activity</CheckField>
        <CheckField className="w-fit" checked={selection.technical} onChange={event => setSelection(prior => ({ ...keep(prior), technical: event.target.checked }))}>Include Brain notes (external, read-only)</CheckField></div>
        {data && selection.activity && <nav aria-label="Explore employees" className="mb-3 flex flex-wrap items-center gap-2">
            {data.nodes.filter(n=>n.kind==='employee').map(n=><Button key={n.id} aria-pressed={n.id===selection.selected} onClick={()=>selectNode(n)}>{n.title}</Button>)}
        </nav>}
        <KnowledgeMotion.Provider value={reduced}><KnowledgeReveal ready={!!data||!!error} label="Loading connections…">
        {data && view && <>
            <div className={cx(mapTheme,"grid grid-cols-[minmax(0,1fr)_300px] overflow-hidden rounded-4 border border-map-line bg-map-surface max-tablet:grid-cols-1")} data-brain-map-frame><div className="relative min-w-0">
                <div aria-hidden className="pointer-events-none flex h-map-hud items-start justify-between gap-4 border-b border-map-line/50 bg-map-surface px-card-padding py-3 font-mono text-9 uppercase tracking-label text-map-muted">
                    <div><strong className="block text-11 font-medium tracking-wide text-map-ink">Office Brain</strong><span>{data.nodes.length} records · {data.edges.length} saved links</span></div>
                    <span>{scope === 'global' ? 'Global scope' : project} / scoped</span>
                </div>
                <Constellation data={view.scene} reduced={reduced} focusId={view.selected?.id} highlightId={highlight} onSelect={selectNode} onReset={() => { setHighlight(''); setSelection(keep); }}/>
                </div><aside className="min-w-0 max-h-brain-map-frame overflow-y-auto border-l border-secondary-line bg-map-panel p-card-padding max-tablet:max-h-none max-tablet:border-l-0 max-tablet:border-t" data-brain-list-frame>
                    {(view.group || view.selected) && <nav aria-label="Brain location" className="mb-3 flex flex-wrap items-center gap-2 text-12">{view.group && <Button onClick={() => selectGroup(view.group!.id)}>{view.group.title}</Button>}{view.selected && <span>{view.selected.title}</span>}</nav>}
                    {view.selected ? <><Button className="mb-3" onClick={()=>setSelection(prior=>({...prior,selected:''}))}>Back to Brain</Button>{view.revealedCount>0&&<p role="status" className="mb-4 text-12">Showing {view.revealedCount} connected record(s) outside the display filters. Back restores the filtered view.</p>}<div key={view.selected.id} className={knowledgeEnter}><MapNodePanel onRecord={onRecord} project={project} node={view.selected} data={data} onSelect={selectNode}/>
            {(data.connections ?? 0)>40 && <div className="my-3 flex flex-wrap gap-2"><Button disabled={!offset} onClick={()=>setPage({id:selection.selected,offset:offset-40})}>Previous links</Button><Button disabled={offset+40 >= data.connections!} onClick={()=>setPage({id:selection.selected,offset:offset+40})}>Next links</Button></div>}</div></> : <MapBrowser view={view} onGroup={selectGroup} onNode={selectNode} onHighlight={setHighlight} onPage={page => setSelection(prior => ({ ...prior, page }))}/>}
                </aside>
            </div>
            <div className="mt-3 flex flex-wrap items-start justify-between gap-3 text-11 text-muted">
                <p>{data.nodes.length} loaded records · {data.edges.length} saved connections</p>
            </div>
            {error && <p role="alert">{error}</p>}{refreshing&&<p role="status">Updating connections…</p>}
            {data.technicalStatus === 'unavailable' && <p role="status" className="my-3 max-w-reading-copy text-11 leading-relaxed text-muted">Brain is unavailable, so no Brain notes are loaded. Office lessons and work remain available.</p>}
            {data.truncated && <p role="status" className="my-3 max-w-reading-copy text-11 leading-relaxed text-muted">Showing part of Brain. Use Library search to find more records.</p>}
            <p role="status" className="sr-only">{view.selected ? `Selected ${view.selected.title}. Its saved connections are available in the map panel.` : 'Browse a group or search for a record.'}</p>
            <dl className="mt-card-padding grid grid-cols-4 gap-control-gap max-tablet:grid-cols-2" aria-label="Loaded graph statistics">
                {[
                    ['Loaded records', data.nodes.length], ['Saved links', data.edges.length],
                    ['In this view', view.scene.nodes.filter(node => node.visible).length],
                    [view.selected ? 'Connected records in this view' : 'Knowledge groups', view.selected ? view.neighborCount : view.groups.length],
                ].map(([label, value]) => <div key={label} className="rounded-3 border border-secondary-line bg-paper p-card-padding"><dt className="font-mono text-9 uppercase tracking-label text-muted">{label}</dt><dd className="mt-2 font-mono text-23 text-ink">{value}</dd></div>)}
            </dl>
        </>}
        {!data && <>{error && <p role="alert">{error}</p>}{refreshing && <p role="status">Updating connections…</p>}</>}
        </KnowledgeReveal></KnowledgeMotion.Provider>
    </section>;
}
