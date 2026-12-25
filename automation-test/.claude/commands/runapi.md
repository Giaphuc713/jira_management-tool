---
argument-hint: <BASE_URL>
disable-model-invocation: true
---

Investigate and execute testing on port $Port.

1. Read the project documentatiosns (README.md, .env.example) to understand the testing environment.
2. Verify that Docker is running, if not -> running Docker
3. Identify the application running on $Port with GET /health
4. Execute all testcases inside folder `\qa-artifacts\3-test-case-design` send the request (curl or
   the REST client) and make PASS/FAIL results againts the expected results.
5. Save request and response in folder `\qa-artifacts\4-execution-results\<KEY>\<TC_ID_log_<date>.md` and evidence (screeshot)
6. Stop a case on it's first failure.
8. Each <KEY> folder list all failed test cases inside `<KEY>\<TC_ID_log_Fail_<date>.md`
