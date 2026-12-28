# Requirements and setup

- Node.js 24.15–24.x with Corepack. Install the pnpm version pinned in
  `package.json` before running the offline tests.
- Local Codex and Claude CLIs with their existing authenticated connections.
- GitHub CLI, and the relevant native Jira/Azure tools for configured projects.
- Installed Brain, Jira Ticket Creator, and QA Team workflows where those native stages are used.

On macOS, session context capture can use the system Python 3 and the public
descriptor-based filesystem clone API to obtain a coherent private snapshot while
a chat appends. If that optional primitive is unavailable, the strict portable
capture remains in use; changing or incomplete input never establishes ownership.
For a growing Codex chat, the next capture hashes all previously observed bytes
before reusing its derived parser checkpoint and folding new records. Changed
prefixes are parsed completely again. Checkpoints retain no transcript bytes or
file handles; session/project identity, complete records and the five-second
read deadline still apply.

```sh
corepack enable && corepack install
pnpm install
mkdir -p .local
cp office-config.example.json .local/office-config.json
```

Edit the private configuration for your repositories, account, project boards, base branches, and existing human holds. `delivery.concurrency` (1 to 3, default 1) lets that many delivery stages from different projects run at once; each project still runs one stage at a time and each worker role one stage at a time. Hands-off `independent-checks` validation runs the repository's `verify:ci` script in the harness unless a project lists its own `checks` (argv commands with optional `timeoutMs`); browser validation, repairs and any check the harness cannot finish stay with Riley. Keep credentials in their native authenticated tools. `.local`, environment files, databases, logs, sessions, and artifacts are ignored by Git.

A project entry may carry an optional `policy` block; leave it out and the project behaves as it did before.

| Key | Default | Meaning |
| --- | --- | --- |
| `policy.merge` | `harness` on GitHub, `human` on Jira/Azure | A ceiling. Under `human` the Office never merges, whatever the Settings switch or a saved approval says. `harness` still needs that switch or an exact-head approval. Jira/Azure accepts only `human`. |
| `policy.handsOff` | `false` (`true` for `brain` and `cms-field-vocabulary`) | The harness, not a model, creates the candidate, publishes, promotes and closes out. GitHub only. |
| `policy.checkpoint.hour` | `17` (`9` for `cec`, `15` for `cms-field-vocabulary`) | Hour of the daily checkpoint, 0 to 23, America/New_York. |
| `policy.checkpoint.weekends` | `true` (`false` for `cec`) | Whether the checkpoint also runs on Saturday and Sunday. |
| `policy.holds` | none | Human holds for this project only, keyed by ticket key; the top-level `holds` still applies to every project as before. |

The checkpoint settings control the calendar for Azure mailbox intake, Brain, CMS Field Vocabulary and the registered Accessibility Standards source scan. Adding a checkpoint time to a delivery-only GitHub project leaves its assignment listener active without scheduling daily maintenance.

A top-level `GH-…` hold stops that issue number in every GitHub project, so put GitHub holds in the owning project's `policy.holds` instead.

A mistake stops start-up and names the project and key, for example `Project "web": policy.merge must be "human" or "harness"`.

### Office GitHub App

The optional `githubApp` block lets a GitHub write route move from your stored `gh` login to the Office's own
GitHub App, one project and operation at a time. It holds public identifiers only: the App and installation
ids, the bot login, each project's `repository` and `repositoryId`, the key-source selector
`{ "kind": "keychain", "service": "…", "account": "…" }` (the key itself stays in the Keychain) and
`writes[projectId][operation]`. Leave it out and every write uses your `gh` login exactly as before.

A route moves only through a recorded trial and an explicit promotion, and comes back only through a rollback
that names its current activation Effect:

```json
"writes": {
  "the-office": {
    "issue-close": { "mode": "operator", "revokes": "harness:job-1:issue-close:5" }
  }
}
```

To try the App again after that rollback, the next trial names the same revocation:

```json
"issue-close": { "mode": "qualify", "effectId": "harness:job-2:issue-close:9", "installationId": 12345678,
  "repositoryId": 1, "adapter": "github-issue-close", "target": "https://github.com/JFusco/the-office/issues/9",
  "beforeDigest": "…", "expectedDigest": "…", "revokes": "harness:job-1:issue-close:5" }
```

On a route that was ever activated, removing the entry, removing the block or writing bare `"operator"` holds
its writes rather than falling back. See [GitHub write identity](office-process.md#github-write-identity).


### Add a Jira/Azure project

A Jira/Azure project is configured entirely from its own entry, with `jira`, `azure` and `prompt` blocks. All three are required. Every value below is a placeholder:

```json
{
  "id": "acme",
  "name": "Acme",
  "provider": "azure",
  "repo": "/absolute/path/to/acme-web",
  "repository": "acme-web",
  "target": "develop",
  "jira": {
    "site": "https://acme.atlassian.net",
    "cloudId": "your-cloud-id",
    "account": "your-jira-account-id",
    "projectKey": "ACME",
    "board": 12,
    "twgProfile": "acme",
    "credentialAccount": "you@acme.example",
    "statuses": { "intake": [{ "name": "To Do", "id": "10000" }] }
  },
  "azure": {
    "organization": "https://dev.azure.com/acme",
    "project": "Acme",
    "repositoryId": "your-repository-guid",
    "deployment": { "subscription": "your-subscription-id", "resourceGroup": "acme-rg", "containerApp": "acme-web-dev", "healthy": "http-ok" }
  },
  "prompt": { "authority": "What this project's owner has approved the Office to do, and what it must never do." }
}
```

| Key | Default | Meaning |
| --- | --- | --- |
| `jira.site` | required | Jira site, an HTTPS origin. |
| `jira.cloudId` | required | Atlassian cloud id of that site. |
| `jira.account` | required | Jira account id the Office works as; tickets must be assigned to it. |
| `jira.projectKey` | required | Uppercase key of the Jira project (`ACME` owns `ACME-12`). Unique across projects; `GH` is reserved. |
| `jira.twgProfile` | required | Saved TWG login profile for this project's Jira calls. |
| `jira.credentialAccount` | required | Keychain account of the `the-office-jira` token used for Blocked parking. |
| `jira.statuses.intake` | required | Statuses work is picked up from, as `{ "name", "id" }`; the first is the default pickup. |
| `jira.board` | required unless `jira.intakeListUrl` is given | Jira board whose membership is intake. |
| `jira.intakeListUrl` | none | Same-site `/jira/software/c/projects/<KEY>/list?jql=…` list that replaces the board. |
| `jira.statuses.stages` | Workflow defaults | Status each stage moves to: `understand` In Progress, `code-review` and `repair-review` Code Review, `preview` Ready for QA, `qa` and `retest` QA. Give only the ones that differ. |
| `jira.statuses.readyForStaging` | `Ready for Staging` | Status after the PR checks pass. |
| `jira.statuses.blocked` | `Blocked` | Status a parked ticket moves to. Must differ from every intake and stage status. |
| `jira.htmlFallback` | `false` | Whether documented HTML may be written when Jira's ADF format is unavailable. |
| `azure.organization` | required | Azure DevOps organization URL. |
| `azure.project` | required | Azure DevOps project. |
| `azure.repositoryId` | required | Repository id (not its name). |
| `azure.deployment.subscription` | required | Azure subscription of the Container App the Office observes. |
| `azure.deployment.resourceGroup` | required | Resource group of that Container App. |
| `azure.deployment.containerApp` | required | Name of that Container App. |
| `azure.deployment.healthy` | required | `cos` (2xx plus the COS health JSON) or `http-ok` (any 2xx). |
| `azure.deployment.container` | `containerApp` | Container whose image identifies the deployed build. |
| `azure.deployment.environment` | `staging` | Name of the observed environment. |
| `azure.deployment.healthPath` | `/api/health` | Health endpoint path on the app. |
| `prompt.authority` | required | The AUTHORITY sentences every delivery assignment carries. Supply the authority approved for this project. |
| `prompt.preview` | none | Guidance for starting a browser preview. |

Any other key, or a GitHub project with one of these blocks, stops start-up.

Existing installations can keep their original top-level `cec` configuration or use its canonical name, `legacyJira`. Specify one spelling. The original project retains its historical workflow and may also carry `jira` and `azure` blocks, given together (`jira.twgProfile` and `jira.credentialAccount` are optional there), whose identity keys must equal the matching field of that block, with `jira.projectKey` `CEC`. It keeps its built-in statuses and prompt text: `jira.statuses`, `jira.htmlFallback` and `prompt` are not accepted on `cec`.

```sh
pnpm dev
```

The service binds to localhost on port 4318. Project, repository, base, and provider bindings stay fixed for each assignment. Switching the visible project changes the view; it does not change a worker's authority.

To use an assigned-issue project list after removing a board, set
the project’s `jira.intakeListUrl` (or `legacyJira.intakeListUrl` on the original installation) to the same-site `/jira/software/c/projects/<KEY>/list?jql=…` URL
whose query selects `project = <KEY> AND assignee = <configured account>` ordered by
`cf[<field ID>] ASC` or `DESC`. Office validates that scope, uses paginated JQL reads,
and shows the list link. Omit this setting to retain board/filter/backlog reads.
There is no automatic fallback after a board access error. Parent-only pickup,
exact status, holds, competing ownership and provider read-back gates still apply.

Continue with [development and verification](development.md) or [Office operations](operations.md).
