"""Read the supported historical command form as syntax. Never execute a saved program."""

import ast
import hashlib
import json
import re
import sys
from pathlib import Path

INPUT_LIMIT = 1024 * 1024
IDENTIFIER = re.compile(r"[A-Za-z0-9-]{1,80}\Z")
UUID = re.compile(r"[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}", re.I)
OBJECT_ID = re.compile(r"\b[0-9a-f]{20,64}\b", re.I)
SHELL_PATH = r"/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+"
EXEC_OPERANDS = {
    "git", "gh", "node", "api", "graphql", "pr", "issue", "list", "view", "GET", "POST",
    "HEAD", "log", "rev-list", "--oneline", "main", "open", "closed", "merged", "all", "sha",
    "body", "id", "html_url", "verified", "uncertain", "add issue evidence comment", ".json",
}
NODE_VALIDATOR = "const fs=require('fs');const Ajv=require('ajv');const schema=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));const obj=JSON.parse(fs.readFileSync(0,'utf8'));const a=new Ajv({allErrors:true});if(!a.validate(schema,obj)){console.error(a.errors);process.exit(1)}"
BAD_GRAPHQL = re.compile(r"\b(?:mutation|subscription)\s*(?:\{|\()", re.I)


class Refusal(ValueError):
    pass


def require(condition):
    if not condition:
        raise Refusal()


class Scope:
    def __init__(self, source):
        self.root = source["dataRoot"]
        self.repo = source["repository"]
        self.run = source["runId"]
        self.worker = source["workerId"]
        require(re.fullmatch(r"[\w.-]+/[\w.-]+", self.repo) and IDENTIFIER.fullmatch(self.run)
                and IDENTIFIER.fullmatch(self.worker) and re.fullmatch(SHELL_PATH, self.root)
                and not any(part in (".", "..") for part in self.root.split("/")))
        self.schema = f"{self.root}/sessions/{self.worker}/schema.json"
        require(source["schemaPath"] == self.schema)
        self.directory = f"{self.root}/runs/{self.run}"
        self.prior = None

    def bind_prior(self, identifier):
        require(UUID.fullmatch(identifier) and identifier != self.run and self.prior in (None, identifier))
        self.prior = identifier


def direct_commands(groups, scope):
    require([len(group) for group in groups] == [2, 3, 2])
    repo = scope.repo
    data = scope.root
    verify_branch = f"gh api repos/{repo}/branches/main --jq '{{name,sha:.commit.sha}}'"
    earlier = re.fullmatch(r"ls " + re.escape(data) + r"/runs/([^ /]+) && cat " + re.escape(data) +
                           r"/\.local/installation-rename\.json", groups[1][2])
    require(earlier is not None)
    scope.bind_prior(earlier[1])
    memory = re.fullmatch(r"cat " + re.escape(scope.schema) +
                         r" && rg -n 'CMS\.\*maintenance\|cms-drift\|follow-up' (" + SHELL_PATH + r"/\.codex/memories/MEMORY\.md)",
                         groups[0][1])
    require(memory is not None and not any(part in (".", "..") for part in memory[1].split("/")))
    require(groups[0][0] == "pwd && git remote -v && git status --short && git branch --show-current && git rev-parse HEAD && cat AGENTS.md")
    require(groups[1][0] == f"cat {data}/handover/cms-drift-pr-and-issue-follow-up-legacy-memory.md && cat {data}/handover/review-cms-vendor-drift-legacy-memory.md")
    require(groups[1][1] == f"rg --files -g AGENTS.md -g '*release*' -g OPERATING.md .github scripts | head -60 && {verify_branch} && gh auth status")
    require(groups[2] == [verify_branch, f"cat .github/workflows/release.yml && cat scripts/semantic-release-analyzer.cjs && cat {data}/runs/{scope.prior}/receipts.json"])


def literal_shape(value, scope):
    """Retain executable operands; mask only data and the exact project bindings."""
    if value in EXEC_OPERANDS or value == "" or re.fullmatch(r"--[a-z-]+|-[A-Za-z]|[a-z]+=", value):
        return value
    if value in {"/", "/zip", "/jobs", "/artifacts", "/comments", "commits/", "issues/", "/logs", "/status"}:
        return value
    if value.startswith("/verification.json.\n"):
        return "$MAINTENANCE_LEDGER"
    if value.startswith("/") and len(value.splitlines()) == 1:
        require(value in (scope.directory, f"{scope.root}/sessions/{scope.worker}", scope.schema) or
                scope.prior is not None and value == f"{scope.root}/runs/{scope.prior}" or
                re.fullmatch(r"/(?:zip|jobs|artifacts|comments|issues|pulls|check-runs)(?:[/?][\w?=&.-]*)?", value))
        return value.replace(scope.directory, "$RUN").replace(scope.root, "$DATA").replace(scope.worker, "$WORKER").replace(scope.prior or "\0", "$PRIOR")
    if value in (scope.repo, scope.repo.split("/")[0], scope.repo.split("/")[1]):
        return "$REPOSITORY" if value == scope.repo else "$OWNER" if value == scope.repo.split("/")[0] else "$NAME"
    if value.startswith("repos/"):
        require(value.startswith(f"repos/{scope.repo}/") and ".." not in value and re.fullmatch(r"[A-Za-z0-9_./?&=:+%-]+", value))
        return re.sub(r"\b\d+\b", "#", OBJECT_ID.sub("$OID", value.replace(scope.repo, "$REPOSITORY")))
    if value.startswith("query") or ("{" in value and re.fullmatch(r"[\s\w{}()$:.,!=\[\]\"@-]+", value)
                                     and ("pageInfo" in value or "state" in value or value.lstrip().startswith("}"))):
        require(not BAD_GRAPHQL.search(value))
        owner, repo = scope.repo.split("/")
        return value.replace(f'owner:"{owner}"', 'owner:"$OWNER"').replace(f'name:"{repo}"', 'name:"$NAME"')
    if value.startswith("const fs="):
        require(value.replace("\n", "") == NODE_VALIDATOR)
        return "$NODE_VALIDATOR"
    if UUID.fullmatch(value):
        require(value in (scope.run, scope.worker, scope.prior))
        return "$PRIOR" if value == scope.prior else "$RUN_ID" if value == scope.run else "$WORKER"
    if re.fullmatch(r"[\w.-]{1,100}", value):
        require(value not in (".", ".."))
        # Keep relative local name fragments and flags. Numeric identifiers are episode data.
        return re.sub(r"\d+", "#", OBJECT_ID.sub("$OID", value))
    require(not BAD_GRAPHQL.search(value))
    if re.fullmatch(r"[A-Za-z0-9_.-]{0,100}/[A-Za-z0-9_.-]{0,100}", value):
        require(value == scope.repo)
        return "$REPOSITORY"
    return value


class Shape(ast.NodeTransformer):
    def __init__(self, scope):
        self.scope = scope

    def visit_Constant(self, node):
        value = node.value
        if isinstance(value, str):
            return ast.Constant(literal_shape(value, self.scope))
        return node


def parse_heredoc(command):
    prefix = "python3 - <<'PY'\n"
    require(command.startswith(prefix) and command.rstrip("\n").endswith("\nPY"))
    source = command.rstrip("\n")[len(prefix):-3]
    require(len(source) <= 65536 and "\nPY\n" not in source)
    return ast.parse(source)


def shape(tree, scope):
    # The bodies themselves are matched byte-for-byte against both original and
    # fresh GitHub records. Their contents carry no command syntax.
    for statement in tree.body:
        if isinstance(statement, ast.Assign) and len(statement.targets) == 1 and isinstance(statement.targets[0], ast.Name) and statement.targets[0].id == "bodies":
            require(isinstance(statement.value, ast.Dict) and len(statement.value.values) == 2)
            statement.value.values = [ast.Constant("$COMMENT"), ast.Constant("$COMMENT")]
    normalized = Shape(scope).visit(tree)
    return hashlib.sha256(ast.dump(normalized, include_attributes=False).encode()).hexdigest()


def returned_comments(tree, raw, scope):
    assignment = next((row for row in tree.body if isinstance(row, ast.Assign) and len(row.targets) == 1 and
                       isinstance(row.targets[0], ast.Name) and row.targets[0].id == "bodies"), None)
    require(assignment is not None and isinstance(assignment.value, ast.Dict) and len(assignment.value.keys) == 2)
    pairs = []
    for key, value in zip(assignment.value.keys, assignment.value.values):
        require(isinstance(key, ast.Constant) and type(key.value) is int and 0 < key.value < 2 ** 53 and
                isinstance(value, ast.Constant) and isinstance(value.value, str) and 0 < len(value.value) <= 65536)
        pairs.append((key.value, value.value))
    require(len({issue for issue, _ in pairs}) == 2)
    lines = raw.splitlines()
    require(len(lines) == 2 and all(len(line) <= 4096 for line in lines))
    writes = []
    for line, (issue, body) in zip(lines, pairs):
        receipt = ast.literal_eval(line)
        require(isinstance(receipt, dict) and receipt.get("action") == "add issue evidence comment" and
                receipt.get("verified") is True and receipt.get("uncertain") is False)
        target = receipt.get("target")
        require(isinstance(target, str) and re.fullmatch(
            r"https://github\.com/" + re.escape(scope.repo) + f"/issues/{issue}" + r"#issuecomment-[1-9]\d{0,15}", target))
        writes.append({"issue": issue, "body": body, "target": target})
    return writes


def inspect(source, profile):
    scope = Scope(source)
    groups = source["commands"]
    require(len(groups) == 15)
    direct_commands(groups[:3], scope)
    comments = None
    for pair, commands in enumerate(groups[3:], start=4):
        expected = profile[str(pair)]
        require(len(commands) == len(expected))
        for command, signature in zip(commands, expected):
            tree = parse_heredoc(command)
            if pair == 12:
                comments = returned_comments(tree, source["writerOutput"], scope)
            require(shape(tree, scope) == signature)
    require(comments is not None)
    return comments


if __name__ == "__main__":
    try:
        raw = sys.stdin.buffer.read(INPUT_LIMIT + 1)
        require(len(raw) <= INPUT_LIMIT)
        profile = json.loads(Path(__file__).with_name("pre-tool-command-profile.json").read_text(encoding="utf-8"))
        print(json.dumps(inspect(json.loads(raw), profile)))
    except (AttributeError, OSError, SyntaxError, TypeError, ValueError, KeyError, StopIteration):
        print("Historical command evidence did not match the supported profile.", file=sys.stderr)
        sys.exit(1)
