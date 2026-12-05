---
topics: [delivery-and-recovery]
plans: [2026-12-04-verify-a-flattened-slack-message-through-concise-history-46235f74bf.md]
issue: 'https://github.com/jfusco/the-office/issues/1285'
issues: ['https://github.com/jfusco/the-office/issues/1285']
---

# Read the complete Slack message from concise history

Detailed history and thread reads can combine a message with its link preview. The verifier now asks for concise history in a narrow window around the original timestamp and selects the exact entry. In a DM the verified user ID addresses the lookup and the observed conversation ID identifies the receipt. The harness still compares the full observed text.

For CMS #247, delivery `20020caa-3551-4e4b-a2ec-cea830c7d57d` had failed reads `bb9b8915-00cc-467d-8cab-40a840ded806` and `98d45118-4c5e-4858-8a94-e5cfb1c2b715`. The supplied concise-history comparison matched all 802 normalized characters. The Office confirmed the delivery at 2:52 p.m. Eastern on the #1277 release through verifier `51cb6bd6-40a1-42cd-b7ab-3fd0137d2742`. This confirmation preceded the prompt change.

The golden prompt fixture pins the read instructions. The isolated Slack tests cover complete bodies, flattened previews, sender additions and mismatched destination evidence. [Office issue #1285](https://github.com/JFusco/the-office/issues/1285)
