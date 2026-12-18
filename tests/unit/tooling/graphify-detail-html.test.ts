import { createRequire } from 'node:module';
import { Script } from 'node:vm';
import { expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { detailHtml } = require('../../../scripts/graphify/detail-html.cjs');

const template = String.raw`<style></style>
<label><input type="checkbox" id="select-all-cb" checked>Select All</label>
<script>
const RAW_NODES = [{"id": "file", "label": "<file>"}];
const RAW_EDGES = [{"from": "file", "to": "symbol", "confidence": "EXTRACTED"}];
const LEGEND = [];
const nodesDS = new vis.DataSet(RAW_NODES);
const container = document.getElementById('graph');
const network = new vis.Network(container, {}, {stabilization: { iterations: 200, fit: true }});
network.once('stabilizationIterationsDone', () => {
  network.setOptions({ physics: { enabled: false } });
});
function showInfo(nodeId) {
  const n = nodesDS.get(nodeId);
  const neighborIds = network.getConnectedNodes(nodeId);
  return neighborIds.map(nid => {
    const nb = nodesDS.get(nid);
    return nb;
  });
}
function focusNode(nodeId) {
  network.focus(nodeId, { scale: 1.4, animation: true });
}
function searchPick(n) {
      network.focus(n.id, { scale: 1.5, animation: true });
      network.selectNodes([n.id]);
      showInfo(n.id);
}
const hiddenCommunities = new Set();
</script>`;

it('preserves graph data and connects search and inspection to the complete node index', () => {
    const html = detailHtml(template);
    const source = /<script>([\s\S]+?)const detail =/.exec(html)![1];
    const data = new Script(source + '[RAW_NODES, RAW_EDGES]').runInNewContext();
    expect(data).toEqual([[{ id: 'file', label: '<file>' }], [{ from: 'file', to: 'symbol', confidence: 'EXTRACTED' }]]);
    expect(html).not.toContain('<file>');
    expect(html).toContain('focusNode(n.id);');
    expect(html).toContain('detail.neighbors.get(nodeId)');
    expect(html).not.toContain('Select All');
    expect(() => new Script(/<script>([\s\S]+)<\/script>/.exec(html)![1])).not.toThrow();
});

it('refuses an aggregated graph or an incompatible exporter template', () => {
    expect(() => detailHtml(template.replace('EXTRACTED', 'AGGREGATED'))).toThrow('individual-node graph');
    expect(() => detailHtml(template.replace('"label": "<file>"', '"member_count": 1'))).toThrow('individual-node graph');
    expect(() => detailHtml(template.replace('const hiddenCommunities', 'const groups'))).toThrow('Unexpected Graphify HTML');
});

it('still rejects a final page over the dashboard byte limit', () => {
    expect(() => detailHtml(template + 'é'.repeat(8 * 1024 * 1024))).toThrow('dashboard response limit');
});
