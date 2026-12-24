# Project starter

Copy this entire directory, including the dot folders, into a new project. Keep the master unchanged. If you already have a repository, merge its instructions deliberately and keep its existing safeguards.

## First ten minutes

1. Open the copy as the workspace root. Start with the message below in Codex or Claude Code.
2. Describe a recent customer incident. Rough notes are enough. The assistant fills in [product](docs/product.md), [one journey](docs/user-journeys.md) and [current state](docs/current-state.md).
3. Choose the smallest useful result. For a visual product, agree on a prototype before substantial implementation. For a service, agree on example inputs, outputs and failures.
4. Build one working path. Try it with an independent participant before broadening the scope.

### Starter message

> Use the project-kickoff skill and read AGENTS.md. My idea is [one sentence]. My first customer is [person]. The last time they had this problem [what happened]. Help me identify the riskiest assumption and the smallest complete journey. Ask only questions that change our next decision. Record the agreed facts and unknowns. Show me the first experiment and how we will judge it before writing product code.

### Returning to work

> Read AGENTS.md and docs/current-state.md. Check the latest work against the handover. Tell me what the customer can do today and continue the next agreed outcome. Flag anything that needs my decision.

## Where to go

- [Lessons from the previous project](Project-Retrospective.md) and [working agreement](AGENTS.md)
- [Roadmap](docs/roadmap.md), [architecture](docs/architecture.md), [engineering and commands](docs/engineering.md), [decisions](docs/decisions/active.md)
- [Design principles](docs/design/principles.md), [components](docs/design/components.md), [approved examples](docs/design/approved-references/README.md)
- [Independent trial and scoring](docs/testing/trial.md), [private brief template](docs/testing/private-brief-template.md), [fictional worked example](docs/testing/example.md)

## Workflows and roles

| Workflow | Use it when |
| --- | --- |
| [project-kickoff](.agents/skills/project-kickoff/SKILL.md) | Starting a project or testing an assumption |
| [deliver-journey](.agents/skills/deliver-journey/SKILL.md) | Implementing and checking a customer outcome |
| [verify](.agents/skills/verify/SKILL.md) | Seeing a change work before a commit, and after putting the game online |
| [independent-trial](.agents/skills/independent-trial/SKILL.md) | Running a realistic trial across roles |

Ask for a workflow by name or open its file directly. Codex uses [.agents/skills](https://developers.openai.com/codex/skills/) and [project agents](https://developers.openai.com/codex/subagents/). Claude Code has [skill entry points](https://code.claude.com/docs/en/skills) in `.claude/skills` and [agent definitions](https://code.claude.com/docs/en/sub-agents) in `.claude/agents`. The Claude skills point to the same workflow text. Review roles are **journey-reviewer** and **security-reviewer**. The **owner-simulator** is for fictional role-play. Each agent definition is local to its own tool. Selecting one does not start another vendor’s model.

No stack, dependencies, credentials, cloud resources or CI provider are assumed. Replace this README with the actual product overview and run instructions as the project takes shape. Remove unused sections. Keep the starter instructions elsewhere if useful.
