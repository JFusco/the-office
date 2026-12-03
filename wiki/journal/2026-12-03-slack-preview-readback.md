---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/1015'
issues: ['https://github.com/jfusco/the-office/issues/1015']
---

# Verify the Slack message separately from its link preview

A Slack thread can display an unfurled GitHub link after a message. CMS deliveries and a Brain completion notice showed why treating the entire rendered thread as the message can send Ellis to investigate a successful delivery.

The existing read-only worker checks history at the saved channel and timestamp and returns the provider's message and any separately identified preview in distinct fields. The harness compares the message using its existing transport normalization and identity checks. If the provider exposes only flattened text, every character goes through the comparison. The existing recovery reads the original delivery without a second send.

[Office issue #1015](https://github.com/JFusco/the-office/issues/1015)
