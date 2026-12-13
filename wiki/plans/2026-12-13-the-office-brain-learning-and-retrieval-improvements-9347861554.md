---
status: "implemented"
executed: true
evidence: ["server/knowledge/sharing/delivery-observation.ts", "src/knowledge/LearningEvidence.tsx"]
source_tool: "codex"
source: "codex:/Users/joe.fusco/.codex/sessions/2026/12/13/rollout-2026-12-13T09-30-15-01a26fcf-bdfb-7d03-9be3-a7590aee9e82.jsonl"
topics: ["planning-and-learning"]
digest: "9347861554b6590617722231b5d7aa4fc0f9cc22991b3e83f3f4c54c210e63c6"
---

# The Office Brain — Learning and Retrieval Improvements

## 1. Objective

Improve how the Office remembers, retrieves, applies and validates knowledge across every project.

The Office should learn from successful work and mistakes, give employees relevant guidance before they begin, recognize when existing advice is wrong, and explain what it has learned.

Maintain three distinct responsibilities.

| System | Responsibility | Access |
|---|---|---|
| **Office Brain** | Operational experience, project conventions, proven methods and lessons | Office-managed |
| **External Brain** | Published technical expertise and industry guidance | Read-only |
| **Project Memory** | Private task history, decisions and interactive agent handoffs | Explicitly authorized interactive sessions |

Preserve existing approved lessons, evidence, revision history and privacy boundaries.

## 2. Implementation plan

### Phase 1 — Improve Harper's intelligence

**Goal:** Make Harper a reliable source of knowledge about what the Office has experienced and learned.

- Replace the fixed list of the last 40 project lessons with retrieval based on Joe's question.
- Search current project guidance, shared lessons, relevant retrospectives and previous resolutions.
- Group equivalent lessons before applying context limits.
- Give Harper each lesson's revision, applicability, verification status and supporting evidence.
- Clearly distinguish proposed, approved, independently confirmed, contradicted, suspended and retired guidance.
- Include historical and superseded lessons when answering questions about previous decisions or failures.

Harper should be able to answer questions such as:

- Have we encountered this problem before?
- What fixed it?
- Which projects have independently confirmed this approach?
- What have we learned that we haven't implemented yet?
- Are we repeating mistakes?

**Acceptance:** An older relevant lesson remains discoverable even with 40 newer records. Harper cannot mistake an unconfirmed hypothesis for established guidance.

### Phase 2 — Make external Brain retrieval intelligent

**Goal:** Supply technical knowledge when it is useful and reduce irrelevant context.

Replace the current first-line prompt search with structured retrieval using the assignment's purpose, technology, affected files, known dependency versions and relevant error category.

| Assignment | Automatic external Brain retrieval |
|---|---|
| Implementation and repair | Relevant technical guidance |
| Code review | Guidance applicable to the changed code |
| QA and validation | Relevant testing and technology guidance |
| Research and planning | Relevant architecture and implementation guidance |
| IT investigation | Only when a technical problem is identified |
| Slack delivery and verification | Disabled |
| Administrative coordination | Disabled |

Additional improvements:

- Use Brain's existing version compatibility support.
- Exclude incompatible guidance and flag material requiring revalidation.
- Allow searches to return zero relevant results.
- Preserve permitted on-demand lookups and their original committed snapshot.
- Retain individually verified results when another note cannot be read, while rejecting integrity failures.
- Keep private conversations, credentials and raw diagnostic logs out of generated searches.

**Acceptance:** Slack verification receives no automatic CMS guidance. A genuine CMS implementation receives applicable technical advice. A Brain outage does not prevent Office lessons from being supplied.

### Phase 3 — Deliver the right internal lessons

**Goal:** Give employees the most useful lessons for the actual work they are performing.

Introduce a shared assignment context containing approved scope, affected paths, stage, project, technology and relevant problem category.

Use the following ranking order after checking eligibility:

1. Exact stage and applicable file or directory.
2. Matching problem and project-specific guidance.
3. Independently verified applicable methods.
4. Relevant shared Office guidance.
5. General guidance.

Use approved scope during planning and implementation. Use verified candidate changes during review, validation and repair. Preserve existing behavior when reliable scope is unavailable.

Apply equivalent ranking to the lookup suggestions employees receive.

Keep the existing ten-lesson and 4,000-character limits. Record why guidance was selected, grouped or omitted.

**Acceptance:** Different assignments receive different applicable lessons. The CMS source-scan example from the audit ranks first when its file is involved. Frozen reviews retain their existing evidence and authorization boundaries.

### Phase 4 — Expand automatic learning

**Goal:** Teach the Office to recognize independently verified successful methods across more kinds of work.

The existing two-project promotion mechanism currently supports one registered method. Expand its coverage.

| Learning area | Independent confirmation |
|---|---|
| Implementation handoffs | Required comparison inputs are complete, owned and readable |
| Evidence collection | Original evidence matches its declared source, revision and digest |
| Validation | Required checks completed against the unchanged candidate with retained results |
| Recovery | Original failure, corrective action and independently confirmed resolution agree |
| Wiki conflict repair | Preserve the existing verified method |

Each method receives a reviewed definition covering its prerequisites, action, success check, applicable stages and contradiction conditions.

#### Lesson lifecycle

```text
New observation
       ↓
Hypothesis
       ↓
Independent confirmation
       ↓
Project guidance
       ↓
Two independently verified repositories
       ↓
Shared Office guidance
       ↓
Continued validation
```

- Count distinct repositories, independent inputs and verified evidence.
- Prevent retries, copied evidence, repository aliases and repeated citations from creating additional proof.
- Preserve human-approved guidance and its original evidence.
- Suspend contradicted guidance at the narrowest supported scope.
- Withdraw shared guidance when its underlying method is proven invalid.
- Require fresh confirmation before restoring corrected guidance.
- Keep methods without sufficient independent evidence local.
- Never promote from a successful merge, model opinion or citation alone.

**Acceptance:** Every new method demonstrates confirmation, insufficient evidence, contradiction, duplicate prevention, automatic promotion and withdrawal through isolated tests.

### Phase 5 — Make learning visible and measurable

**Goal:** Let Joe and Harper see whether the Office is improving.

Enhance the existing Brain workspace.

| Screen | Improvements |
|---|---|
| **Lessons** | Verification status, applicable scope, last confirmation, contradictions and promotion eligibility |
| **Activity** | Supplied, retrieved, cited, independently confirmed and contradicted knowledge |
| **Library** | Improved relevance and clear source identification |
| **Brain Map** | Distinguish citations from independently confirmed applications |
| **Weekly Report** | Recurring problems, confirmed improvements, knowledge gaps and guidance needing attention |

Record external retrieval outcomes separately as skipped, no relevant match, unavailable, partially available, supplied or omitted for space.

Add reporting for:

- Repeated blockers after guidance was supplied.
- Frequently omitted relevant lessons.
- Successful methods awaiting broader confirmation.
- Contradicted or outdated guidance.
- Technical knowledge gaps.
- External Brain availability and relevance.

Use these measurements for investigation and continuous improvement. Avoid assigning artificial intelligence scores or penalizing lessons solely because they were not cited.

**Acceptance:** Joe can inspect a lesson and understand where it came from, what independently supports it, where it applies and why it remains active.

## 3. Architecture and safeguards

Extend the existing knowledge system without introducing another orchestrator or database.

- Add small, independently tested modules under the existing knowledge domain.
- Extend assignment, retrieval, observation and activity contracts with backward-compatible fields.
- Keep historical records readable. Missing historical verification remains unknown.
- Preserve immutable assignment evidence, existing review boundaries and deterministic delivery controls.
- Maintain the precedence of current project instructions and source evidence, followed by applicable Office lessons and then external Brain guidance.
- Keep Project Memory private. The Office can learn from accepted work resulting from an interactive session without accessing the session itself.
- Keep external Brain publication outside this workflow.
- Introduce no additional model calls for ranking, automatic confirmation or reporting.

## 4. Verification and rollout

Deliver six individually reviewable work packages, in order.

| Order | Work package |
|---|---|
| 1 | Knowledge status and measurement foundations |
| 2 | Harper chat and historical retrieval |
| 3 | External Brain relevance and compatibility |
| 4 | Assignment scope and internal lesson ranking |
| 5 | Expanded independent verification and promotion |
| 6 | Brain workspace, reporting and final integration |

Each package includes focused tests, implementation review and regression checks. Run heavy verification gates sequentially.

Before deployment:

- Replay representative assignments using isolated fixtures.
- Compare existing and proposed retrieval results.
- Verify privacy, project isolation and historical compatibility.
- Test missing evidence, stale revisions and contradictory results and repeated recovery attempts.
- Verify the updated Brain workspace on desktop and mobile.
- Complete the repository's full verification and Git delivery requirements.

After approved deployment, observe normal Office activity for seven days and compare retrieval relevance, omissions, verification coverage and recurring blockers against the audit baseline. No artificial production assignments will be created to manufacture results.

## 5. Definition of done

The improvement is complete when:

- Harper accurately distinguishes experience, hypotheses and confirmed guidance.
- Administrative tasks stop receiving irrelevant technical material.
- Employees receive lessons matched to their actual work.
- All four additional learning areas have independent verification checks.
- Cross-project promotion requires two genuinely independent confirmations.
- Incorrect guidance can be suspended or withdrawn.
- Joe can inspect how the Office learned something and what supports it.
- Existing approved knowledge and private Project Memory remain protected.

**Approval boundary:** This is the proposed plan for review. No implementation, issue creation, repository changes or deployment has started.
