# Manual test cases

Actual result was recorded by Claude (AI) on 29 Dec 2026 using an automated script (Playwright, Chromium; Node 22.24). Re-run these yourself before submission.

## TC01: Page loads 10 providers
- Preconditions: Backend and frontend running
- Test steps: Open http://localhost:5173
- Test data: None
- Expected result: 10 provider cards are shown
- Actual result: 10 cards shown
- Status: Pass

## TC02: Case-insensitive search with extra spaces
- Preconditions: Page loaded
- Test steps: Type each value in Search
- Test data: '  SHARMA   electricals ', 'surat', 'plumb'
- Expected result: 1, 3 and 2 cards
- Actual result: 1, 3 and 2 cards
- Status: Pass

## TC03: Category filter
- Preconditions: Page loaded, search empty
- Test steps: Select a category
- Test data: Cleaning
- Expected result: 2 cards
- Actual result: 2 cards
- Status: Pass

## TC04: Combined filters and no results
- Preconditions: Cleaning selected
- Test steps: Search 'surat', then 'zzz', then click Clear filters
- Test data: surat, zzz
- Expected result: 1 card, then the no-match message, then 10 cards
- Actual result: 1 card, no-match message, 10 cards
- Status: Pass

## TC05: API response and count
- Preconditions: Backend running
- Test steps: Send GET /api/providers
- Test data: http://localhost:5000/api/providers
- Expected result: Status 200, JSON, 10 items
- Actual result: 200, application/json, 10 items
- Status: Pass
