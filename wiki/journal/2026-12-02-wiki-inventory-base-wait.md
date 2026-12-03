---
topics: [delivery-and-recovery]
plans: [2026-12-02-wait-for-a-numbered-wiki-redo-s-pr-inventory-base-38e6a3f0a3.md]
issue: 'https://github.com/jfusco/the-office/issues/1079'
issues: ['https://github.com/jfusco/the-office/issues/1079']
---

# Wait for the wiki inventory to match the target

The original UI Design Brain wiki redo left its head unchanged after a successful run. GitHub’s inventory base and the selected target differed. The old reader treated each identical mismatch as a fresh stop, which produced two separate tracking comments.

The Office records the observed commits on the original redo and keeps its merge job watching. The observer verifies the exact workflow attempt, head and current ownership before admitting a new proof. A different substantive blob still prevents supersession. The durable admission also identifies an interrupted proof claim so recovery can distinguish its read-only wait from a later interruption. If a hold on the tracking issue or PR stops a resumed proof, a later eligible poll verifies the completed claim and settled Effects before another proof can run. Historical records acquire evidence through ordinary reads. [Incident](https://github.com/JFusco/the-office/issues/1079)
