# Test Cases - TT-3 / ISS-01 - `POST /projects/:key/issues` (file 003)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-01_011

- **Test Case ID:** TC_TT3_ISS-01_011
- **Test Case Title:** Label length boundaries 1 and 20 accepted; 0 and 21 rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with labels ["a"].
  2. Send `POST /projects/<PROJECT_KEY>/issues` with a label of 20 chars.
  3. Send `POST /projects/<PROJECT_KEY>/issues` with labels [""].
  4. Send `POST /projects/<PROJECT_KEY>/issues` with a label of 21 chars.
- **Test Data:** labels: ["a"]; [20 x "x"]; [""]; [21 x "x"]
- **Expected Result:** Steps 1-2 return 201; steps 3-4 return 400. (Whitespace-only label: A6 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R11,R17 / AC3
- **Technique:** BVA (min-1, min, max, max+1)

## TC_TT3_ISS-01_012

- **Test Case ID:** TC_TT3_ISS-01_012
- **Test Case Title:** Label is trimmed
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with labels ["  tag  "].
  2. Check returned `labels`.
- **Test Data:** labels: ["  tag  "]
- **Expected Result:** 201; returned labels = ["tag"].
- **Actual Result:** Not executed
- **Source Rule / AC:** R11 / AC3
- **Technique:** EP (padded-trim)

## TC_TT3_ISS-01_013

- **Test Case ID:** TC_TT3_ISS-01_013
- **Test Case Title:** storyPoints boundaries 0 and 100 accepted
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = 0.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = 100.
- **Test Data:** storyPoints: 0 ; 100
- **Expected Result:** Both 201 with the same storyPoints in the response.
- **Actual Result:** Not executed
- **Source Rule / AC:** R12,R17 / AC3
- **Technique:** BVA (min, max)

## TC_TT3_ISS-01_014

- **Test Case ID:** TC_TT3_ISS-01_014
- **Test Case Title:** storyPoints -1 and 101 are rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = -1.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = 101.
- **Test Data:** storyPoints: -1 ; 101
- **Expected Result:** Both return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R12,R17 / AC3
- **Technique:** BVA (min-1, max+1)

## TC_TT3_ISS-01_015

- **Test Case ID:** TC_TT3_ISS-01_015
- **Test Case Title:** storyPoints non-integer rejected, null accepted
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = 10.5.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with storyPoints = null.
- **Test Data:** storyPoints: 10.5 ; null
- **Expected Result:** Step 1: 400. Step 2: 201 with storyPoints = null. (String "10": A7 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R12,R17 / AC1,AC3
- **Technique:** EP (negative/nullable)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-01_011 | R11,R17 | AC3 |
| TC_TT3_ISS-01_012 | R11 | AC3 |
| TC_TT3_ISS-01_013 | R12,R17 | AC3 |
| TC_TT3_ISS-01_014 | R12,R17 | AC3 |
| TC_TT3_ISS-01_015 | R12,R17 | AC1,AC3 |
