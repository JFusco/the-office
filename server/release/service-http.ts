import { z } from 'zod';

const Fence = z.discriminatedUnion('status', [
    z.object({ status: z.literal('open') }),
    z.object({ status: z.literal('held'), tokenDigest: z.string().regex(/^[0-9a-f]{64}$/), deployment: z.string().min(1), acquiredAt: z.string() }),
    z.object({ status: z.literal('invalid'), reason: z.string() }),
]);
export type FenceView = z.infer<typeof Fence>;

/** What a deployment needs from `/api/health`. A service that reports no fence is not one a deployment can replace. */
export const ServiceHealth = z.object({
    loadedHash: z.string().regex(/^[0-9a-f]{64}$/),
    serviceInstanceId: z.string().min(1),
    pid: z.number().int().positive(),
    busy: z.boolean(),
    fence: Fence,
});
export type ServiceHealth = z.infer<typeof ServiceHealth>;

export interface OfficeClient {
    /** One fresh `/api/health` read as parsed JSON. Throws when the service does not answer. */
    health(phase?: 'preflight'): Promise<unknown>;
    fence(): Promise<FenceView>;
    acquireFence(token: string, deployment: string): Promise<FenceView>;
    releaseFence(token: string): Promise<FenceView>;
}

/** The running Office over loopback HTTP. Every request is bounded; a refusal carries the service's own words. */
export function officeClient(base: string, request: typeof fetch = fetch, timeoutMs = 30_000): OfficeClient {
    const call = async (path: string, body?: object, retryRead = false): Promise<unknown> => {
        const method = body ? 'POST' : 'GET';
        const attempts = !body && retryRead ? 2 : 1;
        for (let attempt = 1; ; attempt++) {
            const signal = AbortSignal.timeout(timeoutMs);
            let response: Response;
            try {
                response = await request(base + path, {
                    method, signal, redirect: 'error',
                    ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
                });
            } catch (error) {
                if (!signal.aborted) throw error;
                if (attempt < attempts) continue;
                throw new Error(`${method} ${path} timed out before headers after ${attempt} attempt(s) of ${timeoutMs}ms`);
            }
            // A refusal, incomplete response or malformed document is never retried.
            const text = await response.text();
            if (!response.ok) throw new Error(`${path} answered ${response.status}: ${text.slice(0, 300)}`);
            return JSON.parse(text);
        }
    };
    const fenceOf = (answer: unknown) => Fence.parse((answer as { fence?: unknown })?.fence);
    return {
        health: phase => call('/api/health?deployment=1', undefined, phase === 'preflight'),
        fence: async () => fenceOf(await call('/api/deployment-fence', undefined, true)),
        acquireFence: async (token, deployment) => fenceOf(await call('/api/deployment-fence', { action: 'acquire', token, deployment })),
        releaseFence: async token => fenceOf(await call('/api/deployment-fence', { action: 'release', token })),
    };
}
