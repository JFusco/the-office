'use strict';

const { hasCanonicalWikiBody } = require('../validate_wiki_pr_body.cjs');

// The exact pull request Sync context wiki (.github/workflows/wiki-sync.yml) opens for one merged PR.
const branchPattern = /^bot\/wiki-sync\/([1-9]\d*)$/;
const generated = new Set(['wiki/connections.md', 'scripts/wiki/graph/data/graph.json']);
const journal = /^wiki\/journal\/[^/]+\.md$/;

const sourcePR = ref => (typeof ref === 'string' && branchPattern.exec(ref)?.[1]) || undefined;
const title = source => 'docs(wiki): reconcile PR #' + source;
const body = source => 'Automated, reviewable wiki reconciliation for merged PR #' + source + '.';

// The reconcile step adds or updates journal entries; build-graph rewrites the two generated files.
function wikiSyncFiles(files) {
  return files.length > 0 && files.every(file => ['added', 'modified'].includes(file.status)
    && (generated.has(file.filename) || journal.test(file.filename)));
}

// The list-response identity, checked before any per-PR request so a fork or impostor costs nothing more.
function hasWikiSyncIdentity(pull, repository) {
  const source = sourcePR(pull?.head?.ref);
  if (!source || pull.state !== 'open' || pull.draft !== false) return false;
  if (pull.base?.ref !== 'main' || pull.head?.repo?.full_name !== repository) return false;
  return pull.title === title(source) && pull.body === body(source);
}

// `pull` is the REST pull request (numeric `user.id`), `files` its REST changed-file list.
function isWikiSyncPR(pull, files, repository) {
  if (!hasWikiSyncIdentity(pull, repository) || !wikiSyncFiles(files)) return false;
  return hasCanonicalWikiBody({ repository: { full_name: repository }, pull_request: pull },
    () => files.map(file => file.filename));
}

// `view` is a `gh pr view` read of the same pull request; it must still be the PR that qualified.
function sameWikiSyncPR(view, pull) {
  const source = sourcePR(pull.head.ref);
  return view.state === 'OPEN' && view.isDraft === false && view.isCrossRepository === false
    && view.headRefName === pull.head.ref && view.baseRefName === 'main'
    && view.headRefOid === pull.head.sha && view.title === title(source) && view.body === body(source);
}

module.exports = { sourcePR, hasWikiSyncIdentity, isWikiSyncPR, sameWikiSyncPR };
