import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, type Scene } from 'three';
import { outerRingRadius, outerTickRadius, type RingSector } from './layout';

const turn = Math.PI * 2;
const point = (r: number, angle: number) => [r * Math.cos(angle), r * Math.sin(angle), -2];

function arcs(sectors: readonly RingSector[], radius: number) {
    return sectors.flatMap(({ start, end }) => {
        const segments = Math.ceil((end - start) * 32);
        return Array.from({ length: segments }, (_, i) => [
            ...point(radius, start + (end - start) * i / segments),
            ...point(radius, start + (end - start) * (i + 1) / segments),
        ]).flat();
    });
}

/** Thin, non-interactive lines in the scene. The graph owns the records and their links. */
export function ringGuides(scene: Scene, color: string) {
    const group = new Group();
    scene.add(group);
    const layer = (opacity: number) => {
        const material = new LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
        const line = new LineSegments(new BufferGeometry(), material);
        line.frustumCulled = false;
        line.raycast = () => {};
        group.add(line);
        return { line, opacity };
    };
    const guides = layer(.28), segments = layer(.72), ticks = layer(.46);
    const layers = [guides, segments, ticks];
    const draw = (line: LineSegments, points: number[]) => {
        line.geometry.dispose();
        line.geometry = new BufferGeometry();
        line.geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    };
    const circle = [{ start: 0, end: turn }];
    draw(guides.line, [...arcs(circle, 56), ...arcs(circle, 87)]);
    draw(ticks.line, Array.from({ length: 120 }, (_, i) => {
        const angle = turn * i / 120;
        return [...point(outerRingRadius + (i % 5 === 0 ? 3 : 5), angle), ...point(outerTickRadius, angle)];
    }).flat());
    return {
        setSectors(sectors: readonly RingSector[]) {
            draw(segments.line, arcs(sectors.length ? sectors : circle, outerRingRadius));
        },
        update(focused: boolean, blend: number) {
            for (const { line, opacity } of layers) {
                const target = opacity * (focused ? .29 : 1);
                line.material.opacity += (target - line.material.opacity) * blend;
            }
        },
        dispose() {
            group.removeFromParent();
            for (const { line } of layers) { line.geometry.dispose(); line.material.dispose(); }
        },
    };
}
