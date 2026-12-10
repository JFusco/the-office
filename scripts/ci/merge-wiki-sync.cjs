'use strict';

const { execFileSync } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const { mergeCheckState } = require('../graphify/refresh-checks.cjs');
const { sourcePR, hasWikiSyncIdentity, isWikiSyncPR, sameWikiSyncPR } = require('./wiki-sync-pr.cjs');

const gh = (...args) => execFileSync('gh', args,
  { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 120_000 }).trim();

const viewFields = 'state,isDraft,isCrossRepository,headRefName,headRefOid,baseRefName,baseRefOid,'
  + 'mergeable,title,body,changedFiles,statusCheckRollup';
const scanWaitBudget = 10 * 60_000;
const unknownReads = 6;
const replayMarker = head => '<!-- wiki-sync-merge replay ' + head + ' -->';
const replayRunMarker = /(?:^|\n)<!-- wiki-sync-merge run ([1-9]\d*) -->(?:\n|$)/;
const isId = id => Number.isSafeInteger(id) && id > 0;
// A person must look at these, so the job fails after the scan; the other PRs are still handled.
const failing = new Set(['error', 'timed out', 'rebuild unconfirmed', 'rebuild writer mismatch', 'needs a person']);
const failed = results => results.some(result => failing.has(result.outcome));
const countPaths = files => new Set(files.map(file => file.filename)).size;
// gh errors are echoed into workflow annotations; keep each one on a single line.
const oneLine = text => String(text).replace(/[\r\n]+/g, ' ');

// Merges green canonical wiki-sync PRs and asks Sync context wiki to rebuild a conflicting one.
// It never commits or pushes; Sync context wiki stays the only writer of bot/wiki-sync/<n>.
async function mergeWikiSync({ repository = process.env.GITHUB_REPOSITORY, gh: runGh = gh, wait = delay,
  now = () => performance.now(), log = console.log } = {}) {
  if (!/^[^/\s]+\/[^/\s]+$/.test(repository || '')) throw new Error('GITHUB_REPOSITORY must be an owner/repository slug.');
  const pages = endpoint => JSON.parse(runGh('api', '--paginate', '--slurp', endpoint)).flat();
  const read = number => JSON.parse(runGh('pr', 'view', number, '--repo', repository, '--json', viewFields));
  const mainTip = () => runGh('api', `repos/${repository}/git/ref/heads/main`, '--jq', '.object.sha');
  const pollDeadline = now() + scanWaitBudget;

  async function waitForPoll(milliseconds) {
    if (now() + milliseconds >= pollDeadline) return false;
    await wait(milliseconds);
    return now() < pollDeadline;
  }

  function replay(number, pull) {
    const head = pull.head.sha;
    const marker = replayMarker(head);
    const commentsEndpoint = `repos/${repository}/issues/${number}/comments`;
    const comments = pages(`${commentsEndpoint}?per_page=100`);
    const recorded = comments.find(comment => comment.user?.id === pull.user.id && comment.body?.includes(marker));
    if (recorded) {
      const runId = replayRunMarker.exec(recorded.body)?.[1];
      if (!runId) {
        log(`::warning::PR #${number}: rebuild run ID is unavailable for ${head}.`);
        return 'rebuild unconfirmed';
      }
      const status = runGh('api', `repos/${repository}/actions/runs/${runId}`, '--jq', '.status');
      if (status !== 'completed') return 'rebuild pending';
      const current = read(number);
      if (!sameWikiSyncPR(current, pull) || current.mergeable !== 'CONFLICTING') {
        return 'conflict not confirmed after rebuild';
      }
      log(`::warning::PR #${number} still conflicts at ${head} after rebuild run ${runId} completed. A person must resolve it.`);
      return 'needs a person';
    }

    const writer = JSON.parse(runGh('api', 'user'));
    if (writer?.id !== pull.user.id) {
      log(`::warning::PR #${number}: authenticated comment writer differs from the PR author.`);
      return 'rebuild writer mismatch';
    }
    const source = sourcePR(pull.head.ref);
    const body = `This PR conflicts with \`main\` at ${head}. Requesting a rebuild for merged PR #${source}.\n\n${marker}`;
    // Record first, so a failed dispatch can never be repeated for the same head.
    const comment = JSON.parse(runGh('api', commentsEndpoint, '--method', 'POST', '-f', `body=${body}`));
    if (!isId(comment?.id)) throw new Error('GitHub did not return a replay comment ID.');
    try {
      const receipt = runGh('api', `repos/${repository}/actions/workflows/wiki-sync.yml/dispatches`,
        '--method', 'POST', '-H', 'X-GitHub-Api-Version: 2026-03-10', '-f', 'ref=main', '-f', `inputs[pr_number]=${source}`);
      const runId = Number(JSON.parse(receipt || 'null')?.workflow_run_id);
      if (!isId(runId)) throw new Error('GitHub did not return a workflow run ID.');
      runGh('api', `repos/${repository}/issues/comments/${comment.id}`, '--method', 'PATCH',
        '-f', `body=${body}\n<!-- wiki-sync-merge run ${runId} -->`);
    } catch (error) {
      log(`::warning::PR #${number}: could not record the rebuild run for ${head}. ${oneLine(error.message)}`);
      return 'rebuild unconfirmed';
    }
    return 'rebuild requested';
  }

  async function settle(pull) {
    const number = String(pull.number);
    if (!hasWikiSyncIdentity(pull, repository)) return 'not canonical';
    const initial = read(number);
    if (!sameWikiSyncPR(initial, pull)) return 'changed since listed';
    const base = initial.baseRefOid;
    const main = mainTip();
    const listFiles = () => pages(`repos/${repository}/pulls/${number}/files?per_page=100`);
    const files = listFiles();
    if (!isWikiSyncPR(pull, files, repository)) return 'not canonical';
    const fileCount = countPaths(files);

    function replayConflict(conflict, currentMain) {
      let current = conflict;
      let currentFileCount = fileCount;
      if (conflict.baseRefOid !== base || currentMain !== main) {
        const currentFiles = listFiles();
        if (!isWikiSyncPR(pull, currentFiles, repository)) return 'not canonical';
        currentFileCount = countPaths(currentFiles);
        current = read(number);
        if (!sameWikiSyncPR(current, pull) || current.baseRefOid !== conflict.baseRefOid
          || mainTip() !== currentMain) return 'moved before replay';
        if (current.mergeable !== 'CONFLICTING') return 'not ready for replay';
      }
      if (current.changedFiles !== currentFileCount) return 'incomplete file list';
      return replay(number, pull);
    }

    let unknown = 0;
    for (;;) {
      const view = read(number);
      if (!sameWikiSyncPR(view, pull)) return 'changed since listed';
      if (view.mergeable === 'CONFLICTING') return replayConflict(view, mainTip());
      if (view.baseRefOid !== base) return 'moved before merge';
      if (view.changedFiles !== fileCount) return 'incomplete file list';
      if (view.mergeable !== 'MERGEABLE') {
        // Per PR, outside the shared budget: mergeability is recomputed for every PR after each merge.
        if (++unknown >= unknownReads) return 'mergeability unknown';
        await wait(5_000);
        continue;
      }
      const checks = mergeCheckState(view.statusCheckRollup || []);
      if (checks === 'failed') return 'checks failed';
      if (checks === 'pending') {
        if (!await waitForPoll(10_000)) return 'timed out';
        continue;
      }
      const current = read(number);
      if (!sameWikiSyncPR(current, pull)) return 'moved before merge';
      const currentMain = mainTip();
      if (current.mergeable === 'CONFLICTING') return replayConflict(current, currentMain);
      if (current.baseRefOid !== base || currentMain !== main) return 'moved before merge';
      if (current.changedFiles !== fileCount) return 'incomplete file list';
      if (current.mergeable !== 'MERGEABLE' || mergeCheckState(current.statusCheckRollup || []) !== 'passed') {
        return 'not ready at merge';
      }
      runGh('pr', 'merge', number, '--repo', repository, '--merge', '--match-head-commit', pull.head.sha);
      return 'merged';
    }
  }

  const pulls = pages(`repos/${repository}/pulls?state=open&base=main&per_page=100`)
    .filter(pull => sourcePR(pull?.head?.ref))
    .sort((left, right) => left.number - right.number);
  const results = [];
  for (const pull of pulls) {
    let outcome;
    try {
      outcome = await settle(pull);
    } catch (error) {
      outcome = 'error';
      log(`::error::PR #${pull.number}: ${oneLine(error.message)}`);
    }
    log(`PR #${pull.number}: ${outcome}`);
    results.push({ number: pull.number, outcome });
  }
  return results;
}

if (require.main === module) {
  mergeWikiSync().then(results => {
    if (failed(results)) process.exitCode = 1;
  }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { mergeWikiSync, failed };
