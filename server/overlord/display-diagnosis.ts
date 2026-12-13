import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { displaySpec } from '../incidents/display-check';
import { repairSubject } from '../incidents/subject-digest';
import { sha } from '../store/readback-evidence';
import type { command } from '../workers/process';
import { displayAuthority, displayPolicy, displayScope } from './display-authority';
import type { FollowPolicy } from './follow-policy';
import type { Follow } from './follow-repair';
import { digest } from './repair-case';

const observed = z.object({
    incident: z.object({ id: z.string(), fingerprint: z.string() }),
    release: z.object({ status: z.literal('verified'), commit: z.string() }),
    subjects: z.object({ total: z.literal(1), open: z.literal(1), included: z.array(z.object({
        subject: z.string(), digest: z.string(), evidence: z.string(),
        projectId: z.string(), kind: z.literal('display-check'), id: z.string(), status: z.literal('open'),
        episodeCount: z.int().positive(), episode: z.string(), stage: z.string(), stop: z.null(), head: z.string(),
    })).length(1) }),
});

/** The Office only admits a failing observation when the entire fixed comparison
 * matches. Its subject digest binds these values to the original release. */
export async function displayDiagnosis(policy: FollowPolicy, row: Follow, packet: unknown, execute: typeof command) {
    const scope = displayScope(policy);
    if (!scope) throw Error('Invalid display scope');
    const spec = displaySpec(scope.probe);
    if (!spec?.control) return;
    if (!packet || typeof packet !== 'object' || !('digest' in packet)) throw Error('Invalid display packet digest');
    const { digest: saved, ...body } = packet;
    if (digest(body) !== saved) throw Error('Invalid display packet digest');
    const authority = displayAuthority(row.source, spec.probe);
    const proof = observed.parse(body), [s] = proof.subjects.included;
    const bound = repairSubject(s);
    if (!authority || !displayPolicy(policy, row) || proof.incident.id !== row.id ||
        proof.incident.fingerprint !== authority.print || proof.release.commit !== row.source ||
        !isDeepStrictEqual(bound, authority.bound) || s.subject !== bound.subject || s.digest !== bound.digest ||
        s.evidence !== spec.evidence)
        throw Error('Missing original display comparison');
    const source = await execute('git', ['show', row.source + ':' + spec.file], {
        cwd: policy.repo, readOnly: true, timeout: 30000,
    });
    if (sha(source) !== spec.before) throw Error('Unverified display source');
    return {
        synthetic: true, probe: spec.probe, file: spec.file, selector: spec.selector, source,
        arguments: spec.args.map(value => value === undefined ? { omitted: true } : value),
        control: spec.control.expected, observed: spec.observed, expected: spec.expected,
    };
}
