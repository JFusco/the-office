import { sanitize } from '../../office/security';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { readDescriptionHistory } from './description-history';
import { comparePatchHistory } from './compare-patch-history';
import type { PatchHistoryRead, PatchObservation, PatchResponse, PatchTarget } from '../../../src/contracts/pr-metadata';

type ReadSource = NonNullable<PatchObservation['firstRead']>['source'];
export interface PatchReadSink {
    response(value: unknown): void;
    refused(reason: string): void;
}
export type PatchRead<R> = (sink?: PatchReadSink) => Promise<R | null>;
const errorDetail = (error: unknown) => sanitize(String(error)).slice(0, 400);
const stringField = (value: unknown, limit: number) => typeof value === 'string' && value.length <= limit ? value : undefined;

/** Project each available field independently, before the canonical reader checks target or links. */
function observedResponse(value: any, at: string): PatchResponse {
    return { at, number: Number.isSafeInteger(value?.number) ? value.number : undefined,
        url: stringField(value?.html_url, 512), head: stringField(value?.head?.sha, 64),
        repository: stringField(value?.base?.repo?.full_name, 256),
        branch: stringField(value?.head?.ref, 255), base: stringField(value?.base?.ref, 255),
        contentSha256: typeof value?.title === 'string' && typeof value?.body === 'string' ? digest({ title: value.title, body: value.body }) : undefined };
}

/** Supplemental observations use the same row. Only its first attempted post-read can fill the reserved fields. */
export function observeMetadataPatch(store: Store, execute: Execute, target: PatchTarget) {
    const now = () => store.clock.now().toISOString();
    const snapshot = async (): Promise<PatchHistoryRead> => {
        try {
            const { title, body, lastEditedAt: _lastEditedAt, ...history } = await readDescriptionHistory(store, execute, target.number, true);
            return { at: now(), history: { ...history, contentSha256: digest({ title, body }) } };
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
        let refusal: string | undefined, responseSeen = false, failed = false;
        try {
            const receipt = await canonical({
                response: value => { responseSeen = true; update(first => { first.response ??= observedResponse(value, now()); }); },
                refused: reason => { refusal = reason; },
            });
            update(first => { first.content = { at: now(), outcome: receipt == null ? 'refused' : 'matched', ...(refusal ? { detail: refusal } : {}) }; });
            return receipt;
        } catch (error) {
            failed = true;
            update(first => { first.content = { at: now(), outcome: 'failed', detail: errorDetail(error) }; });
            throw error;
        } finally {
            const after = failed && !responseSeen ? { at: now(), unavailable: 'canonical read failed before PR response' } : await snapshot();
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
        store.updateEffect(id, ['dispatching', 'uncertain', 'verified'], row => { row.patchObservation!.returnedAt = now(); });
        return read(id, 'dispatch', canonical);
    };
    return { target, snapshot, read, dispatch };
}
export type MetadataPatchObserver = ReturnType<typeof observeMetadataPatch>;
