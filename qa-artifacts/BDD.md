# Create BDD (Gherkin)

You are a senior QA engineer testing a REST API.
Follow OPENAPI.yml contract, write BDD (gherkin) file for PRJ, ISS, CMT REST API.

# Target files

Write the generated BDD scenarios directly into these three files:
PRJ.feature — based on /0-stories/TT-1
ISS.feature — based on /0-stories/TT-2
CMT.feature — based on /0-stories/TT-3

# Technical Design

- **Equivalence Partitioning (EP):** One valid equivalence class and all relevant invalid equivalence classes for each field.
- **Boundary Value Analysis (BVA):** For a defined range `[min, max]`, test the values `min-1`, `min`, `max`, and `max+1`.

# QA rules for this repo

- Every allowed value and one invalid value for priority and status, plus relevant data type validation
- If the contract does not specify a rule, do NOT invent one
- Record anything unclear in the `## Questions for Clarification` section at the end of the file. Do not make assumptions.
- Ensure that each response status code defined in the contract ( 200, 201, 400, 401, 404. 409) is covered by at least one test scenario.

# The example gherkin must follow :

@TT-1-xxx (ex. TT-1-001) (TT-1 is prefix from markdown file )
Scenario Outline
Given, When, And, Then, Example (Optional).

For example :
@TT-1-xxx
Scenario Outline: Create task with title length boundary
When I send POST "/tasks" with body:
"""
{"title": "<title>"}
"""
Then the response status should be <status>
And the response field "status" should equal "<expected_status>"

    Examples:
      | title      | status | expected_status |
      | ab         | 400    |                 |
      | abc        | 201    | Todo            |
