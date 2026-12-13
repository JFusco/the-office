import type { KnowledgeMap } from '../../../src/contracts/knowledge-views';

/** Keep focus and the requested slice ahead of background records under all three limits. */
export function focusedPage(data: KnowledgeMap, focus = '', offset = 0): KnowledgeMap {
    const ids = new Set(data.nodes.map(n => n.id));
    if (!ids.has(focus)) focus = '';
    const edges = [...new Map(data.edges.filter(e => ids.has(e.source) && ids.has(e.target))
        .map(e => [JSON.stringify([e.source,e.target,e.kind,e.relation]),e])).values()];
    const connected = [...new Set(edges.flatMap(e => e.source === focus ? [e.target] : e.target === focus ? [e.source] : []))];
    if (!Number.isSafeInteger(offset) || offset<0 || offset>=connected.length) offset=0;
    const slice = new Set(connected.slice(offset,offset+40));
    // Reserve background space for every record family, including the latest dispatched assignments.
    const recent = new Set(data.nodes.filter(n=>n.kind==='assignment').slice(0,100).slice(-25).map(n=>n.id));
    const ranks = new Map<string,number>();
    const seen = new Map<string,number>();
    for (const node of data.nodes) {
        const count=seen.get(node.kind) ?? 0;
        seen.set(node.kind,count+1);
        ranks.set(node.id, node.id===focus ? 0 : slice.has(node.id) ? 1 :
            node.kind==='employee' || node.kind==='project' ? 2 : recent.has(node.id) ? 3 : 4+count);
    }
    const sorted = data.nodes.slice().sort((a,b) => ranks.get(a.id)!-ranks.get(b.id)!);
    const page: KnowledgeMap = { ...data, nodes: [], edges: [], truncated: data.truncated || sorted.length > 500 ||
        edges.length > 1000 || edges.length < data.edges.length, ...(focus ? { focus,offset,connections:connected.length } : {}) };
    let bytes = Buffer.byteLength(JSON.stringify(page));
    const included = new Set<string>();
    for (const node of sorted) {
        if (page.nodes.length === 500) break;
        const size = Buffer.byteLength(JSON.stringify(node))+1;
        if (bytes+size > 420*1024) { page.truncated = true; continue; }
        included.add(node.id); page.nodes.push(node); bytes += size;
    }
    const related = (edge: typeof edges[number]) => edge.source === focus || edge.target === focus;
    for (const edge of edges.sort((a,b) => Number(related(b))-Number(related(a)))) {
        if (!included.has(edge.source) || !included.has(edge.target)) { page.truncated = true; continue; }
        if (related(edge) && !slice.has(edge.source === focus ? edge.target : edge.source)) continue;
        bytes += Buffer.byteLength(JSON.stringify(edge))+1;
        if (bytes > 512*1024 || page.edges.length === 1000) { page.truncated = true; break; }
        page.edges.push(edge);
    }
    page.nodes.sort((a,b) => a.id.localeCompare(b.id));
    return page;
}
