import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** A disposable project using the two unmodified Graphify programs shared with CMS. No model or external remote. */
export function seedGraphifyProject(repo: string) {
    mkdirSync(resolve(repo, '.husky'), { recursive: true });
    for (const name of ['post-commit', 'post-checkout']) copyFileSync(resolve('.husky', name), resolve(repo, '.husky', name));
    mkdirSync(resolve(repo, '.github/workflows'), { recursive: true });
    copyFileSync(resolve('.github/workflows/graphify-refresh.yml'), resolve(repo, '.github/workflows/graphify-refresh.yml'));
    mkdirSync(resolve(repo, 'graphify-out'), { recursive: true });
    writeFileSync(resolve(repo, 'graphify-out/graph.html'), '<p>Published fixture snapshot</p>\n');
}
