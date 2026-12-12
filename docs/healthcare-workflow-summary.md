# Healthcare workflow summary

This is a simplified model of a common outpatient healthcare workflow. It is intentionally generic and does not represent the exact workflow of OYS, CGI or any specific healthcare organization.

## Main workflow

```mermaid
flowchart TD
    A[Patient has an appointment] --> B[Registration or check-in]
    B --> C[Waiting queue]
    C --> D[Professional starts the visit]
    D --> E[Assessment and discussion]
    E --> F[Documentation]
    F --> G[Plan and follow-up]
    G --> H[Patient leaves or continues care]

    F --> I[Audit log]
    B --> J{Identity and appointment validation}
    J -->|Valid| C
    J -->|Invalid or missing| K[Clear error and staff support]
```

## What the software should support

| Workflow stage | Example software responsibility |
| --- | --- |
| Check-in | Find the fictional appointment and confirm arrival |
| Queue | Show status without exposing unnecessary information |
| Visit | Show relevant appointment details to the professional |
| Documentation | Validate and save a fictional note |
| Follow-up | Record the next action or appointment |
| Audit log | Record who performed an important action and when |
| Error handling | Explain problems clearly and avoid silent failures |

## Questions to keep asking during development

- What does the patient need to understand at this step?
- What does the healthcare professional need to see immediately?
- What information is unnecessary or too sensitive to display?
- What happens if the network or database is unavailable?
- How can the system prevent accidental duplicate actions?
- How would a user with limited vision or low digital confidence use this screen?
