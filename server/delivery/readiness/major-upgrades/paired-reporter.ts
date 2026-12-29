import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { ownedPath, readArtifact, rootArtifact } from '../../../store/readback-evidence';
import type { Selection } from './paired-selection';

const destination = '.test-home/paired-results.json';
const reporter = '.test-home/events.mjs', config = '.test-home/paired.config.mjs';
const vitestReporter = '.test-home/vitest-results.mjs';
const vitestPreload = '.test-home/vitest-completion.mjs';
const completion = 'OFFICE_TEST_REPORT_SHA256=';
const completionHook = 'office.pairedReporterComplete';
const reportLimit = 8 * 1024 * 1024;

// Node forwards a test's own console output as test:stdout. It can never supply a result event.
// Direct the event document to its own file. Node's streamed file destination requires fsync even in permission mode.
const events = `import { writeFileSync } from "node:fs";
import { createHash } from 'node:crypto';
export default async function* report(source) {
    const records = [];
    for await (const { type, data } of source) {
        const { file, line, column, nesting } = data;
        if (type === 'test:pass' || type === 'test:fail') {
            const { name, details, skip, todo } = data;
            records.push({ type, data: { file, line, column, nesting, name, details: { type: details?.type }, skip, todo } });
        } else if (type === 'test:plan' && nesting > 0) {
            records.push({ type, data: { file, line, column, nesting, count: data.count } });
        } else if (type === 'test:summary') {
            const { success, counts: { tests, passed, failed, cancelled } } = data;
            records.push({ type, data: { file, success, counts: { tests, passed, failed, cancelled } } });
        }
    }
    const report = JSON.stringify(records);
    writeFileSync("${destination}", report);
    yield '\\n${completion}' + createHash('sha256').update(report).digest('hex') + '\\n';
}`;

// Install before Vitest evaluates project code. Worker threads can inherit --import.
const vitestExitGuard = `import { writeSync } from 'node:fs';
import { isMainThread } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
if (isMainThread) {
    // Only this invocation owns the reporter. A setup helper fork inherits execArgv by default.
    const ownArgument = '--import=' + fileURLToPath(import.meta.url);
    process.execArgv = process.execArgv.filter(arg => arg !== ownArgument);
    let complete = false;
    globalThis[Symbol.for('${completionHook}')] = () => { complete = true; };
    process.on('exit', code => {
        if (code !== 0 || complete) return;
        process.exitCode = 1;
        writeSync(2, 'Vitest exited before the paired reporter completed\\n');
    });
}`;

// Capture Vitest's native serialization through a reporter-local logger.
const vitestEvents = (outputFile: string) => `import { JsonReporter } from 'vitest/node';
import { createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
const outputFile = ${JSON.stringify(outputFile)};
// Each revision supplies its own Vitest. Follow its native writer, even when both hooks are dispatched.
const finish = typeof JsonReporter.prototype.onTestRunEnd === 'function' ? 'onTestRunEnd' : 'onFinished';
const capture = finish === 'onTestRunEnd';
export default class PairedReporter extends JsonReporter {
    constructor(options) { super(capture ? { ...options, outputFile: '', stdout: true } : { ...options, outputFile }); }
    async #serialize(args) {
        const ctx = this.ctx;
        let report;
        this.ctx = { config: ctx.config, snapshot: ctx.snapshot, logger: {
            warn: ctx.logger.warn.bind(ctx.logger),
            log: value => { report = value; },
        } };
        try { await super[finish](...args); }
        finally { this.ctx = ctx; }
        if (typeof report !== 'string' || report.length === 0) throw Error('Native test report is missing or empty');
        if (Buffer.byteLength(report) > ${reportLimit}) throw Error('Native test report exceeds its size limit');
        return report;
    }
    async [finish](...args) {
        let report;
        if (capture) report = await this.#serialize(args);
        else {
            await super[finish](...args);
            if (statSync(outputFile).size > ${reportLimit}) throw Error('Native test report exceeds its size limit');
            report = readFileSync(outputFile);
        }
        const digest = createHash('sha256').update(report).digest('hex');
        if (capture) {
            writeFileSync(outputFile, report);
            this.ctx.logger.log('JSON report written to ' + outputFile);
        }
        await new Promise((resolve, reject) => {
            process.stderr.write('\\n${completion}' + digest + '\\n', error => error ? reject(error) : resolve());
        });
        globalThis[Symbol.for('${completionHook}')]?.();
    }
}`;

// Selecting by CLI name still initializes unrelated Storybook plugins. Keep the original Node project and its hooks.
const nodeProject = `import original from "../vitest.config.js";
const projects = original.test.projects.filter(project => project?.test?.name === "node");
if (projects.length !== 1 || projects[0].test.browser?.enabled) throw Error("Expected one Node project");
export default { ...original, test: { ...original.test, projects } };`;

export function testCommand({ runner, files }: Selection, cwd?: string) {
    // Receipts use archive-relative paths. Dispatch resolves the adapter before Vitest applies its configured root.
    return runner === 'node' ? ['--test', '--test-reporter=tap', '--test-reporter-destination=stdout',
        '--test-reporter=./' + reporter, '--test-reporter-destination=stderr', ...files]
        : ['--import=' + (cwd ? resolve(cwd, vitestPreload) : './' + vitestPreload),
            'node_modules/vitest/vitest.mjs', 'run', '--reporter=tap', '--reporter=' + (cwd ? resolve(cwd, vitestReporter) : './' + vitestReporter),
            '--pool=threads', ...(runner === 'vitest-node' ? ['--config=' + config] : []), ...files];
}

/** Observe one complete digest frame on stderr without retaining other output. */
function reportCompletion() {
    let prefix = '', digest: string | undefined, frames = 0;
    const limit = completion.length + 64;
    const onOutput = (stream: 'stdout' | 'stderr', chunk: string) => {
        if (stream !== 'stderr') return;
        const lines = chunk.split('\n');
        for (const [index, line] of lines.entries()) {
            prefix += line.slice(0, limit + 1 - prefix.length);
            if (index === lines.length - 1) break;
            if (prefix.startsWith(completion)) {
                frames++;
                digest = prefix.slice(completion.length);
            }
            prefix = '';
        }
    };
    const read = () => {
        if (frames !== 1 || prefix.startsWith(completion) || !digest || !/^[a-f0-9]{64}$/.test(digest))
            throw Error('Expected one complete test reporter digest');
        return digest;
    };
    return { onOutput, read };
}

/** An empty, exclusive destination for this invocation. */
export function prepareReporter(cwd: string, { runner }: Selection) {
    ownedPath({ dataRoot: cwd }, resolve(cwd, '.test-home'));
    const create = (name: string, content: string) => {
        const path = resolve(cwd, name);
        writeFileSync(path, content, { flag: 'wx', mode: 0o600 });
        return rootArtifact(cwd, path);
    };
    const adapters = runner === 'node' ? [create(reporter, events)]
        : [create(vitestPreload, vitestExitGuard), create(vitestReporter, vitestEvents(resolve(cwd, destination)))];
    if (runner === 'vitest-node') adapters.push(create(config, nodeProject));
    const report = create(destination, '');
    const observation = reportCompletion();
    const read = () => {
        const { bytes, file } = readArtifact({ dataRoot: cwd }, report.path);
        if (!isDeepStrictEqual(report.ownership, file.ownership) || adapters.some(adapter => !isDeepStrictEqual(adapter, rootArtifact(cwd, adapter.path))))
            throw Error('Paired test reporter changed');
        if (bytes.length === 0) throw Error('Native test report is missing or empty');
        if (observation.read() !== file.sha256) throw Error('Native test report changed after reporter completion');
        try { return JSON.parse(bytes.toString()) as unknown; }
        catch { throw Error('Native test report is malformed JSON'); }
    };
    return { read, onOutput: observation.onOutput, protectedPaths: adapters.map(adapter => adapter.path) };
}
