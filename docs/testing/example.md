# Worked example — equipment hire

This example is public. Use a different case for a blind trial.

**Incident** — A shop promised the same drill to two customers because a phone reservation never reached the counter diary.

**First outcome** — A clerk reserves one drill. A second clerk sees it is unavailable. The first customer receives the reservation details. Payment, delivery and reporting are deferred.

**Acceptance** — With one drill left, two clerks attempt the same time slot. Exactly one reservation succeeds. Both see the result after reopening. The second clerk can choose another slot without retyping customer details. A customer cannot read another customer’s reservation.

**Failure check** — Drop the connection after saving. Retry the request. Verify there is still one reservation and no duplicate notification.

**Pilot evidence** — Observe a clerk using fictional details with no coaching. Record completion time, uncertainty, any privacy failure and proof of the final state. Revisit the design if they have to ask which reservation succeeded.
