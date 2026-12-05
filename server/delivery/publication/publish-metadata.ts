import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob } from '../../../src/shared';
import { digest } from '../../store/readback-evidence';
import { activeEffectId, harnessEffect } from '../harness/effect';
import { assertMetadataBinding } from './metadata-context';
import { metadataProvider, metadataOwnership } from './metadata-provider';
import { metadataWorkspace } from './metadata-workspace';
import { savedMetadataAssessment } from './metadata-assessment';
import { lintPRContent } from './pr-body';
import { checkPatchReadGuard, observeMetadataPatch, type PatchReadSink } from './observe-metadata-patch';
import { metadataClaim } from './metadata-claim';
import { historyBeforeWrite, matchesBoundDescription } from './description-continuity';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { assertAttestedSelection } from './attested-metadata-state';
import { matchesAttestedRevision, matchesAttestedWrite } from './attested-description-history';
import { readDescriptionHistory } from './description-history';
import { ownDescription } from './own-description';
import { isReleasedAttestedBlock, verifyAttestedReviewCard } from '../stopped-card/attested-card-readback';

/**
 * One metadata PATCH on an unchanged head. Uncertain dispatches are read back without resending.
 * Read-back verifies the resulting content. Authorship requires creation evidence.
 */
export async function publishMetadata(delivery: GitHubDelivery, job: TicketJob): Promise<void> {
    const claim = structuredClone(metadataClaim(delivery, job));
    assertMetadataBinding(delivery, job);
    const { store, execute } = delivery, r = job.prMetadataRepair!, b = r.binding;
    if (!['publish', 'review', 'done'].includes(r.phase)) throw new Error('Validated saved metadata assessment is required before publication');
    const attested = b.attestation ? assertAttestedSelection(store, job, r) : undefined;
    const recordId = r.id, assessment = structuredClone(savedMetadataAssessment(delivery, job)), selected = structuredClone(assessment.selected!);
    const cwd = await metadataWorkspace(delivery, job);
    await lintPRContent(execute, cwd, { ...selected, source: 'developer' }, Number(job.key.slice(3)));
    const key = `pr-metadata:${r.id}`, id = activeEffectId(store, `harness:${job.id}:${key}`);
    const original = r.original ? { workerId: r.original.workerId, parkAt: r.original.parkAt, parkSha256: r.original.parkSha256,
        proposal: structuredClone(r.original.proposal), authorization: structuredClone(r.original.authorization),
        requestId: r.original.requestId, historySha256: r.original.historySha256 } : null;
    const payload = { binding: structuredClone(b), origin: r.origin, original,
        workerId: assessment.workerId, resultSha256: assessment.resultSha256, proposalSha256: assessment.proposalSha256, selected };
    const prior = store.getEffect(id);
    if (prior && (prior.operation !== 'github-pr-metadata' || prior.target !== b.url || prior.work.projectId !== b.projectId ||
        prior.work.kind !== 'delivery' || prior.work.id !== job.id || prior.attemptId !== job.id || !isDeepStrictEqual(prior.payload, payload)))
        throw new Error('Saved metadata intent differs from the bound proposal; preserve it for readback');
    const effects = (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[]).map(row => JSON.parse(row.body));
    if (effects.some(e => e.id !== id && e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt) && !(attested && isReleasedAttestedBlock(job, e))))
        throw new Error('An earlier original delivery write still needs independent readback');
    const guard = async () => {
        const source = b.staleDescription?.source;
        if (source?.kind === 'effect' && source.operation !== 'github-pr-create' && !attested)
            throw new Error('A fresh stale-description refresh requires creation evidence');
        metadataClaim(delivery, job, claim);
        assertMetadataBinding(delivery, job);
        if (job.prMetadataRepair !== r || r.id !== recordId || !isDeepStrictEqual(savedMetadataAssessment(delivery, job), assessment)) throw new Error('Metadata assessment changed before publication');
        await metadataWorkspace(delivery, job);
        const p = await metadataProvider(delivery, job);
        if (digest({ title: p.title, body: p.body }) !== b.beforeSha256) throw new Error('Human or provider metadata changed before publication');
        await metadataOwnership(delivery, job);
        if (attested) {
            await verifyAttestedReviewCard(delivery, job);
            const history = await readDescriptionHistory(store, execute, b.pr);
            if (!matchesBoundDescription(history, b) || !matchesAttestedRevision(history, attested) ||
                !ownDescription(store, job, history, undefined, attested.selection.priorEffect).owned)
                throw new Error('The latest Office publication or the operator-approved description revision changed before dispatch');
        } else await historyBeforeWrite(store, execute, b);
        metadataClaim(delivery, job, claim); assertMetadataBinding(delivery, job);
    };
    const checkReadIdentity = () => {
        metadataClaim(delivery, job, claim);
        if (job.prMetadataRepair !== r || r.id !== recordId || !isDeepStrictEqual(savedMetadataAssessment(delivery, job), assessment)) throw new Error('Original metadata publication identity changed');
    };
    const patchObserver = r.origin === 'lead-pr' ? observeMetadataPatch(store, execute, {
        repository: b.repository, number: b.pr, url: b.url, base: b.base, branch: b.branch, head: b.head,
        beforeSha256: b.beforeSha256, selectedSha256: digest({ title: selected.title, body: selected.body }), bodyChanged: b.before.body !== selected.body,
    }, history => matchesBoundDescription(history, payload.binding), () => {
        checkReadIdentity();
        if (!isDeepStrictEqual(r.binding, payload.binding)) throw new Error('Original metadata publication binding changed');
    }) : undefined;
    const readBack = async (sink?: PatchReadSink) => {
        checkPatchReadGuard(sink, checkReadIdentity);
        const p = await metadataProvider(delivery, job, sink);
        if (p.title !== selected.title || p.body !== selected.body) {
            sink?.refused('selected content differs');
            return null;
        }
        const [owner, name] = b.repository.split('/');
        const query = 'query($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){number headRefOid closingIssuesReferences(first:100){nodes{url}pageInfo{hasNextPage}}}}}';
        const response = JSON.parse(await execute('gh', ['api', 'graphql', '--input', '-'], {
            cwd: store.project.repo, input: JSON.stringify({ query, variables: { owner, name, number: b.pr } }), readOnly: true, timeout: 60000,
        }));
        checkPatchReadGuard(sink, () => assertMetadataBinding(delivery, job));
        const native = response.data?.repository?.pullRequest, links = native?.closingIssuesReferences;
        const issueUrl = `https://github.com/${b.repository}/issues/${Number(b.key.slice(3))}`;
        if (response.errors?.length || native?.number !== b.pr || native.headRefOid !== b.head || !Array.isArray(links?.nodes) ||
            links.pageInfo?.hasNextPage !== false || links.nodes.length !== 1 || links.nodes[0]?.url !== issueUrl) {
            sink?.refused('native closing issue link or head differs');
            return null;
        }
        if (attested) {
            const effect = store.getEffect(id);
            if (!effect?.dispatchedAt || !effect.writer?.login) throw new Error('The attested body update lacks its own writer and dispatch');
            const history = await readDescriptionHistory(store, execute, b.pr, true);
            checkPatchReadGuard(sink, checkReadIdentity);
            const matched = matchesAttestedWrite(history, b, selected, effect.writer.login, effect.dispatchedAt);
            const observation = { revision: history.revision, edits: history.edits, contentSha256: digest({ title: history.title, body: history.body }), matched };
            store.transaction(() => {
                checkReadIdentity();
                attested.firstPostWriteHistory ??= observation;
                if (matched && attested.firstPostWriteHistory.matched && isDeepStrictEqual(attested.firstPostWriteHistory.revision, history.revision))
                    attested.postWriteRevision ??= history.revision;
            });
            if (!matched || !attested.postWriteRevision || !isDeepStrictEqual(attested.postWriteRevision, history.revision)) {
                sink?.refused('the live body history does not show the exact attested revision plus one verified edit');
                return null;
            }
        }
        return { head: b.head, title: selected.title, body: selected.body, issueUrl };
    };
    // An already valid captured body needs no provider mutation or synthetic dispatch receipt.
    if (!prior && isDeepStrictEqual(selected, b.before)) {
        await guard();
        if (!await readBack()) throw new Error('Unchanged valid metadata or native closing link is unverified');
    } else if (prior?.status === 'verified') {
        if (!await readBack()) throw new Error('Previously verified metadata changed; preserve its receipt');
    } else {
        const patch = () => execute('gh', ['api', `repos/${b.repository}/pulls/${b.pr}`, '--method', 'PATCH', '--input', '-'], {
            cwd: store.project.repo, input: JSON.stringify(b.staleDescription ? { body: selected.body } : selected), timeout: 60000,
        });
        await harnessEffect(store, job, { patchObserver, key, operation: 'github-pr-metadata', target: b.url, payload, guard, readBack,
            dispatch: async id => {
                if (patchObserver) return patchObserver.dispatch(id, patch, readBack);
                await patch();
                return readBack();
            },
        });
    }
    await metadataWorkspace(delivery, job); await metadataOwnership(delivery, job, false);
    if (attested) await verifyAttestedReviewCard(delivery, job);
    metadataClaim(delivery, job, claim);
    if (!await readBack()) throw new Error('Metadata changed before fresh review could be queued');
    r.phase = 'review'; r.publishedAfterStep ??= job.steps.length;
    delete job.reviewContext; delete job.reviewInputSha256; delete job.lastPRFingerprint;
    store.save();
}
