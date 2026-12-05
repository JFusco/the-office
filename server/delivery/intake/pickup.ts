import { handsOff } from '../harness/scope';
import { z } from 'zod';
import type { Store } from '../../store/store';
export const PickupSchema=z.object({enabled:z.boolean(),status:z.string().trim().min(1).max(100)}).strict();
export function savePickup(store:Store,input:unknown){
  const c=store.state.coordination;if(!c)throw new Error('Activate Office checkpoints before configuring pickup');
  c.pickup=PickupSchema.parse(input);c.listener.nextCheckAt='';
  const scope = handsOff(store) && c.pickup.enabled ? 'eligible issues in Ready and Backlog' : `assigned tickets in ${c.pickup.status}`;
  store.emit('pickup-configured',`Morgan will ${c.pickup.enabled?'automatically pick up':'only report'} ${scope}.`,'pm');
}
const pickupChat = (ownership: string) => `LOCAL PICKUP SETTINGS: Only Morgan may return pickupChange={enabled,status}, and only when Joe's CURRENT message explicitly requests changing the automatic pickup rule for this selected project. A question about possibilities/defaults gets pickupChange=null. This changes local Office configuration only; never change Jira/GitHub statuses or assignment from chat. ${ownership} Default GitHub status Ready; CEC To Do. Preserve enabled/status unless Joe requests that field changed. Other roles always return pickupChange=null. Read current settings from Office context; if unclear ask rather than inventing them.`;

export const PICKUP_CHAT = pickupChat('Hands-off GitHub projects can pick up eligible Backlog and Ready issues and assign the project human when needed. Other projects require their configured assignee and pickup status.');
export const CEC_PICKUP_CHAT = pickupChat('Assignment to Joe remains mandatory.');

export const TRIAGE_CHAT = "AUTOMATIC TRIAGE SETTINGS. When Joe's current message explicitly requests a change, Morgan may return pickupChange={enabled:false} or pickupChange={enabled:true,assignee:the exact project account}. Use the current selection when Joe requests only enablement. When the account is unclear, ask Joe to select it in Settings. The provider rule is fixed. Everyone else returns pickupChange=null.";
