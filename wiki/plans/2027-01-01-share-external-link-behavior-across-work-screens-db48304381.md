---
status: "implemented"
executed: true
evidence: ["src/work/WorkLink.tsx", "tests/unit/ui/work/work-link.test.ts", "src/work/AzureOperations.tsx", "src/work/TicketDetail.tsx", "src/work/QueueTicketDetail.tsx"]
source_tool: "codex"
source: "JFusco/the-office#2729"
topics: ["context-wiki-and-ci"]
digest: "db48304381a5c5c28d6bdf2a85681a232fcad735c14d7aea25fb81b440a9fd6a"
---

# Share external link behavior across Work screens

Consolidate the behavior already shared by Azure operations, ticket details and the queue ticket PR. Preserve the existing link policy, presentation and accessibility.

## Establish the contract before moving code

- Obtain independent Opus and Fable reviews before editing code or tests. Check repository references to the exported `Link`, including aliases, and compare both implementations. Confirm `QueueTicketDetail` is the only other importer. Search all of `src/` for the matching prefix predicate and all of `src/work/` for new-tab anchors, including unexported renderers. Confirm only these two copies match. Leave the different link and evidence paths alone.
- Run the existing affected unit tests and capture `pnpm audit:architecture` on the unchanged checkout.
- Before extraction, add `tests/unit/ui/work/work-link.test.ts`. Import the exported `TicketDetail` link as `WorkLink` and render it with React `createElement` and `renderToStaticMarkup`. Run the test against the original implementation. After extraction, switch only its import to the new owner. Exercise the Azure, ticket and queue consumers with synthetic fixtures for before-and-after comparisons. Include real HTTPS values in the synthetic Azure inventory as well as fallback values.
- Cover unchanged hrefs including queries and fragments, `target="_blank"`, `rel="noreferrer"`, meaningful children including nested content, and one added decorative 12px external icon. Verify that the fallback is a plain span preserving the children without navigation or an added icon.
- Cover lowercase `https://` and local HTTP prefixes for `localhost` and `127.0.0.1` followed by a slash or colon. Include empty values, `#`, relative and protocol-relative URLs, remote HTTP, bare local hosts, lookalike hosts, uppercase prefixes and other schemes. Avoid whole-screen snapshots and assertions about CSS internals.

## Consolidate one responsibility

- Move the identical renderer to a named `WorkLink` in `src/work/WorkLink.tsx`. Retain `url: string` and `ReactNode` children with an explicit type-only import. Reuse `TextLink` and the decorative `ExternalLink` wrapper. Keep both case-sensitive prefix expressions and pass the original URL unchanged. These are presentation rules. Do not parse, normalize, tighten or broaden URL acceptance.
- Import `WorkLink` directly in `AzureOperations.tsx` for build, PR and application links, in `TicketDetail.tsx` for the heading, GitHub PR, eligible failed check, preview and Azure PR, and in `QueueTicketDetail.tsx` for the PR. Remove both previous definitions, unused imports and the queue's dependency on `TicketDetail`. Leave no compatibility re-export.
- Preserve every caller condition, URL selection including the `#` fallback, child element, label and layout. Retain the nested Azure PR icon and suppression of the queue PR section when `prUrl` is missing.
- Keep `queueValidationArtifacts` and `QueueEvidenceLinks` intact. They preserve project-scoped internal artifacts and prefiltered HTTPS evidence without adding an icon. Leave screenshot anchors, other link conventions, failed-check eligibility, UI primitives, CSS, providers, shared contracts and the harness unchanged. Add no configuration options or dependencies.

## Verify and deliver

- Run the focused WorkLink test and affected provider, drawer, failed-check, pipeline and UI source guard suites using `pnpm exec vitest run` from the repository root. Include `tests/unit/delivery/pipeline/observe-failed-merge-checks.test.ts` for the rendered failed-check href and `tests/unit/ui/failed-check-link.test.ts` for its eligibility. Compare the three consuming screens before and after extraction, including supported and blocked URLs, missing PR data and queue evidence. Compare the extracted body and caller behavior. Confirm no imports of the old `Link` remain.
- Compare the architecture audit with the baseline, run `pnpm check:architecture` and address any review items. Run `pnpm build` before browser verification.
- Use the fresh build and default synthetic fixture server with `OFFICE_TEST_BASE_URL` unset. Run `pnpm test:browser tests/browser/ticket-timeline.spec.ts --project=chromium -g 'the PM queue opens the matching project and keeps the approval beside its timeline'`. Confirm the scenario runs without being skipped. With the live ticket removed, require the Ticket drawer's link named exactly `PR #42` to have href `https://example.org/pull/42`. Separately confirm that `Saved validation artifact` retains its encoded relative artifact href and `project=brain` parameter.
- In that synthetic queue state, before opening Evidence, use Tab to reach the exact `PR #42` link in the active Ticket drawer. Confirm keyboard focus, a visible focus indicator, the accessible name, original href, `target="_blank"` and `rel="noreferrer"` on that same `WorkLink` anchor. Exclude the timeline's `View PR #42`, the PM row's `PR #42 ↗` and evidence links from this check. With a rejected URL in a synthetic fixture, confirm the label remains visible without a link role. Do not open external destinations.
- Run `pnpm test:browser tests/browser/drawers.spec.ts --project=chromium -g 'a live ticket can fall back to its queue record'` as supporting coverage for evidence, navigation and focus restoration. Keep only the focused unit test in the repository. Use disposable comparisons and Playwright probes for broader evidence. Commit no new browser spec.
- Update the architecture guide to distinguish the queue PR from queue evidence. Archive the executed plan and record the journal and topic updates per wiki mechanics. Run `node scripts/wiki/discover-plans.cjs` and `node scripts/wiki/check.cjs`.
- Review the diff and follow the repository's Git delivery procedure. Open the PR, record a review and wait for hosted `pnpm build`, `pnpm test` and required checks before merge and cleanup. No deployment.
