---
name: deliver-journey
description: Use to implement, review and verify one agreed customer outcome or fix a reported defect in a project.
---

# Deliver one outcome

1. Read the relevant journey and current state. Verify the starting branch and local work. For a bug, reproduce it. Classify the risk using docs/engineering.md.
2. State the user-visible result, exclusions and evidence needed. Reuse existing code. Add a regression check for the failure or a new acceptance check for the behaviour.
3. Implement the smallest coherent path. Preserve permissions, approval steps and unsaved work. Test interruption, retries, new sessions and wrong-role access where relevant.
4. Run the project’s actual checks. For UI, inspect rendered output at relevant sizes and languages against approved references. Verify the state other users see. Record real versus simulated results.
5. Apply review proportionate to risk. Investigate each material finding and fix supported issues. Recheck affected behaviour. Update the handover and relevant decisions.
6. Report evidence, gaps and next action. Check CI on authorised PRs. Leave merge, deployment and external communication to explicit instructions.
