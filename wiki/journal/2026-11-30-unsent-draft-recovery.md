---
topics: [delivery-and-recovery]
plans: [2026-11-30-recover-one-unsent-existing-pr-base-snapshot-stop-c598496af9.md]
issue: 'https://github.com/jfusco/the-office/issues/865'
issues: ['https://github.com/jfusco/the-office/issues/865']
---

# Resuming an unsent PR base snapshot stop

CMS #189 kept an accepted update-base merge and an open PR after a stale base snapshot stopped publication. Office #859 fixed admission for future pushes. The original job still had a typed decision stop, no applicable incident binding and zero candidate push intents. Its three earlier verified pushes belonged to other heads.

Office #865 adds an explicit operator packet for the original job, worker, stop, refs and serving release. The ordinary card handler restores the Office-owned field. The draft claim checks that return against the live revision before its regular push. The intent registered in preflight owns any later read-back. The original worker, stop and board/push receipts remain available. Isolated regressions cover earlier intents, drift, duplicate admission, verified publication and a process interruption.
