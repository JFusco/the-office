# Qualify the Overlord's GitHub App

Use one approved Office change and the normal issue, implementation review, CI and merge process. Run the operator command from a trusted, reviewed installation with the current working directory set to the candidate checkout. The observer, service and model workers never invoke it. The Office stays outside its own project intake. Do not change the service's repository or write mappings.

## Before the first trial

Verify a checkpoint export and an isolated restore. Confirm the App installation, repository ID and bot account ID against GitHub. Keep the existing Keychain selector and App identity in the private Office configuration. The command reads only that block from `$data/office-config.json`. It builds its own one-repository binding in memory. Keep both configuration and packet files private to the operator (mode 0600) outside Git. Never include tokens or key material.

Use the absolute path of the trusted installation's tsx loader and command. Set `data` to the absolute Office data root containing the existing `overlord/checkpoint.sqlite`. Set `packet` to the absolute name of a private JSON file. Use a separate file and unique Effect ID per action. Keep them with the review evidence.

## Prepare the packet

Each packet has `id`, `repositoryId` and a canonical [repair action](../server/overlord/repair-action.ts) in `action`. Include `review` on every action except issue creation. This is the absolute path of the private JSON output of the independent implementation review's successful `verify-target` against the current commit and PR base. The operator is responsible for the provenance of that local file. A worker-supplied report is never an authorization. Supply the approved hook-chain digest in `hook` only for a push.

| Kind | Additional fields in the action | Evidence |
| --- | --- | --- |
| issue | title, body, labels | Exact title absent from the full issue inventory. Both issue kind and area labels must exist. Verify the saved issue and App author. |
| push | branch, head, force set to false | A clean reviewed candidate on its issue branch, a single HTTPS destination, the approved executable hook chain and an absent remote branch. Verify the branch creation activity, actor and commit. |
| draft | branch, head, base set to main, title, body, draft set to true | A reviewed head and unchanged base, no prior PR for this branch. Verify the saved draft and App author. |
| ready | pr, head, ready set to true | Verify the bot's ready event and current branch and head. |
| merge | pr, head, method set to merge | Verify review, clean merge state, the full current Quality run including build and macOS tests, commit and wiki checks, then the merge actor and parents. A skipped build or reused Quality run cannot qualify a merge. |

Follow the repository's issue and PR templates. Inspect the actual hook files and compute the accepted digest with `pushHookChain` from the trusted installation. Never qualify unknown hooks. Each operation needs its own preview, approval and provider record. Confirm the review still covers the complete PR before marking ready and merging. A base change requires a fresh review check.

## Run one operation

```sh
trial() {
    node --import "$loader" "$installation/server/overlord/trial-main.ts" "$1" "$data" "$packet" "${@:2}"
}
trial preview
trial qualify "$approval"
trial inspect
trial promote "$promote"
trial inspect
```

Review the preview's bot, target, before and change digests, checkout and action. Use its `approval` within five minutes. Inspection returns the saved receipt and separate confirmations for promotion and revocation. Only promote after checking the verified actor and provider record. Confirm the active operation and Effect ID afterwards. The confirmation binds the packet and saved evidence. It does not replace operator authority. A trial is supervised and does not enable automatic repair, release or retry.

## Stop and recover

Pause the observer to stop new admissions. STOP and the deployment mutex also hold new trials and promotions. The operator, observer and backup share a separate checkpoint lock. A prior claim or unresolved write blocks competing work. A prepared intent with no dispatch can proceed only under its original ID, original action and a new matching preview. If the pre-state has changed, use the original packet with `trial inspect`, then run `trial revoke "$revoke"` using the confirmation it returns. The checkpoint keeps the intent as rejected and releases its hold on observation. For a dispatched operation with a missing response, run `trial inspect` and `trial reconcile` with the same packet. Recovery reads the original target under the original writer. Never submit a replacement to clear uncertainty.

GitHub's ready transition lacks an atomic head condition. Merge pins the head and cannot pin the base in the same request. A concurrent change may leave a completed operation with uncertain evidence. Inspect the provider and retain any unresolved receipt. A rejected intent stays spent.

To disable a verified route, use the current inspection's revocation confirmation with `trial revoke "$revoke"` and inspect again. Revocation holds publication. It preserves the original writer, proof and prior history. A subsequent trial must bind the revocation and a different genuine operation. Keep the checkpoint and its backups through rollback.
