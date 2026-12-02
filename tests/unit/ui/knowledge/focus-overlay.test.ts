import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PerspectiveCamera } from 'three';
import { expect, test } from 'vitest';
import { FocusOverlay } from '../../../../src/knowledge/map/FocusOverlay';
import { focusOverlayPosition } from '../../../../src/knowledge/map/focus-overlay-position';

test('the reticle follows the same camera projection and hides unavailable or off-screen nodes', () => {
    const camera = new PerspectiveCamera(50, 2, .1, 1000); camera.position.z = 360; camera.lookAt(0, 0, 0);
    const node = { id: 'n', title: 'Node', kind: 'technical' as const, detail: '', visible: true, emphasized: true, position: { x: 0, y: 0, z: 0 } };
    expect(focusOverlayPosition(node,camera,800,400)).toEqual({x:400,y:200});
    for (const candidate of [undefined, { ...node, visible: false }, { ...node, position: { x: 0, y: 0, z: 500 } }, { ...node, position: { x: 10000, y: 0, z: 0 } }]) expect(focusOverlayPosition(candidate,camera,800,400)).toBeUndefined();

});

test('the decorative focus tag escapes the record title and stays hidden until projected', () => {
    const html = renderToStaticMarkup(createElement(FocusOverlay, { node: { id: 'n', title: '<source>', kind: 'technical', detail: '' }, overlay: { current: null } }));
    expect(html).toContain('&lt;source&gt;'); expect(html).toContain('hidden=""'); expect(html).toContain('aria-hidden="true"'); expect(html).toContain('pointer-events-none');
});

test('the focus tag flips left when the floating inspector leaves too little room on the right', () => {
    const camera = new PerspectiveCamera(50, 2, .1, 1000); camera.position.z = 360; camera.lookAt(0,0,0);
    const node = {id:'n',title:'Note',kind:'technical' as const,detail:'',visible:true,emphasized:true,position:{x:0,y:0,z:0}};
    expect(focusOverlayPosition(node,camera,700,400,{occupied:332,gap:16,minimum:120})).toEqual({x:350,y:200,labelLeft:true,labelWidth:318});

});
