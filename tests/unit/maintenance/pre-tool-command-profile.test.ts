import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { readHistoricalWrapper } from '../../../server/maintenance/pre-tool-command-inventory';

test('literal approval, prefix and limits match the historical wrapper and reject executable additions', () => {
    const first = 'text(await tools.exec_command({cmd:"synthetic", max_output_tokens:1000, sandbox_permissions:"require_escalated", justification:"read", prefix_rule:["gh","api"]}));';
    const second = 'text(await tools.exec_command({cmd:"read", max_output_tokens:4500}));';
    expect(readHistoricalWrapper(first + second, 3)).toEqual(['synthetic', 'read']);
    for (const change of [first.replace('"api"', '"issue"'), first.replace('1000', '1001'), first.replace('"synthetic"', '"a" + other()'), first.replace('text(', 'text?.('), first + first]) {
        expect(() => readHistoricalWrapper(change + second, 3)).toThrow();
    }
});

test('the historical parser inspects syntax and verifies writer receipts without executing retained code', () => {
    const path = resolve('server/maintenance/pre-tool-command-inventory.py');
    const script = String.raw`
import importlib.util, pathlib, sys
spec = importlib.util.spec_from_file_location("proof", sys.argv[1])
proof = importlib.util.module_from_spec(spec)
spec.loader.exec_module(proof)
data = "/synthetic/office"
run = "run-synthetic"
worker = "worker-synthetic"
prior = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee"
repo = "Fixture/Project"
schema = f"{data}/sessions/{worker}/schema.json"
verify = f"gh api repos/{repo}/branches/main --jq '{{name,sha:.commit.sha}}'"
commands = [
    ["pwd && git remote -v && git status --short && git branch --show-current && git rev-parse HEAD && cat AGENTS.md",
     f"cat {schema} && rg -n 'CMS.*maintenance|cms-drift|follow-up' /synthetic/home/.codex/memories/MEMORY.md"],
    [f"cat {data}/handover/cms-drift-pr-and-issue-follow-up-legacy-memory.md && cat {data}/handover/review-cms-vendor-drift-legacy-memory.md",
     f"rg --files -g AGENTS.md -g '*release*' -g OPERATING.md .github scripts | head -60 && {verify} && gh auth status",
     f"ls {data}/runs/{prior} && cat {data}/.local/installation-rename.json"],
    [verify, f"cat .github/workflows/release.yml && cat scripts/semantic-release-analyzer.cjs && cat {data}/runs/{prior}/receipts.json"]
]
source = dict(repository=repo, dataRoot=data, runId=run, workerId=worker, schemaPath=schema)
scope = proof.Scope(source)
proof.direct_commands(commands, scope)
original = commands[0][1]
for injected in ["/synthetic/" + chr(96) + "command" + chr(96), "/synthetic/$(command)", "/synthetic/~name", "/synthetic/../other"]:
    commands[0][1] = original.replace("/synthetic/home", injected)
    try:
        proof.direct_commands(commands, scope)
    except proof.Refusal:
        pass
    else:
        raise AssertionError("nonliteral memory path accepted")
commands[0][1] = original
commands[1][0] += " && gh issue comment synthetic"
try:
    proof.direct_commands(commands, scope)
except proof.Refusal:
    pass
else:
    raise AssertionError("unexpected command accepted")
bodies = """python3 - <<'PY'
bodies = {101:"one", 102:"two"}
raise RuntimeError("This program must never run")
PY"""
tree = proof.parse_heredoc(bodies)
out = "\n".join(repr(dict(verified=True, uncertain=False, action="add issue evidence comment", target=f"https://github.com/{repo}/issues/{issue}#issuecomment-{issue+100}")) for issue in [101,102])
assert proof.returned_comments(tree, out, scope)[1]["body"] == "two"
assert proof.shape(tree, scope) != proof.shape(proof.parse_heredoc(bodies.replace("raise RuntimeError", "print")), scope)
try:
    proof.returned_comments(proof.parse_heredoc(bodies), out + "\nextra", scope)
except proof.Refusal:
    pass
else:
    raise AssertionError("unexpected result accepted")
`;
    const result = spawnSync('python3', ['-I', '-S', '-B', '-c', script, path], { encoding: 'utf8' });
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
});
