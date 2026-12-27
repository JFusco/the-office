---
status: "implemented"
executed: true
evidence: ["tests/unit/knowledge/brain/harper-authority.test.ts"]
source_tool: "codex"
source: "https://github.com/JFusco/the-office/issues/2458"
topics: ["planning-and-learning"]
digest: "32539f6546aff552dc3d497027e88d6f6f855ccb58c424594cf654e325522020"
---

# Separate Harper authorization from project stores

Allow a service operator to select an owner-only Harper authorization root outside Git. Use the same supported project directory for staging and signing. Keep existing secure layouts compatible when the setting is absent. Reject missing, insecure, linked or mismatched authorization without fallback. Cover checkout-backed stores, substitutions and pending requests with isolated fixtures and injected command runners. Document setup and revocation. Leave project stores and production switches alone.
