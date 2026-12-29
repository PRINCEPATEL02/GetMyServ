# Bug report (illustrative sample)

No product defect was found in the executed tests. This report is an example of the format, not a real test finding.

- Bug ID: BUG-SAMPLE-01
- Title: Search with extra spaces returns no results
- Environment: Windows 11, Chrome, local development
- Severity: Medium
- Priority: Medium
- Steps to reproduce: Open the page and type "Sharma   Electricals" (three spaces) in Search.
- Expected result: Sharma Electricals is shown.
- Actual result (hypothetical): "No providers match" is shown.
- Root cause (hypothetical): Search text compared without normalising spaces.
- Fix: `normalize()` in `App.jsx` trims, collapses spaces and lowercases.
- Status: Sample only. The current code passes TC02.
