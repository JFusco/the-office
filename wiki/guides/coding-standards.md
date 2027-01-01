# Extending The Office

Start with the [working agreement](../../AGENTS.md). The
[server](../../server/AGENTS.md) and [UI and contracts](../../src/AGENTS.md)
files identify the owners and tests for each area.

## Two examples

**A new reason to block a merge.** Trace how
[merge eligibility](../../server/delivery/readiness/merge-ceiling.ts) uses
project policy. Identify whether the change belongs to project policy or to
a readiness check. Keep that decision in one place. The
[merge tests](../../tests/unit/delivery/readiness/merge-ceiling.test.ts)
show how to prove that an operator command and an automated path respect the
same decision, including the case where an approval already exists.

**Another panel needs a provider warning.** Start with
[the existing notice](../../src/work/ProviderObservation.tsx). A panel can
display the current project's observation from the snapshot without opening
another polling loop. The [UI test](../../tests/unit/ui/work/provider-observation.test.ts)
checks several views against one stale inventory. If the new panel needs a
new fact, trace it back to the producer and check the older snapshot case too.

## Why two scoped files

The [AGENTS.md convention](https://agents.md/) supports nested files. The
server and UI have different decisions to make about writes, state and
presentation. Tests exercise those same decisions, so a separate test policy
would duplicate the source rules. The root retains all shared authority and
delivery instructions.

- [Codex](https://developers.openai.com/codex/guides/agents-md/) builds its
  startup instructions from the repository root through the working directory.
  A root or test session needs the links in the root agreement.
- [Claude Code](https://code.claude.com/docs/en/memory) can load instructions
  as it visits a subtree. Each `CLAUDE.md` imports the corresponding `AGENTS.md`
  so both tools use the same text. Start from the repository root to keep
  imports inside the working directory.
- [Office assignments](../../server/delivery/pipeline/fresh-instructions.ts)
  can supply a root file from a fetched commit. Using its matching scoped
  rules prevents an older checkout or a proposed change from silently setting
  the review criteria.

Evidence on instruction files is mixed. [One study of 124 pull requests](https://arxiv.org/abs/2601.20404)
found shorter median runtimes. [A separate benchmark](https://arxiv.org/abs/2602.11988)
found higher average cost without a general improvement in task success.
Neither establishes that adding a file to every directory reduces maintenance
work. Keep rules short, retire stale ones and turn recurring, mechanically
detectable mistakes into focused tests.
