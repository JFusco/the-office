import { mkdirSync, realpathSync, renameSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { vi } from 'vitest';
import { expiredWriter } from '../../delivery/attempts/quota/expired-writer';
import { quotaRestartDecision } from '../../../../server/delivery/attempts/quota/operator-restart';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';

export async function approvedRefusal() {
    const x = expiredWriter(), { f, login, job, preview } = x, { store, delivery } = f;
    vi.stubEnv('HOME', realpathSync(f.root));
    login.projects = resolve(realpathSync(f.root), '.claude/projects');
    const path = resolve(login.projects, basename(dirname(x.file)));
    mkdirSync(path, { recursive: true });
    const file = resolve(path, basename(x.file));
    renameSync(x.file, file);
    store.state.it ??= { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], recoveries: {}, services: [] };
    syncInvestigations(store);
    const entry = store.state.it.investigations![0];
    entry.status = 'blocked';
    const { proof } = await quotaRestartDecision(delivery, job.key, preview);
    await quotaRestartDecision(delivery, job.key, { ...preview, decision: 'restart', proof });
    return { ...x, file, entry };
}
