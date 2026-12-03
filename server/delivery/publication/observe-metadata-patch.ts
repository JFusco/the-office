import { sanitize } from '../../office/security';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { readDescriptionHistory, type DescriptionHistory } from './description-history';
import { comparePatchHistory, matchesPatchTarget } from './compare-patch-history';
import type { PatchHistoryRead, PatchObservation, PatchResponse, PatchTarget } from '../../../src/contracts/pr-metadata';

type ReadSource = NonNullable<PatchObservation['firstRead']>['source'];
export interface PatchReadSink {
    response(value: unknown): void;
    refused(reason: string): void;
    guard(check: () => void): void;
}
export type PatchRead<R> = (sink?: PatchReadSink) => Promise<R | null>;
const errorDetail = (error: unknown) => sanitize(String(error)).slice(0, 400);
const matchingField = (value: unknown, limit: number, pattern: RegExp) =>
    typeof value === 'string' && value.length <= limit && pattern.test(value) ? value : undefined;
const repositoryPattern = /^[a-z\d-]+\/[a-z\d_.-]+$/i;
const pullUrlPattern = /^https:\/\/github\.com\/[a-z\d-]+\/[a-z\d_.-]+\/pull\/[1-9]\d*$/i;
function refField(value: unknown): string | undefined {
    if (typeof value !== 'string' || value.length > 255 || value === '@' || value.endsWith('.') ||
        /[\u0000-\u0020\u007f~^:?*\[\\]/u.test(value) || value.includes('..') || value.includes('@{') ||
        value.split('/').some(part => !part || part.startsWith('.') || part.endsWith('.lock'))) return;
    return value;
}

export function checkPatchReadGuard(sink: PatchReadSink | undefined, check: () => void): void {
    if (sink) sink.guard(check);
    else check();
}

/** Project each available field independently, before the canonical reader checks target or links. */
function observedResponse(value: any, at: string): PatchResponse {
    return { at, number: Number.isSafeInteger(value?.number) && value.number > 0 ? value.number : undefined,
        url: matchingField(value?.html_url, 512, pullUrlPattern), head: matchingField(value?.head?.sha, 40, /^[a-f\d]{40}$/i),
        repository: matchingField(value?.base?.repo?.full_name, 256, repositoryPattern),
        branch: refField(value?.head?.ref), base: refField(value?.base?.ref),
        contentSha256: typeof value?.title === 'string' && typeof value?.body === 'string' ? digest({ title: value.title, body: value.body }) : undefined };
}

/** Supplemental observations use the same row. Only its first attempted post-read can fill the reserved fields. */
export function observeMetadataPatch(store: Store, execute: Execute, target: PatchTarget, matchesBaseline: (history: DescriptionHistory) => boolean,
    guardAfterHistory?: () => void) {
    const now = () => store.clock.now().toISOString();
    const snapshot = async (baseline: boolean): Promise<PatchHistoryRead> => {
        if (!baseline && guardAfterHistory) {
            try { guardAfterHistory(); }
            catch (error) { return { at: now(), unavailable: `supplemental history guard refused: ${errorDetail(error)}` }; }
        }
        try {
            const description = await readDescriptionHistory(store, execute, target.number, true), at = now();
            if (baseline) {
                if (!matchesPatchTarget(description, target)) return { at, unavailable: 'baseline target differs from the authorized change' };
                if (!matchesBaseline(description)) return { at, unavailable: 'baseline before text differs from the authorized change' };
            }
            const { title, body, lastEditedAt: _lastEditedAt, ...history } = description;
            return { at, history: { ...history, contentSha256: digest({ title, body }) } };
        } catch (error) { return { at: now(), unavailable: errorDetail(error) }; }
    };
    const read = async <R>(id: string, source: ReadSource, canonical: PatchRead<R>): Promise<R | null> => {
        const reserved = store.transaction(() => {
            const row = store.getEffect(id), observation = row?.patchObservation;
            if (!row || !observation || observation.firstRead || !['dispatching', 'uncertain'].includes(row.status)) return false;
            observation.firstRead = { source, startedAt: now(), status: 'incomplete' };
            store.putEffect(row);
            return true;
        });
        if (!reserved) return canonical();
        const update = (apply: (first: NonNullable<PatchObservation['firstRead']>) => void) => {
            store.updateEffect(id, ['dispatching', 'uncertain', 'verified'], row => {
                const first = row.patchObservation?.firstRead;
                if (first) apply(first);
            });
        };
        let refusal: string | undefined, guardRefused = false;
        try {
            const receipt = await canonical({
                response: value => {
                    const response = observedResponse(value, now());
                    update(first => { first.response ??= response; });
                },
                refused: reason => { refusal = reason; },
                guard: check => {
                    try { check(); }
                    catch (error) { guardRefused = true; throw error; }
                },
            });
            update(first => { first.content = { at: now(), outcome: receipt == null ? 'refused' : 'matched', ...(refusal ? { detail: refusal } : {}) }; });
            return receipt;
        } catch (error) {
            update(first => { first.content = { at: now(), outcome: 'failed', detail: errorDetail(error) }; });
            throw error;
        } finally {
            const after = guardRefused ? { at: now(), unavailable: 'canonical read guard refused' } : await snapshot(false);
            store.updateEffect(id, ['dispatching', 'uncertain', 'verified'], row => {
                const observation = row.patchObservation, first = observation?.firstRead;
                if (!observation || !first || !row.writer) return;
                first.after = after;
                first.comparison = comparePatchHistory(observation, row.writer);
                if (first.content?.outcome === 'matched' && first.response?.contentSha256 === target.selectedSha256 &&
                    observation.before && 'history' in observation.before && 'history' in after)
                    first.status = 'observed';
            });
        }
    };
    const dispatch = async <R>(id: string, patch: () => Promise<unknown>, canonical: PatchRead<R>) => {
        if (!store.getEffect(id)?.patchObservation) {
            await patch();
            return canonical();
        }
        if (!store.updateEffect(id, 'dispatching', row => { row.patchObservation!.invokedAt = now(); }))
            throw new Error('Metadata PATCH was settled before invocation');
        await patch();
        const returnedAt = now();
        store.updateEffect(id, ['dispatching', 'uncertain', 'verified'], row => { row.patchObservation!.returnedAt = returnedAt; });
        return read(id, 'dispatch', canonical);
    };
    return { target, snapshot: () => snapshot(true), read, dispatch };
}
export type MetadataPatchObserver = ReturnType<typeof observeMetadataPatch>;
