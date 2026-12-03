import { AsyncLocalStorage } from 'node:async_hooks';

type Ownership = { complete: boolean; fresh: boolean; ownership?: { status: string }; project?: string; key?: string };
type RefreshOwnership = () => Promise<Ownership>;
type CurrentOwnership = () => Ownership;
const ownershipContext = new AsyncLocalStorage<{ refresh: RefreshOwnership; current?: CurrentOwnership }>();

export function refreshDeliveryOwnership() {
    const context = ownershipContext.getStore();
    if (!context) throw new Error('Scheduler ownership refresh unavailable');
    return context.refresh();
}

export function currentDeliveryOwnership() {
    const current = ownershipContext.getStore()?.current;
    if (!current) throw new Error('Scheduler ownership inventory unavailable');
    return current();
}

export const withAmendmentOwnership = <T>(refresh: RefreshOwnership, operation: () => T, current?: CurrentOwnership): T =>
    ownershipContext.run({ refresh, current }, operation);
