# Acceptance plan

| Requirement | Check |
| --- | --- |
| F1 | Submit the fixture twice, then submit a missing locale and invalid timestamp. Verify one draft and explicit validation failures. |
| F2 | Try an unauthorized approver and an approval for an older revision. Approve, then edit copy, destination or schedule. Verify that delivery is denied. |
| F3 | Test before, at, and after the scheduled instant. Verify pause and cancellation prevent new claims. Exercise Berlin spring and autumn clock changes. |
| F4 | Run two workers on one delivery. Make the mock accept a post and drop its response. Verify one post and reconcile the outcome before any retry. |
| F5 | Verify Berlin date display and failure summaries without tokens or personal data. |

Run `npm run audit && npm run lint && npm run build` and `npm test`. The staging checks above become part of implementation review.
