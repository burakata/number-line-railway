# Starting the next project
Lessons from Idea Discovery Rooms · 19 December 2026

**The first milestone is a complete customer outcome.** Pick one real situation, let a person work through it and watch what they can do with the result.

## What the bakery trial taught us

After more than 130 pull requests, a realistic interview finally exposed a gap. A baker could answer many questions and still see an empty summary and idea page. Preparation, publication and refreshing the owner view were separate steps. A draft limit also interrupted the interview. Passing tests for each part had left that gap untested.

A better early acceptance test would have been “The baker describes a missed order, the consultant checks a proposed summary, the baker sees it without reloading, corrects the remaining capacity, and can tell which wording was confirmed.” Run the same journey with a delayed response and with a user who has no access.

## Eight practices to carry forward

1. **Prove the journey early.** Build one narrow path through the real interface, permissions and storage. Include the second person and the return visit when relevant. Simulate expensive integrations first and identify what the simulation cannot prove.
2. **Specify behaviour before screens.** Write down the trigger, automatic work, person responsible, approval boundary, visible result, failure recovery and observable proof. If a person must take action, show them where.
3. **Agree on visuals with realistic content.** Review a clickable example on phone and desktop. Include long text, empty, populated, waiting and error states. Save approved references, sizes and dates in the repository. Compare the implementation before sharing it.
4. **Match scrutiny to risk.** Small copy fixes deserve focused checks. A new workflow deserves a second perspective. Authentication, sensitive data and consequential AI actions deserve explicit security review. Keep CI. Do one coherent outcome per PR and avoid repeating an unchanged review.
5. **Keep a short project memory.** One shared instruction file, a current state, active decisions and a small roadmap. Archive superseded reasoning. A new session should quickly identify the last verified result and the next risk.
6. **Evaluate AI independently.** Test unclear answers, changes of mind, conflicting people, multiple languages, refusal, interruption, delays and limits. Compare extracted facts against a hidden brief. Track unsupported claims, missed facts, time, cost and how much human editing was needed.
7. **Give people and assistants distinct jobs.** Burak sets direction and approves decisions. A consultant discovers the need. An independent owner brings messy constraints. The product does its own work. A reviewer checks the result against evidence. Combine roles where independence adds little.
8. **Ask who would miss the feature.** Name the problem it solves for one of the first three customers. Without evidence, defer it. Security, accessibility and essential recovery still belong in the first usable version.

## Suggested sequence

| Stage | Evidence to move on |
| --- | --- |
| Discovery | One customer, a recent incident, its cost and a measurable desired result |
| Journey | A start, a failure, a recovery and a visible finish across roles |
| Prototype | Someone can identify the next action unaided, at relevant screen sizes |
| Working slice | The result persists and only authorised people can see or change it |
| Simulation | An independent participant attempts the journey without coaching |
| Refinement | The highest-impact failure has a regression check and passes a repeat trial |
| Pilot | A real participant can finish, with support and rollback available |
| Expansion | Repeated evidence shows what to build next |

## What to ask the AI team

- What customer outcome can we demonstrate today?
- Which assumption could make this design wrong? What is the cheapest way to find out?
- What did you personally verify, what was simulated, and what remains unknown?
- What should we remove or postpone?

**For the next interview trial**, use Codex as consultant and Claude as the business owner in separate sessions. Give only Claude the private fictional brief. Keep the product AI separate. Compare the record against the brief after the interview, then repeat the hardest missed case. A shared checkout cannot guarantee a blind trial.
