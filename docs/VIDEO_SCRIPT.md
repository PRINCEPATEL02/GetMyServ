# 3-minute video script
Practise first, and only say what you have checked yourself.

**0:00–0:20 (show the page)** Hello, I am Prince Patel, a final-year engineering student. This is my GetMyServ Service Providers project, built with React, Node.js and Express.

**0:20–1:10 (use the page, resize the window)** The page fetches 10 sample providers from my backend. I can search by name, category or city, and capital letters or extra spaces do not matter. The category filter works together with search. The count updates, Clear filters resets both, and the layout shows three, two or one column.

**1:10–1:45 (server.js, then Postman)** Express serves GET /api/providers. It returns JSON with status 200. CORS allows my frontend's address, and unknown routes return 404. My Postman tests check the status, the JSON and the count of 10.

**1:45–2:10 (providers.sql)** This creates the providers table and inserts the same 10 records. GROUP BY city makes one group per city, and COUNT counts each group.

**2:10–2:35 (testing folder)** There are five test cases covering loading, search, category, combined filters and the API. The bug report is a clearly labelled sample about extra spaces in search.

**2:35–3:00 (folders, AI_USAGE.md)** Components handle the UI, api.js handles fetching, and the backend keeps data and routes separate. I used Claude to generate the code, documentation and tests, and I reviewed and ran the project myself. Thank you.
