import { readFileSync } from 'node:fs';
import type { Site } from './discover.ts';

const service = 'Office service user, sign-in and billing unverified';
const outside = 'delegated, descendants and destination unknown';
const worker = {
    account: service, environment: 'service process plus launch overrides', endpoint: 'native CLI configuration, unverified',
    fallback: 'developer binding only after quota and proof checks', stop: 'refusal, budget, cancellation or invalid result',
};
const helper = {
    account: service, environment: 'Office command options', endpoint: outside, fallback: 'unknown outside Office',
    stop: 'helper errors or missing evidence',
};
const local = {
    account: 'invoking user or automation', environment: 'caller controlled', endpoint: 'no model request identified',
    fallback: 'none identified', stop: 'caller error or timeout',
};
const scriptHelper = { ...helper, account: local.account, environment: local.environment };
const qualificationCapture = { ...local, environment: 'disposable qualification home' };

const manual = {
    account: 'local operator, native login and fresh spending confirmation',
    environment: 'fixed replacement environment in a disposable directory',
    endpoint: 'native CLI, first-party subscription required', fallback: 'none',
    stop: 'limit, cancellation or uncertain outcome',
};
const families = {
    manual, 'manual-status': { ...manual, endpoint: 'native login status only' },
    'manual-policy': { ...manual, endpoint: 'selection only' },
    worker, discussion: { ...worker, fallback: 'none, discussion arguments' },
    dispatch: {
        account: service, environment: 'caller-selected command options (inherit, extend or replace)',
        endpoint: 'caller-selected command, destination unverified',
        fallback: 'no dispatcher-level model fallback', stop: 'command failure, cancellation or timeout',
    },
    policy: { ...worker, endpoint: 'selection only' },
    review: helper, batch: helper, brain: helper, delegated: helper,
    probe: { ...helper, endpoint: 'status or metadata only', fallback: 'none' },
    'qualification-capture': qualificationCapture,
    qualification: { ...qualificationCapture, endpoint: 'loopback simulation' },
    support: local, transport: local, automation: { ...local, endpoint: outside },
    fixture: { ...local, account: 'synthetic', environment: 'clean sandbox for adapters', endpoint: 'local only' },
};
export type Family = keyof typeof families;
export interface Route { trigger: string; executable: string; profile: string }
export interface Entry extends Route { file: string; kind: string; key: string; family: Family }

export function inventory(text = readFileSync(new URL('./inventory.tsv', import.meta.url), 'utf8')): Entry[] {
    return text.trim().split('\n').map(row => {
        const [file, kind, key, family, trigger, executable, profile, ...extra] = row.split('\t');
        if (extra.length || ![file, kind, key, trigger, executable, profile].every(Boolean) ||
            !Object.hasOwn(families, family) || [trigger, executable, profile].some(value => /^(?:unknown|\*)$/.test(value)))
            throw Error('Invalid launch classification');
        return { file, kind, key, family: family as Family, trigger, executable, profile };
    });
}

export function matches(expected: Route, observed: Route) {
    return expected.trigger === observed.trigger && expected.executable === observed.executable && expected.profile === observed.profile;
}

// A multiset matters. Duplicating a registered call inside its own module is drift.
export function reconcile(sites: Site[], entries = inventory()) {
    const remaining = [...entries];
    const unmapped: Site[] = [];
    const rows = sites.flatMap(site => {
        const sameSite = (entry: Entry) => entry.file === site.file && entry.kind === site.kind && entry.key === site.key;
        const index = remaining.findIndex(sameSite);
        const expected = remaining[index];
        if (!expected || remaining.some(entry => sameSite(entry) && (entry.family !== expected.family || !matches(entry, expected)))) {
            unmapped.push(site);
            return [];
        }
        remaining.splice(index, 1);
        const metadata = expected.family === 'delegated' && site.kind === 'process' && site.file.startsWith('scripts/')
            ? scriptHelper : families[expected.family];
        return [{ ...expected, line: site.line, ...metadata, owner: site.file,
            suggestionOrigin: 'unverified', approved: false }];
    });
    return { rows, unmapped, stale: remaining, ok: !remaining.length && !unmapped.length };
}
