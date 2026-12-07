---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/1060'
issues: ['https://github.com/jfusco/the-office/issues/1060']
---

# Preserve UTF-8 in observed accessibility passages

The Office decoded each stdout chunk from the publisher-document reader independently. A split within a Unicode character could introduce replacement characters, causing the exact document digest to fail. The worker now keeps one streaming UTF-8 decoder for text stdout and flushes it at the end of the stream.

The synthetic regression uses the real document projection and a controlled split in stdout. It verifies the observed passage and its locator while retaining the reviewed-side gap and baseline. The transport fix is tracked in [Office #1060](https://github.com/JFusco/the-office/issues/1060). Historical evidence and authorized live readback remain tracked in [Office #979](https://github.com/JFusco/the-office/issues/979).
