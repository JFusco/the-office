---
topics: [delivery-and-recovery]
plans: [2026-12-05-deterministic-ticket-triage-for-the-office-5806b47b3c.md]
issue: 'https://github.com/jfusco/the-office/issues/1325'
issues: ['https://github.com/jfusco/the-office/issues/1325']
---

# Name Jira and Azure delivery by provider

The Jira ticket workflow and Azure DevOps delivery stages now live under `server/jira-azure/`. The Office reads each project's bindings for Jira keys, workflow names and prompt permissions. The UI discovers the project's identity from the service and retries discovery if the service is starting.

Existing installations retain their original store location, configuration, holds and reviewed permissions. Historical snapshots, links and pending copy operations still resolve. A new copy request on a second project uses the Jira operation name. A request with an existing intent reuses its original identity for read-back.
