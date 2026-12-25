const { execFileSync } = require('node:child_process');
const { codexArguments, codexDiscussionArguments } = require('./workers/codex');
const { claudeArguments, claudeDiscussionArguments } = require('./workers/claude');
const { workerProfile } = require('./workers/worker-profiles');
const { boundCodexArguments } = require('./workers/bound-codex');
const { slackDesktopArguments } = require('./workers/slack-desktop-tools');
const { resolveModelRoute } = require('./telemetry/model-routes');
const assert = require('node:assert/strict');

const { select } = require('./observe.cjs');

async function exercise() {
    const calls = [];
    const mock = async (program, args) => {
        assert.equal(program, 'codex');
        assert.deepEqual(args.slice(0,3), ['mcp','list','--json']);
        calls.push('inventory');
        return '[]';
    };
    async function launch(stage, role, mode = 'ordinary') {
        const profile = workerProfile(stage, mode === 'discussion' || stage === 'slack-send');
        const route = await resolveModelRoute(role, {}, async () => {
            calls.push('policy');
            return JSON.stringify({ roles: { lead: { model: 'fixture', reasoning_effort: 'high' } } });
        });
        const bound = mode === 'substitute';
        const program = bound ? 'codex' : route.provider;
        const args = program === 'claude'
            ? mode === 'discussion' ? claudeDiscussionArguments({}, 'id')
                : claudeArguments({}, 'id', profile.readOnly, [], mode === 'resume' ? 'previous' : '')
            : mode === 'discussion' ? codexDiscussionArguments('schema', '.', route)
                : codexArguments('schema', '.', profile.readOnly, bound ? {model:'fixture', effort:'high'} : route,
                    mode === 'restricted' ? '/blocked' : undefined);
        if (bound) args.push(...await boundCodexArguments({ cwd: '.' }, mock));
        args.push(...slackDesktopArguments(program, profile.name));
        select({ provider: program, model: bound ? 'fixture' : route.model, effort: bound ? 'high' : route.effort, root: __dirname, args });
        const received = execFileSync(__dirname + '/' + program, ['--no-addons', __dirname + '/stub.cjs', ...args], { encoding: 'utf8' });
        const line = received.join(' ');
        const flag = program === 'codex' ? 'exec' : '--print';
        assert.equal(received[0], flag);
        if (mode === 'discussion') assert.ok(program === 'codex' ? line.includes('shell_tool=false') : args.at(args.indexOf('--tools') + 1) === '');
        if (mode === 'resume') assert.ok(line.includes('--fork-session'));
        if (bound) assert.ok(line.includes('features.plugins=false'));
        if (mode === 'restricted') assert.ok(line.includes('office_source_review'));
        if (profile.name === 'slack-native') assert.ok(line.includes('computer_use=false'));
        calls.push([stage, mode, program, profile.name].join('/'));
    }
    await launch('plan-review','lead');
    await launch('github-implement','developer');
    await launch('github-implement','developer','resume');
    await launch('github-implement','developer','substitute');
    await launch('discussion','developer','discussion');
    await launch('discussion','lead','discussion');
    await launch('vendor-review','pm','restricted');
    await launch('brain-maintenance','pm');
    await launch('qa','qa');
    await launch('slack-send','pm');
    await launch('transition','pm');
    return calls;
}
exercise().then(calls => console.log(JSON.stringify(calls)));
