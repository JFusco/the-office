import { createHash } from 'node:crypto';
import type { WorkerContractFailure } from '../../src/contracts/work';
import { strictVendorRejectionHint } from '../../src/contracts/vendor-review-readback';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import type { Store } from '../store/store';
import { contractCli } from './contract-cli';
import { CommandFailure } from './process';
import { assertWorkerSchema } from './structured-output';

const sha = (text: string) => createHash('sha256').update(text).digest('hex');
const CODEX_INPUT_LIMIT = 1_048_576;
const enabled = () => process.env.OFFICE_WORKER_CONTRACT_CHECKS !== '0';
type Provider = WorkerContractFailure['provider'];
type Category = WorkerContractFailure['category'];

/** The pre-conversion caller's object is never the evidence. Check the emitted schema and bind
 * the final adapter argument to those same bytes immediately before the process starts. */
export function workerContract(store: Store, provider: Provider, stage: string, schema: object, worker: string,
    initialModel: string | null, stores?: ReadonlyMap<string, Store>) {
    const checking = enabled(), wire = JSON.stringify(schema), schemaSha256 = sha(wire);
    let cli: ReturnType<typeof contractCli> | undefined, model = initialModel;
    const key = (category: Category, executable: ReturnType<typeof contractCli>) =>
        sha(JSON.stringify([provider, executable.identity, executable.version, model, stage, schemaSha256, category]));
    const active = (id: string) => [store, ...Array.from(stores?.values() ?? [])].some(entry =>
        entry.state.workerContracts?.some(row => row.id === id && !row.compatible));
    const remember = (category: Category, executable: ReturnType<typeof contractCli>) => {
        const id = key(category, executable), dispatched = category === 'schema-refused';
        if (!active(id)) {
            const record: WorkerContractFailure = { id, provider, model, cliVersion: executable.version, stage, schemaSha256,
                category, dispatched, at: store.clock.now().toISOString(), evidence: category === 'invalid-schema' ? 'schema:' + schemaSha256 : 'worker:' + worker };
            (store.state.workerContracts ??= []).push(record);
            store.save();
        }
        return id;
    };
    try { assertWorkerSchema(provider, schema, checking); }
    catch (error) { if (checking) remember('invalid-schema', contractCli(provider)); throw error; }

    let previous: WorkerContractFailure | undefined;
    return {
        before(args: readonly string[], input: string, path: string) {
            const modelIndex = args.indexOf('--model');
            model = modelIndex >= 0 ? args[modelIndex + 1] ?? null : null;
            cli = contractCli(provider);
            previous = undefined;
            if (!checking && !store.state.workerContracts?.length) return;
            const flag = provider === 'claude' ? '--json-schema' : '--output-schema', index = args.indexOf(flag);
            const value = args[index + 1];
            const actual = provider === 'codex' && value === path ? readBoundedNoFollowSync(path, Buffer.byteLength(wire), { singleLink: true }) : null;
            if (index < 0 || args.lastIndexOf(flag) !== index ||
                (provider === 'claude' ? value !== wire : !actual || !('sha256' in actual) || actual.sha256 !== schemaSha256)) {
                if (!checking) return;
                throw new CommandFailure('Worker schema argument no longer matches the validated assignment', 'ownership', false);
            }
            const id = key('schema-refused', cli);
            if (!checking) {
                // A separately authorized ordinary run can prove compatibility during rollback.
                // Only a direct, persisted response for this exact contract counts.
                previous = store.state.workerContracts?.find(row => row.id === id && !row.compatible);
                return;
            }
            // Codex limits Unicode characters. Count only when UTF-16 length reaches the limit.
            if (provider === 'codex' && input.length > CODEX_INPUT_LIMIT) {
                let count = 0;
                for (const _ of input) if (++count > CODEX_INPUT_LIMIT) {
                    const contractId = remember('input-limit', cli);
                    throw Object.assign(new CommandFailure('Worker input exceeds the Codex character limit', 'other', false), { contractId });
                }
            }
            if (active(id)) throw Object.assign(new CommandFailure(
                'Provider refused this worker schema. Change the contract or verify compatibility. Reference ' + id, 'other', false), { contractId: id });
        },
        refused(error: unknown) {
            if (!cli || !(error instanceof CommandFailure) || !error.schemaRefused || !error.dispatched || error.interrupted ||
                !error.nativeExitCode || error.code || !['other', 'uncertain-effect'].includes(error.category)) return false;
            // Keep provider prose in private artifacts and preserve the original execution disposition.
            const id = key('schema-refused', cli);
            // Keep the existing strict-schema read-back route recognizable using fixed text.
            const message = provider === 'codex' && strictVendorRejectionHint(error.message)
                ? "codex exited 1: Invalid schema for response_format 'codex_output_schema': provider rejected the strict schema."
                : 'Provider refused the worker response schema.';
            const diagnostic = new CommandFailure(message + ' Contract reference ' + id, error.category, error.dispatched);
            diagnostic.schemaRefused = error.schemaRefused;
            diagnostic.nativeExitCode = error.nativeExitCode;
            diagnostic.retryAt = error.retryAt;
            if (checking) {
                try { diagnostic.contractId = remember('schema-refused', cli); }
                catch { /* The shared diagnostic stays bounded even if the ledger save fails. */ }
            }
            return diagnostic;
        },
        compatible() {
            if (previous) previous.compatible = { at: store.clock.now().toISOString(), worker };
        },
    };
}
