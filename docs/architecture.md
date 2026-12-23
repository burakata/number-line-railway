# Architecture

Fill this in as the first journey takes shape. Start with one diagram or a sentence showing the path from user action to durable outcome.

| Boundary | Responsibility | Data crossing it | Failure and fallback |
| --- | --- | --- | --- |
| | | | |

- **Source of truth** — Where is each record stored? What identifies a duplicate or stale edit?
- **Permissions** — Who may read, create, change, approve and delete each record? Where is this enforced?
- **Privacy** — What is collected, why, for how long and how is it removed?
- **External services** — What leaves the system? What happens on timeout, quota exhaustion or unexpected output?
- **Operations** — Environments, configuration names only, backup, restoration, monitoring and rollback.
- **Trade-offs** — Link consequential choices in [active decisions](decisions/active.md).
