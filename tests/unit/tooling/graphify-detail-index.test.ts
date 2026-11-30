import { createRequire } from 'node:module';
import { expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { createDetailIndex } = require('../../../scripts/graphify/detail-index.cjs');

it('keeps off-canvas nodes and their relationships available for inspection', () => {
    const nodes = [
        { id: 'a', community: 1, degree: 1, label: 'a.ts', community_name: 'Community 1' },
        { id: 'b', community: 2, degree: 2, label: 'b.ts', community_name: 'Workers' },
        { id: 'c', community: 2, degree: 1, label: 'run()' },
    ];
    const edges = [{ from: 'b', to: 'a' }, { from: 'c', to: 'b' }];
    const index = createDetailIndex(nodes, edges);

    expect(index.view(1)).toEqual({ nodes: [nodes[0]], edges: [] });
    expect(index.byId.get('b')).toBe(nodes[1]);
    expect([...index.neighbors.get('a')]).toEqual(['b']);
    expect(index.view(2, 'b')).toEqual({ nodes: [nodes[1], nodes[0], nodes[2]], edges });
    expect(index.communities).toMatchObject([
        { cid: 1, label: 'a.ts', count: 1 },
        { cid: 2, label: 'Workers', count: 2 },
    ]);
});

it('bounds canvas size and prioritizes edges of the inspected symbol', () => {
    const nodes = Array.from({ length: 240 }, (_, id) => ({ id, community: 1, degree: 240 - id }));
    const unrelated = nodes.slice(1, 100).flatMap(({ id }) =>
        nodes.slice(id + 1, 120).map(node => ({ from: id, to: node.id })));
    const focusEdges = [{ from: 0, to: 230 }, { from: 239, to: 0 }];
    const index = createDetailIndex(nodes, [...unrelated, ...focusEdges]);
    const selected = index.view(1, 0);

    expect(selected.nodes).toHaveLength(220);
    expect(selected.nodes.slice(0, 3)).toEqual([nodes[0], nodes[230], nodes[239]]);
    expect(selected.edges).toHaveLength(700);
    expect(selected.edges.slice(0, 2)).toEqual(focusEdges);
});
