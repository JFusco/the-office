import { chmodSync, linkSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { followPolicy, type FollowPolicy } from '../../../server/overlord/follow-policy';
import { repairCase } from '../../../server/overlord/repair-case';
import { sha } from '../../../server/store/readback-evidence';
import { reviewRoute } from '../incidents/repair/resume-fixture';
import { fixture } from './fixture';
import { diagnostic } from './follow-checkpoint-fixture';
import { fixing, proof } from './repair-fixture';

function policy() {
    const { dir } = fixture(), file = join(dir, 'repair-policy.json');
    const a = fixing(), { candidate, claim, base } = proof(a);
    const [subject] = repairCase(a.incident).subjects;
    const grant: NonNullable<FollowPolicy['grant']> = { claim, source: base,
        files: [candidate.files[0].path], test: candidate.test, bindings: [{ ...subject, disposition: 'route',
            route: reviewRoute('1'), boundary: { kind: 'stage-left', stage: 'review' } }] };
    const save = (input: unknown) => writeFileSync(file, JSON.stringify(input), { mode: 0o600 });
    return { dir, file, grant, save, read: () => followPolicy(dir) };
}

test('no policy is disabled, diagnosis grants nothing, delivery requires an explicit bounded grant', () => {
    const { grant, save, read } = policy();
    expect(read()).toBeUndefined();
    save(diagnostic);
    expect(read()).toEqual({ policy: diagnostic, hash: sha(JSON.stringify(diagnostic)) });
    const delivery = { ...diagnostic, mode: 'deliver', grant };
    save(delivery);
    expect(read()).toEqual({ policy: delivery, hash: sha(JSON.stringify(delivery)) });
    for (const bad of [{ ...diagnostic, grant }, { ...delivery, grant: undefined }, { ...diagnostic, bypass: true },
        { ...diagnostic, repo: 'relative' }, { ...diagnostic, checks: '/a/../b' },
        { ...diagnostic, executables: { claude: 'claude' } }, { ...diagnostic, sha256: 'short' }]) {
        save(bad);
        expect(read).toThrow();
    }
});

test('same-provider review and branch Quality are independent, delivery-only opt-ins', () => {
    const { grant, save, read } = policy();
    const delivery = { ...diagnostic, mode: 'deliver', grant };
    for (const options of [{ review: 'cross-provider', checklist: 'operator' }, { review: 'distinct-model' },
        { checklist: 'branch-quality' }, { review: 'distinct-model', checklist: 'branch-quality' }]) {
        save({ ...delivery, ...options });
        expect(read()?.policy).toEqual({ ...delivery, ...options });
    }
    for (const input of [{ ...diagnostic, review: 'distinct-model' }, { ...diagnostic, checklist: 'branch-quality' },
        { ...delivery, review: 'any' }, { ...delivery, checklist: 'skip' }, { ...delivery, grant: undefined, review: 'distinct-model' }]) {
        save(input);
        expect(read).toThrow();
    }
});

test('delivery rejects path escapes, stale syntax, missing routes and ambiguous subject ownership', () => {
    const { grant, save, read } = policy();
    const [entry] = grant.bindings;
    for (const change of [{ claim: 'short' }, { source: 'main' }, { files: [] }, { files: ['src/health/../user.ts'] },
        { files: ['server/office/config.ts'] }, { test: 'tests/unit/ui/../other.test.ts' },
        { bindings: [] }, { bindings: [entry, entry] }, { bindings: [{ subject: entry.subject, digest: entry.digest,
            disposition: 'no-route', reason: 'No supported action' }] }]) {
        save({ ...diagnostic, mode: 'deliver', grant: { ...grant, ...change } });
        expect(read).toThrow();
    }
});

test.each(['directory', 'mode', 'link', 'alias', 'oversize'])('refuses an unsafe %s policy', change => {
    const { dir, file, save, read } = policy();
    if (change === 'link') {
        const other = join(dir, 'other');
        writeFileSync(other, JSON.stringify(diagnostic), { mode: 0o600 });
        symlinkSync(other, file);
    } else {
        save(diagnostic);
        if (change === 'directory') chmodSync(dir, 0o770);
        if (change === 'mode') chmodSync(file, 0o644);
        if (change === 'alias') linkSync(file, file + '.alias');
        if (change === 'oversize') writeFileSync(file, JSON.stringify(diagnostic) + ' '.repeat(65536));
    }
    expect(read).toThrow();
});
