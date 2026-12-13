import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import type { Incident } from '../../../src/contracts/incidents';
import type { ProgressionItem } from '../../../src/contracts/work';
import { projectById } from '../../../server/office/projects';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { Store } from '../../../server/store/store';
import { fixture, now } from './fixture';

export function stopped(shape: 'report' | 'conversation' | 'native' = 'report') {
    const { dir, active } = fixture();
    const project = shape === 'native' ? { ...projectById('brain'), repo: dir } : {
        provider: 'github' as const, id: 'alpha', name: 'Project', repository: 'fixture/project', repo: dir, target: 'main',
    };
    const store = new Store(join(dir, 'test.sqlite'), project, dir);
    onTestFinished(() => store.db.close());
    const stage = shape === 'native' ? 'other-stage' : 'conversation:pm', at = now.toISOString();
    const work = { projectId: project.id, kind: shape === 'native' ? 'maintenance' as const : 'conversation' as const,
        id: shape === 'report' ? 'it-report:original' : shape };
    if (shape === 'native') {
        store.state.maintenance = { runs: [{ id: work.id, stage, status: 'blocked', error: 'first',
            startedAt: at, endedAt: at, steps: [] } as never], lastDaily: '', lastWeekly: '', ledger: '' };
    } else {
        store.state.messages.push({ id: work.id, requestId: work.id, to: 'pm', from: 'it', createdAt: at,
            status: 'failed', ticket: '', actionId: '', recheck: false, recipients: [], receipts: [],
            error: 'Error: A ticket update could not be verified. Read back the saved session before another instruction; the update will not be replayed.',
        } as never);
    }
    store.state.paused = false;
    const subject = { ...work, stage, status: 'open', sources: ['stopped-work'], head: '', lastWorker: '', episodeCount: 1,
        episode: at, expected: null, unsettledEffect: false, stop: null } as const;
    const incident = { id: 'inc-' + 'a'.repeat(16), fingerprint: 'b'.repeat(64), state: 'observed', research: { eligible: true },
        revision: 4, cause: { provider: 'github', author: 'unknown', source: 'stopped-work', kind: 'unclassified' },
        subjects: [subject] } as unknown as Incident;
    const hash = repairSubject(subject).digest;
    const target = { id: incident.id, revision: incident.revision, digests: [hash] };
    const blocked = [{ work, stage, eligibility: { state: 'blocked' } }] as ProgressionItem[];
    const sample = { key: hash, route: 'reader' as const, projectId: work.projectId, rows: [work], evidence: hash, id: work.id, incidents: [incident.id] };
    return { sample, dir, store, target, incident, blocked, commit: active.commit };
}
