import { BufferGeometry, Group, LineBasicMaterial, LineSegments, Raycaster, Scene, Vector3 } from 'three';
import { expect, it, vi } from 'vitest';
import { ringGuides } from '../../../../src/knowledge/map/ring-guides';

it('draws detached arcs at the supplied angles, dims them on focus, and releases the scene resources', () => {
    const scene = new Scene();
    const guides = ringGuides(scene, '#dc9357');
    const group = scene.children[0] as Group;
    const [inner, rim, ticks] = group.children as LineSegments<BufferGeometry, LineBasicMaterial>[];
    guides.setSectors([{ start: .1, end: .35 }, { start: 1, end: 1.5 }]);
    const positions = rim.geometry.getAttribute('position');
    const angles = Array.from({ length: positions.count }, (_, i) => Math.atan2(positions.getY(i), positions.getX(i)));
    expect(angles).toHaveLength(48);
    expect(angles.every(angle => (angle >= .099 && angle <= .351) || (angle >= .999 && angle <= 1.501))).toBe(true);
    expect(new Raycaster(new Vector3(150, 20, 10), new Vector3(0, 0, -1)).intersectObjects(scene.children)).toEqual([]);

    const opacity = rim.material.opacity;
    guides.update(true, .5);
    expect(rim.material.opacity).toBeLessThan(opacity);
    guides.update(false, 1);
    expect(rim.material.opacity).toBe(opacity);

    const old = vi.fn();
    rim.geometry.addEventListener('dispose', old);
    guides.setSectors([]);
    expect(old).toHaveBeenCalledOnce();
    expect(rim.geometry.getAttribute('position').count).toBeGreaterThan(positions.count);
    const releases = [inner, rim, ticks].flatMap(line => [line.geometry, line.material]).map(resource => {
        const dispose = vi.fn();
        resource.addEventListener('dispose', dispose);
        return dispose;
    });
    guides.dispose();
    expect(scene.children).toEqual([]);
    for (const release of releases) expect(release).toHaveBeenCalledOnce();
});
