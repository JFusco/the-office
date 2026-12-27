import { generateKeyPairSync, randomUUID } from 'node:crypto';
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, vi } from 'vitest';
import { InFlightOperations } from '../../../../server/office/in-flight-operations';
import * as processRunner from '../../../../server/workers/process';
import { digest } from '../../../../server/knowledge/digest';
import { readRequest } from '../../../../server/knowledge/brain/harper-source';
import { sampleReview } from '../../../browser/fixtures/harper/retrospectives';
import { examples } from '../../../browser/fixtures/harper/suggestions';
import { knowledgeStore } from '../knowledge-fixture';

const cleanup: (() => void)[] = [];
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    cleanup.splice(0).forEach(close => close());
});

export function fixture(mode: 'live' | 'shadow' = 'shadow', projectName = examples[0].project, destination?: string) {
    const review = sampleReview({ ...examples[0], project: projectName, proof: undefined, coverage: 'gap', practice: 'return focus to a logical fallback',
        why: 'preserve keyboard navigation', when: 'A dialog loses its opener.', check: 'Check keyboard focus after removal.' });
    const { context, done, store } = review;
    cleanup.push(review.close);
    delete context.preview;
    vi.stubEnv('OFFICE_HARPER_AUTHORITY_ROOT', undefined);
    for (const key of ['PREVIEW', 'INBOX', 'SEND']) vi.stubEnv('OFFICE_HARPER_' + key, '1');
    const directory = realpathSync(store.dataRoot);
    const area = (name: string) => {
        const path = join(directory, name);
        mkdirSync(path, { recursive: true, mode: 0o700 });
        return path;
    };
    const root = destination ?? area('destination');
    const release = area('release');
    area('release/scripts/lib/leaf');
    const file = (path: string, content: string | Buffer) => writeFileSync(path, content, { mode: 0o600 });
    const entries = ['receiver.mjs', 'scripts/lib/leaf/paths.mjs', 'settings.json'];
    const files = entries.map(path => {
        const content = path === 'settings.json' ? '{}' : '// inert fixture';
        file(join(release, path), content);
        return { path, sha256: digest(content) };
    });
    const destinationSha256 = digest(root);
    const manifest = JSON.stringify({ version: 1, destinationSha256, files });
    file(join(release, 'manifest.json'), manifest);
    const { id: project, repository, repo: checkout } = store.project;
    const { publicKey, privateKey } = generateKeyPairSync('ed25519');
    const grantId = randomUUID();
    file(join(directory, 'harper-inbox.json'), JSON.stringify({ version: 1, producer: 'harper', project, repository,
        checkout, destination: 'brain-private-inbox', destinationSha256, mode, grantId }));
    const config = { version: 1, grantId, mode, destinationSha256, release, releaseSha256: digest(manifest),
        publicKey: publicKey.export({ type: 'spki', format: 'der' }).toString('base64url') };
    const authorize = () => file(join(directory, 'harper-sender.json'), JSON.stringify(config));
    authorize();
    file(join(directory, 'harper-sender.pk8'), privateKey.export({ type: 'pkcs8', format: 'der' }));
    const parent = 'a'.repeat(40);
    vi.spyOn(processRunner, 'command').mockImplementation(async (_, args) => args[0] === 'rev-list'
        ? [done.mergeCommit, parent, done.head].join(' ')
        : `:000000 100644 ${'0'.repeat(40)} ${parent} A\0src/dialog.ts\0`);
    const target = knowledgeStore({ id: 'brain', name: 'Brain', provider: 'github', repository: 'JFusco/brain', repo: root, target: 'main' });
    cleanup.push(target.close);
    const brain = target.store;
    const stores = new Map([[project, store], ['brain', brain]]);
    const operations = new InFlightOperations();
    const requestId = () => String(store.db.prepare('SELECT request FROM harper_inbox_requests').get()?.request);
    const request = () => readRequest(store, requestId())!;
    const receipt = (status: string) => JSON.stringify({ version: 1, requestId: requestId(), mode,
        lessonSha256: String(store.db.prepare('SELECT lesson FROM harper_inbox_requests').get()?.lesson), status }) + '\n';
    const effects = () => store.db.prepare('SELECT body FROM effects').all().map(row => JSON.parse(String(row.body)));
    return { ...review, directory, config, publicKey, brain, authorize, receipt, request, requestId, stores, operations, effects };
}
