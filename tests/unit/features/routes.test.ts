import { expect, test, vi } from 'vitest';
import { featureRoute } from '../../../server/features/routes';
import { document } from '../../../server/features/documents';
import { fixture } from './test-store';
test('artifact reads require registered identity in the owning project and reject arbitrary paths', async()=>{
 const f=fixture();try {
  const doc=document(f.store,f.feature,'Complete plan'); f.feature.plans.push(doc);
  const route=async(path:string)=>featureRoute(new Request('http://local'+path),new URL('http://local'+path),f.store,{} as any);
  expect(await (await route('/api/features/'+f.feature.id+'/artifacts/'+doc.id))!.text()).toBe('Complete plan');
  expect((await route('/api/features/foreign/artifacts/'+doc.id))!.status).toBe(409);
  expect((await route('/api/features/'+f.feature.id+'/artifacts/unregistered'))!.status).toBe(409);
 }finally{f.close();}
});

test.each(['/api/features', '/api/features/assess'])('POST %s cannot start new feature intake', async path => {
 const f = fixture();
 try {
  const workflow = { change: vi.fn() } as unknown as Parameters<typeof featureRoute>[3];
  const url = new URL(path, 'http://local');
  const response = await featureRoute(new Request(url, {
   method: 'POST',
   body: JSON.stringify({ action: 'create', key: 'GH-1', requestId: 'request', title: 'New feature', intent: 'Manual intake' }),
  }), url, f.store, workflow);
  expect(response?.status).toBe(405);
  expect(workflow.change).not.toHaveBeenCalled();
  expect(f.store.state.features?.map(feature => feature.id)).toEqual([f.feature.id]);
 } finally { f.close(); }
});
