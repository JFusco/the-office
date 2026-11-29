// Builds the Overseer's reader guest images offline (#803): a maintainer's host step on the designated
// Mac, on the shared check slot. It admits the recorded inputs from a content-addressed folder, boots
// the disposable networkless builder guest through the signed guest launcher for two independent
// builds, compares their kernel.Image, initrd.cpio and root.squashfs byte for byte, and publishes them
// into a fresh folder. It fetches nothing and runs no provider. See docs/overseer.md.
//
//   pnpm build:guest-image -- --inputs <dir> --out <new dir> --launcher <published path> --launcher-sha256 <published digest> \
//       --claude-model <model> --claude-effort <effort> --codex-model <model> --codex-effort <effort>
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGuestImage, publishedLauncher } from '../server/overseer/guest/image/build-image.ts';
import { readerRecipes } from '../server/overseer/guest/image/reader-recipes.ts';
import { repositoryFiles } from '../server/overseer/guest/image/repository-files.ts';

const REPOSITORY = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FLAGS = ['--inputs', '--out', '--launcher', '--launcher-sha256', '--claude-model', '--claude-effort', '--codex-model', '--codex-effort', '--deadline'];

export function parseArguments(argv) {
    const args = argv.filter(arg => arg !== '--'), values = {};
    for (let index = 0; index < args.length; index += 2) {
        const flag = args[index], value = args[index + 1];
        if (!FLAGS.includes(flag) || value === undefined || value.startsWith('--') || flag in values) throw new Error(`usage: build-guest-image.mjs ${FLAGS.map(name => `${name} <value>`).join(' ')}`);
        values[flag] = value;
    }
    for (const flag of FLAGS.filter(name => name !== '--deadline')) if (!(flag in values)) throw new Error(`${flag} is required`);
    const deadline = Number(values['--deadline'] ?? 600);
    return {
        inputs: resolve(values['--inputs']), out: resolve(values['--out']), launcherPath: values['--launcher'], launcherSha256: values['--launcher-sha256'],
        choices: {
            claude: { model: values['--claude-model'], effort: values['--claude-effort'], deadlineSeconds: deadline },
            codex: { model: values['--codex-model'], effort: values['--codex-effort'], deadlineSeconds: deadline },
        },
    };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const options = parseArguments(process.argv.slice(2));
        const hostBuild = execFileSync('/usr/bin/sw_vers', ['-buildVersion'], { encoding: 'utf8' }).trim();
        const report = await buildGuestImage({
            inputs: options.inputs, out: options.out, launcher: publishedLauncher(options.launcherPath, options.launcherSha256), hostBuild,
            repository: repositoryFiles(REPOSITORY), recipes: readerRecipes(options.choices).files, variant: { kind: 'production' },
            log: event => console.error(JSON.stringify(event)),
        });
        console.log(JSON.stringify({ recipeSha256: report.recipeSha256, hostChecks: report.hostChecks, published: report.published, artifacts: report.builds[0].artifacts }));
        if (!report.published) process.exitCode = 1;
    } catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        process.exitCode = 1;
    }
}
