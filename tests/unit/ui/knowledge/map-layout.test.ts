import { expect, it } from 'vitest';
import type { KnowledgeNode } from '../../../../src/contracts/knowledge-views';
import { fitOverview } from '../../../../src/knowledge/map/camera-target';
import { outerRingRadius, outerTickRadius, segmentedRingLayout } from '../../../../src/knowledge/map/layout';

const node = (id: string, kind: KnowledgeNode['kind'], domain?: string): KnowledgeNode =>
    ({ id, kind, title: id, detail: '', domains: domain ? [domain] : [] });

it('keeps 500 records distinct, gives the larger domain more arc, and uses the same coordinates after reordering', () => {
    const records = [
        node('project', 'project'), node('lesson', 'lesson'), node('assignment', 'assignment'),
        ...Array.from({ length: 300 }, (_, i) => node(`cms:${i}`, 'technical', i % 2 ? 'cms/a' : 'cms/b')),
        ...Array.from({ length: 197 }, (_, i) => node(`tooling:${i}`, 'technical', 'tooling')),
    ];
    const { positions, sectors } = segmentedRingLayout(records);
    const reordered = segmentedRingLayout([...records].reverse());
    const radius = (id: string) => { const p = positions.get(id)!; return Math.hypot(p.x, p.y); };
    expect(positions.size).toBe(500);
    expect(new Set([...positions.values()].map(p => `${p.x},${p.y}`)).size).toBe(500);
    expect([...positions.values()].every(p => p.z === 0)).toBe(true);
    expect(radius('project')).toBe(0);
    expect(radius('lesson')).toBeLessThan(radius('assignment'));
    expect(radius('assignment')).toBeLessThan(radius('cms:0'));
    expect(Math.max(...records.map(record => radius(record.id)))).toBeLessThan(outerRingRadius);
    expect(sectors).toHaveLength(2);
    expect(sectors[0].end - sectors[0].start).toBeGreaterThan(sectors[1].end - sectors[1].start);
    expect(sectors[0].end).toBeLessThan(sectors[1].start);
    expect(reordered.sectors).toEqual(sectors);
    for (const record of records) expect(reordered.positions.get(record.id)).toEqual(positions.get(record.id));
});

it('fits the outer tick marks on both a wide and a portrait canvas', () => {
    for (const aspect of [1.8, .6]) {
        const fov = 50;
        const extent = fitOverview(aspect, fov).position.z * Math.tan(fov * Math.PI / 360);
        expect(extent).toBeGreaterThan(outerTickRadius);
        expect(extent * aspect).toBeGreaterThan(outerTickRadius);
    }
});
