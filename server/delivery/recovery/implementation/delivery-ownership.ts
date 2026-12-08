import { AsyncLocalStorage } from 'node:async_hooks';

type Ownership = { complete: boolean; fresh: boolean; ownership?: { status: string } };
type RefreshOwnership = () => Promise<Ownership>;
const ownershipContext = new AsyncLocalStorage<{ refresh: RefreshOwnership }>();

export function refreshDeliveryOwnership() {
    const context = ownershipContext.getStore();
    if (!context) throw new Error('Scheduler ownership refresh unavailable');
    return context.refresh();
}

export const withAmendmentOwnership = <T>(refresh: RefreshOwnership, operation: () => T): T =>
    ownershipContext.run({ refresh }, operation);
