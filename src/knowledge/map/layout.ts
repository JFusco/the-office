import { EMPLOYEE_IDS } from '../../shared';
import type { KnowledgeNode } from '../../contracts/knowledge-views';
import type { Point } from './camera-target';

// Stable identities seed only visual placement and effects.
export function stableHash(id: string) {
    let hash = 2166136261;
    for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return hash >>> 0;
}

export interface RingSector { start: number; end: number }
export const outerRingRadius = 150;
export const outerTickRadius = outerRingRadius + 7;
const fullTurn = 2 * Math.PI;
const domainOf = (node: KnowledgeNode) => node.domains?.[0]?.split('/')[0] || '';
function unit(id: string, axis: string) {
    let hash = stableHash(`${axis}:${id}`);
    hash = Math.imul(hash ^ hash >>> 16, 0x7feb352d);
    hash = Math.imul(hash ^ hash >>> 15, 0x846ca68b);
    return ((hash ^ hash >>> 16) >>> 0) / 2 ** 32;
}
const polar = (angle: number, radius: number): Point => ({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, z: 0 });

/** All loaded records contribute to the sectors, even when the viewer filters some out. */
export function segmentedRingLayout(nodes: readonly KnowledgeNode[]) {
    const positions = new Map<string, Point>();
    const domains = new Map<string, KnowledgeNode[]>();
    for (const node of nodes) {
        if (node.kind === 'employee') {
            const index = EMPLOYEE_IDS.findIndex(id => id === node.reference);
            positions.set(node.id, polar(fullTurn * index / EMPLOYEE_IDS.length, 64));
        } else if (node.kind === 'technical') {
            const domain = domainOf(node), members = domains.get(domain) ?? [];
            members.push(node);
            domains.set(domain, members);
        } else {
            const angle = unit(node.id, 'angle') * fullTurn;
            const spread = unit(node.id, 'radius');
            const radius = node.kind === 'project' ? 0 : node.kind === 'lesson' ? 20 + Math.sqrt(spread) * 38 : 69 + spread * 19;
            positions.set(node.id, polar(angle, radius));
        }
    }

    // Sublinear weights give dense domains space while keeping small domains visible.
    const groups = [...domains].sort(([a], [b]) => a.localeCompare(b)).map(([, members]) => ({
        members: members.sort((a, b) => a.id.localeCompare(b.id)),
        weight: members.length ** .76 + 4,
    }));
    const total = groups.reduce((sum, group) => sum + group.weight, 0);
    let angle = Math.PI / 2;
    const sectors = groups.map(({ members, weight }) => {
        const width = fullTurn * weight / total;
        const gap = Math.min(.045, width * .18);
        const start = angle + gap, end = angle + width - gap;
        angle += width;
        members.forEach(({ id }, index) => {
            // Stratify the angle and stagger the radius so adjacent records don't stack in rows.
            const along = (index + .15 + unit(id, 'angle') * .7) / members.length;
            const across = ((index * .618033989 + unit(id, 'radius') * .16) % 1);
            positions.set(id, polar(start + (end - start) * along, 96 + across * 46));
        });
        return { start, end };
    });
    return { positions, sectors };
}
