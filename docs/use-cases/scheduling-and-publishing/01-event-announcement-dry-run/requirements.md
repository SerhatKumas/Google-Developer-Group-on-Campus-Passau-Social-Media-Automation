# Requirements

| ID | Acceptance condition |
| --- | --- |
| F1 | A valid synthetic event becomes one draft revision. A replay does not create a second revision. Invalid facts or a missing locale are rejected. |
| F2 | Only an authenticated reviewer authorized in the selected environment can approve the final EN/DE copy, assets, mock destination and scheduled instant. Editing any field or cancelling the draft invalidates delivery authorization. |
| F3 | A due, matching, approved revision is claimed once. A paused or cancelled revision produces zero mock requests. |
| F4 | Two concurrent trigger runs cause one delivery. A lost response requires reconciliation before retry. |
| F5 | The reviewer sees Europe/Berlin dates and the operator sees a redacted delivery status, attempt count, and mock post ID. |
