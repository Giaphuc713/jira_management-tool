You are a senior QA engineer testing a REST API.

Source: qa-artifacts/0-stories/ (story, acceptance criteria
and the REST API section of the OpenAPI file.)

First, list anything in the source that is ambiguous, missing, inconsistent, or needs clarification.

Stop and wait for my confirmation. Do not design test cases yet.

Then design test cases:

- Equivalence Partitioning (EP) and Boundary Value Analysis (BVA) for the title field.
- Every allowed value and one invalid value for priority and status, plus relevant data type validation
- Each test case must include:
  Test Case ID (TT1_001, TT1_002, ...).
  Test Case Title.
  Preconditions.
  Request Body.
  Expected HTTP Status Code.
- Use only business rules and API constraints explicitly stated in the source. Put anything unclear or not explicitly defined in a separate section named Open Questions / Assumptions.

# QA rules for this repo

- Artifacts go in `qa-artifacts/<stage>/<KEY>/`.
- Never invent a business rule. Anything the story does not say is an open question, not an assumption.
- Never write a password, token, or personal data into an artifact.
- Never change the app's code or data outside `src/script/` while working on this task.
- Stop and ask before anything leaves the repo (Jira, TestRail, Slack, etc.).
- Every test case ID is `<KEY>_<NNN>`, e.g. `TT1_001`.
