import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { buildDisplay } from '../../../server/incidents/display-build';
import { displayBinding } from '../../../server/incidents/display-check';
import { readDisplay } from '../../../server/incidents/display-installation';
import { recordIncidentEvent } from '../../../server/incidents/record-event';
import { dispatchResumes, type ResumeArrivalsInput } from '../../../server/incidents/repair/resume-arrivals';
import { ResumeControl } from '../../../server/incidents/repair/resume-control';
import { releaseWatch } from '../../../server/incidents/repair/running-release';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { bindEvent, repairCase, startEvent } from '../../../server/overlord/repair-case';
import { check, displayOffice, installation, merge, source } from './display-fixture';
import { fakeGitHub, historyCall, REPO } from './github-fake';
import { later } from './incident-fixture';

export const tip = 'e'.repeat(40);
export const ancestry = { status: 'ahead', base: merge, common: merge, tip, ahead: 3, behind: 0 };
export const issue = 38;

export function laterDisplay(answer: unknown = ancestry, spec = buildDisplay) {
    const { db, ledger, sync } = displayOffice(), control = new ResumeControl(db);
    const { data, file } = installation();
    writeFileSync(file, JSON.stringify({ version: 1, probe: spec.probe }));
    for (const path of [spec.file, spec.test]) {
        mkdirSync(dirname(join(data, path)), { recursive: true });
        copyFileSync(path, join(data, path));
    }
    const [observed] = sync({ ...check(), probe: spec.probe, selector: spec.before }).incidents;
    const { id } = observed, { key } = repairCase(observed);
    const begin = startEvent(observed, issue);
    const { incident } = recordIncidentEvent(ledger, id, begin.eventId, observed.revision, {
        kind: 'repair-started', request: { kind: 'repair-started', issue },
        issue: { repository: REPO, number: issue, url: 'https://github.com/' + REPO + '/issues/' + issue },
    }, later(1));
    const binding = bindEvent(incident, merge, [displayBinding(repairSubject(observed.subjects[0]))])!;
    recordIncidentEvent(ledger, id, binding.eventId, incident.revision, {
        kind: 'fix-bound', request: { kind: 'fix-bound', reference: merge, bindings: binding.bindings },
        fix: { commit: merge, onMain: true, pullRequest: null },
    }, later(2));
    control.enable(0, 'synthetic check', later(3));
    const { release } = check(tip, true), identity = () => ({ ...release });
    const loaded = { hash: release.hash, manifest: [{ path: spec.file, hash: spec.after }] };
    const display = () => readDisplay(data, loaded, identity, undefined, data);
    const call = historyCall(merge, tip) +
        ' --jq {status, base: .base_commit.sha, common: .merge_base_commit.sha, tip: .commits[-1].sha, ahead: .ahead_by, behind: .behind_by}';
    const github = fakeGitHub({ [call]: answer });
    const watch = releaseWatch({ ledger, identity, loadedHash: loaded.hash, display, execute: github.execute,
        allowed: () => true, now: () => later(4), report: message => { throw Error(message); } });
    const run = (over: Partial<ResumeArrivalsInput> = {}) => dispatchResumes({ control, ledger, display,
        running: watch.holding, entries: [], now: () => later(6), fenced: () => false, ...over });
    return { id, key, data, file, call, source, spec, binding, control, ledger, identity, loaded, display, github,
        release, watch, run, current: () => ledger.get(id)!, events: () => ledger.events(id) };
}
