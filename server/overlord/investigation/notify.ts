import { join } from 'node:path';
import { recoveryKey } from '../drive-key';
import type { Observation } from '../read-office';

export async function notify(data: string, port: number, result: { mode?: string; status?: string; observation?: Observation },
    request = fetch) {
    const seen = result.observation;
    if (result.mode !== 'drive' || result.status !== 'checked' || seen?.reason !== 'observed' || !seen.commit || !seen.instance) return;
    const response = await request('http://127.0.0.1:' + port + '/api/overlord/recoveries', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-office-overlord': recoveryKey(join(data, 'overlord')) },
        redirect: 'error', signal: AbortSignal.timeout(30000),
        body: JSON.stringify({ instance: seen.instance, commit: seen.commit, investigate: true }),
    });
    if (!response.ok) return 'held';
    const value = await response.json();
    // The short supervisor cannot reserve a case or impose a wait before the working session.
    if (value.investigation === 'idle') {
        const { supervise } = await import('../supervision/session');
        const supervision = await supervise(data, port, { instance: seen.instance, commit: seen.commit }, request).catch(() => 'held');
        if (supervision !== 'disabled') Object.assign(result, { supervision });
    }
    return ['disabled','busy','idle','started'].includes(value.investigation) ? value.investigation : 'held';
}
