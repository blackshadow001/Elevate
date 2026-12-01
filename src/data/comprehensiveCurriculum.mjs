// Original Elevate coursework tailored per subject area.
// Modules can specify null for optional blocks (example, workshop, lab, review) and 1–2 checks.
const mod = (chapter, title, theory, example, workshop, lab, review, checks) =>
  ({ chapter, title, theory, example, workshop, lab, review, checks });

export const comprehensiveCurriculum = [
  {
    id: 'curriculum-web-v2',
    slug: 'web-development',
    title: 'Web Development',
    summary: 'A complete beginner route from the first HTML document through semantic markup, CSS layout, JavaScript DOM, async data, accessibility and deployment.',
    project: {
      title: 'Build and publish a community resource site',
      brief: 'Create an original multi-section site for a community activity or cause. Submit a public HTTPS URL and a repository URL. An administrator reviews the working site and code before certification.',
      requirements: [
        'Semantic page structure and working navigation',
        'Accessible labeled form with validation',
        'Responsive layout at phone and laptop widths',
        'JavaScript interaction that changes visible state',
        'Public HTTPS deployment and source repository',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · Browser & HTML foundations',
        'The browser, HTTP and HTML documents',
        'A browser requests a URL using HTTP and receives a response with a status and content type. HTML supplies the document structure; CSS controls presentation; JavaScript adds behavior. Open the Network panel for an existing page and identify the document request, a stylesheet and an image. A 200 response is successful, while 404 means a resource was not found. A page can load partially even if one asset fails, so inspect each request.',
        'Create index.html with <!doctype html>, <html lang="en">, <head>, a descriptive <title>, and <body>. Put an <h1> and <p> in the body. Open it locally, then inspect the Elements panel. The title appears in the browser tab; the heading appears in the page. This difference matters to users and search engines.',
        'Build a one-page event announcement. First write the document skeleton, then add a heading, event date, paragraph and link. Refresh after each change and use DevTools to inspect the DOM.',
        'Build a second page from memory. Explain in your response which request loads the document, what goes in head and body, and how you confirmed the title and heading.',
        'Review: request → response → HTML document → linked assets. Keep page content in body and metadata in head. Check the Network panel when an asset is missing.',
        [['Which element holds visible page content?', 'body'], ['Which HTTP status indicates a missing resource?', '404']]
      ),
      mod(
        'Chapter 1 · Browser & HTML foundations',
        'Semantic structure, links and accessible forms',
        'Choose elements by meaning: headings create an outline, <main> contains unique content, <nav> contains major navigation and <a> moves to a destination. Use a single <h1> for the main page topic. An image needs useful alternative text when it conveys information; decorative images can have empty alt text. Semantic structure helps keyboard and screen reader navigation.',
        'For a contact form, use <form>, <label for="email">Email</label> and <input id="email" type="email" required>. The for and id values must match. A submit button triggers form submission. Browser validation helps, but a server must validate again before storing data. Test labels by clicking them and test the whole form with a keyboard.',
        'Add navigation and a contact form to the event page. Give every field a label, use the correct input type, then try submitting both empty and valid data.',
        null,
        'Review: semantic tags describe purpose, labels connect to controls, alt text conveys image meaning, and required validation is checked on both client and server.',
        [['What attribute connects a label to an input id?', 'for'], ['What HTML element identifies a destination link?', 'a']]
      ),
      mod(
        'Chapter 2 · CSS styling & layout',
        'CSS cascade, selectors and the box model',
        'A CSS rule has a selector and declarations. A class selector such as .card can style reusable components. When rules conflict, source order, specificity and importance affect which declaration wins. Inspect computed styles instead of guessing. Every element is a box with content, padding, border and margin; box-sizing: border-box keeps the declared width inclusive of padding and border.',
        'Write .card { padding: 1rem; border: 1px solid #ccc; margin: 1rem 0; }. Apply it to two sections. Change padding and inspect the rendered box. Then add a more specific rule and compare computed styles. Use a color contrast check before choosing foreground and background colors.',
        'Style the event page using a shared card class, readable line height and clear focus states. Compare the same component before and after changing padding.',
        null,
        'Review: CSS selects elements, the cascade resolves conflicts, and the box model explains dimensions. Prefer reusable classes and inspect computed styles.',
        [['Which CSS property adds space inside a border?', 'padding'], ['Which box-sizing value includes padding in the declared width?', 'border-box']]
      ),
      mod(
        'Chapter 2 · CSS styling & layout',
        'Typography, spacing and color contrast',
        'Readable interfaces balance font size, line height, measure (line length) and color contrast. Body copy works best around 1rem (16px) with line-height between 1.5 and 1.7 and line lengths capped near 60–75 characters using max-width or ch units. WCAG AA requires at least a 4.5:1 contrast ratio for normal body text and 3:1 for large headings and UI borders.',
        'Define CSS custom properties in :root for brand, surface, ink and muted text tokens. Constrain prose blocks with max-width: 65ch, set font-size: clamp(1.75rem, 3vw, 2.5rem) on headings, and inspect contrast ratios in browser DevTools.',
        'Apply consistent CSS variables, type scale and contrast-checked colors across your event site cards and body text.',
        null,
        'Review: design tokens prevent one-off color drift, ch limits improve reading comfort, and verified contrast keeps text legible on every screen.',
        [['What unit is ideal for limiting paragraph width by character count?', 'ch']]
      ),
      mod(
        'Chapter 2 · CSS styling & layout',
        'Responsive Flexbox, Grid and media queries',
        'Flexbox arranges items in one direction; Grid coordinates rows and columns. Start with a single-column phone layout and add a min-width media query when the content needs more room. Flexible widths, max-width and wrapping prevent horizontal overflow. A breakpoint should respond to the design, not a particular device brand. Test at 320px, tablet and laptop widths.',
        'Build a grid with grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)). Place three cards in it and resize the viewport. The min(100%, 16rem) clause lets a card shrink on narrow screens. Add gap and a centered max-width container; check that long titles wrap.',
        'Turn the event page into a responsive card layout. Make navigation and form controls usable at 320px and add a multi-column layout when space permits.',
        'Create a phone and laptop layout. Report the widths you tested, any overflow found, and the media query or flexible rule that fixed it.',
        'Review: build mobile first, use Flexbox for rows, Grid for two dimensions, and verify both width and usability at several viewport sizes.',
        [['Which CSS layout system handles rows and columns together?', 'grid'], ['What media-query feature tests the minimum viewport width?', 'min-width']]
      ),
      mod(
        'Chapter 3 · Interactive JavaScript',
        'JavaScript values, arrays and functions',
        'JavaScript adds programmable behavior to web pages. Use const by default and let only when a binding is reassigned. Model lists of items with arrays and transform them cleanly with map, filter and reduce instead of mutating shared globals. Keep pure calculation functions separate from DOM updates so logic is easy to inspect and debug.',
        'Store an array of session objects with title and seatsLeft. Write a small function getOpenSessions(sessions) using filter, then render the count cleanly. Check edge cases like empty arrays and zero remaining seats.',
        'Create a script that filters upcoming event sessions by category and computes total available spots using pure helper functions.',
        'Explain why const is preferred over var and describe how you tested an empty or non-matching filter result cleanly.',
        'Review: predictable state starts with pure data transformations before touching the DOM.',
        [['Which declaration prevents reassigning a variable binding?', 'const']]
      ),
      mod(
        'Chapter 3 · Interactive JavaScript',
        'JavaScript, the DOM and events',
        'The DOM is the browser representation of the document. JavaScript can select nodes, listen for events and update content. Use addEventListener rather than inline event attributes so behavior stays separate from HTML. Keep one source of truth for state. Use textContent for untrusted text and avoid injecting raw HTML. Test what happens when a control is clicked twice or used with a keyboard.',
        'Select a button with document.querySelector, add a click listener, toggle a Boolean and update a status element with textContent. Start with a useful default state. Give the status element aria-live="polite" if the change must be announced to assistive technology. Confirm that a keyboard user can reach and activate the button.',
        'Add an event attendance toggle or FAQ disclosure to your page. Make the state visible and verify the control works with click, Enter and Space.',
        'Implement an interaction and explain the selected element, event listener, state change and safe text update. Include the keyboard behavior you checked.',
        'Review: select → listen → update state → render. A control should communicate its state and work without a mouse.',
        [['Which property inserts plain text safely into the DOM?', 'textContent']]
      ),
      mod(
        'Chapter 4 · Async data & browser storage',
        'Fetch, async states and JSON APIs',
        'fetch requests data asynchronously and returns a Promise. Check response.ok before parsing JSON, and provide loading, empty and error states. For a static site, keep secrets out of browser code. Never treat a resolved Promise as automatic HTTP success—4xx and 5xx status codes require checking response.ok.',
        'Fetch a public JSON endpoint, show “Loading…” while waiting, render a short list on success and show a retry message on failure. Use try/catch around the await and do not assume a 404 response throws automatically.',
        'Add a data-driven section to your site with explicit loading, populated, empty and retry error states.',
        'Describe how you verified the loading state, checked response.ok, and tested offline or 404 error recovery in DevTools.',
        'Review: asynchronous requests always have four UI states—idle, loading, success and error—and every fetch call needs explicit status handling.',
        [['Which response property indicates an HTTP success status?', 'ok']]
      ),
      mod(
        'Chapter 4 · Async data & browser storage',
        'Client validation and localStorage',
        'Constraint validation attributes (required, minlength, type="email") work alongside custom JavaScript checks to guide users before submission. localStorage persists lightweight preferences (such as saved theme or bookmarked session IDs) across page reloads using JSON.stringify and JSON.parse wrapped in try/catch—never store secrets or authentication tokens in localStorage.',
        'Read saved session IDs from localStorage on page load, handle malformed JSON safely with try/catch, and save updates only when the user toggles a bookmark button.',
        'Persist user-bookmarked sessions across reloads using localStorage while handling empty or corrupted stored values safely.',
        null,
        'Review: browser storage improves UX for non-sensitive preferences, while real business rules and sensitive data stay on the server.',
        [['Which method converts a JavaScript value to text for localStorage?', 'JSON.stringify']]
      ),
      mod(
        'Chapter 5 · Accessibility & browser testing',
        'Keyboard navigation, focus and DevTools audits',
        'Every interactive element—links, buttons, inputs, disclosures and dialogs—must be reachable by Tab in a meaningful visual order and show a clear :focus-visible outline. Avoid clickable <div> elements; native <button> and <a> carry keyboard activation and semantics automatically. Use Lighthouse or DevTools Accessibility tree inspection to catch missing names and low contrast.',
        'Walk through your entire event page using only Tab, Shift+Tab, Enter and Space. Verify skip links or landmarks (<header>, <nav>, <main>, <footer>) appear cleanly in the Accessibility pane.',
        'Audit your event page with keyboard-only navigation and fix any missing labels, focus traps or invisible focus indicators.',
        null,
        'Review: semantic HTML, native controls and visible focus rings solve most web accessibility barriers before any extra ARIA is needed.',
        [['Which CSS pseudo-class highlights focus specifically for keyboard navigation?', ':focus-visible']]
      ),
      mod(
        'Chapter 6 · Performance & launch',
        'Asset optimization and HTTPS deployment',
        'Fast sites optimize what ships over the wire: size and compress images, supply explicit width and height attributes to prevent layout shift (CLS), defer non-critical scripts, and serve over HTTPS. Before launch, check links, console errors, responsive widths and live HTTP responses on the public domain—local file previews cannot confirm routing or TLS.',
        'Inspect network waterfall timing, verify every image has intrinsic dimensions, publish the static site over HTTPS, and check live status codes in DevTools on the deployed URL.',
        null,
        'Publish the finished site and repository. Explain how you verified HTTPS, narrow-screen layout, links, asset sizes and asynchronous data states.',
        'Review: deployment is only finished after inspecting the real live HTTPS site across narrow and wide viewports.',
        [['Which protocol protects traffic on a public deployed site?', 'https']]
      ),
    ],
  },
  {
    id: 'curriculum-fullstack-v2',
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    summary: 'Design, build, validate, secure, test and operate a complete web application backed by REST APIs, relational data and automated deployment.',
    project: {
      title: 'Build a personal learning tracker',
      brief: 'Build an authenticated application where a learner can create, list, edit and complete goals. Submit a working HTTPS app and source repository. An administrator reviews authorization and real behavior.',
      requirements: [
        'Responsive frontend with loading and error states',
        'Validated CRUD API with structured error codes',
        'Persistent relational data and versioned migrations',
        'Session-based authentication and owner authorization',
        'Automated tests and public HTTPS deployment',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · System architecture',
        'Trace a request through the stack',
        'A full stack feature crosses browser, API and database boundaries. The browser sends a request, the server validates it, the database stores or retrieves records, and the server returns a status and payload. Define the contract before implementation: method, path, request fields, success response and failures. Never ship database credentials or secret keys to browser JavaScript.',
        'For “save a goal,” POST /api/goals receives {title}. The API rejects a blank title, inserts a goal owned by the session user and returns 201 with its id. A rejected request returns a useful 4xx response. Draw the steps and mark where authentication, validation and storage occur.',
        'Write a request/response contract for creating and listing goals. Include an empty-title error and an unauthenticated error.',
        'Design a goal creation flow and explain what happens in the browser, API and database, including two failure paths.',
        'Review: contract first, server validation, then persistent data. Each layer has a distinct responsibility and errors must be visible.',
        [['Which HTTP method normally creates a resource?', 'POST']]
      ),
      mod(
        'Chapter 1 · System architecture',
        'Environment config, secrets and boundaries',
        'Applications run across local dev, automated tests, staging and production without code edits when configuration comes from environment variables. Keep secrets such as database keys and session signing secrets out of git history and client-side bundles. Validate required environment variables cleanly at startup so misconfigured deployments fail fast.',
        'Read PORT and DATABASE_URL from process.env inside a small server-only config module. Refuse to start production when DATABASE_URL or SESSION_SECRET is absent rather than falling back to hardcoded weak defaults.',
        'Extract environment parsing into a server configuration helper and add .env.example documenting non-secret keys.',
        null,
        'Review: separate code from environment config, keep secrets server-only, and validate critical env vars on startup.',
        [['Where should database passwords and signing secrets be kept out of?', 'git']]
      ),
      mod(
        'Chapter 2 · Frontend engineering',
        'Components, state and accessible interactions',
        'Break a UI into components with clear inputs and responsibilities. Local state can track form values, loading and errors; server data should be refreshed or updated after a successful mutation. Avoid storing the same fact in several places. Use labels, keyboard-operable buttons and clear focus indicators. A loading indicator alone is not enough if an error can leave the user stranded.',
        'A GoalForm has title, saving and error state. On submit it disables duplicate requests, calls the API, and on success clears the field and updates the list. On failure it retains the entered title and shows the server message. Test empty, success, slow and failed responses, including keyboard submission.',
        'Build a form and list component. Add a useful empty state, save-in-progress message and failure message.',
        null,
        'Review: components organize UI, state follows user actions and server responses, and accessibility is part of behavior.',
        [['Which UI state should prevent duplicate submissions?', 'loading'], ['Which HTML element connects text to a form control?', 'label']]
      ),
      mod(
        'Chapter 2 · Frontend engineering',
        'Client routing, forms and server state sync',
        'Multi-view apps coordinate URL state, filtered lists and fresh server responses after mutations. Prefer URL query parameters for shareable filters (?status=completed) and refresh or reconcile server state after POST/PATCH/DELETE calls instead of letting client caches drift out of sync with the database.',
        'Read initial filter status from URLSearchParams, update history on filter change, and re-fetch or update the authoritative goal array only after response.ok is true.',
        'Add filter tabs (All, Active, Completed) synced with the URL query string and clean empty-state messaging.',
        null,
        'Review: URL query strings keep views shareable, while server responses remain the single source of truth after mutations.',
        [['Where is shareable filter state best stored in a web app?', 'URL']]
      ),
      mod(
        'Chapter 3 · Backend APIs & validation',
        'HTTP endpoints and input validation',
        'Resource URLs make APIs predictable: GET /api/goals reads, POST creates, PATCH updates and DELETE removes. Validate types, lengths and allowed values at the server. Return 400 or 422 for invalid input, 404 for a missing record and 403 when a user is forbidden. Limit response fields to what the client needs and paginate large lists.',
        'A PATCH /api/goals/:id request may accept {completed: true}. Verify completed is Boolean, confirm the goal exists and belongs to the session user, then update it. Return the updated record. Tests should cover a valid change, a string instead of Boolean, a missing id and someone else’s id.',
        'Specify and implement a goal update endpoint with validation and ownership checks.',
        'Write a test matrix for GET, POST and PATCH that covers good input, bad input, missing records and cross-user access.',
        'Review: the API is a contract. Validation and authorization belong on the server even when the UI also checks input.',
        [['Which method partially updates a resource?', 'PATCH']]
      ),
      mod(
        'Chapter 3 · Backend APIs & validation',
        'Structured errors, status codes and pagination',
        'Predictable JSON error envelopes ({ error: { code, message } }) let the frontend display actionable feedback without leaking stack traces or SQL internals. Paginate list endpoints using bounded limit and offset/cursor parameters so growing user tables cannot exhaust server memory or slow down responses.',
        'Wrap route handlers in a single error helper that converts known ApiError values to 4xx statuses and logs unexpected 500s safely server-side while returning a neutral client message.',
        'Add bounded pagination (?limit=20&offset=0) and a standardized JSON error helper to your goals API.',
        null,
        'Review: clean error boundaries protect internals while bounded pagination keeps API latency predictable at scale.',
        [['Which status range indicates client or validation mistakes rather than server crashes?', '4xx']]
      ),
      mod(
        'Chapter 4 · Relational persistence',
        'Schema design, queries and migrations',
        'Create users and goals tables with primary keys, a goals.user_id foreign key and timestamps. Query goals by user_id using parameterized SQL. A migration records schema changes so every environment reaches the same structure. Add an index for a frequent owner lookup after checking the query plan. Use transactions when related writes must succeed or fail together.',
        'SELECT id,title,completed FROM goals WHERE user_id=? ORDER BY created_at DESC limits results to the current user when the parameter is the verified session id. Never take owner id from a browser field. A migration can add completed with a safe default, then a new app version can start using it.',
        'Design a goals table and write parameterized create and list queries. Run the migration on a disposable database first.',
        'Explain primary key, foreign key, owner index and how a migration protects existing goal rows.',
        'Review: schema encodes relationships, parameterized queries separate input from SQL, and migrations preserve production data.',
        [['What is a versioned schema change called?', 'migration']]
      ),
      mod(
        'Chapter 4 · Relational persistence',
        'Transactions, indexes and N+1 queries',
        'Multi-step database writes—such as creating an order and recording ledger entries or completing a milestone and awarding a badge—must run inside one transaction so partial failures roll back completely. Avoid N+1 loops (running one query inside a for-loop over rows) by fetching related counts or child rows with JOIN or IN queries.',
        'Replace a loop calling db.prepare("SELECT ... WHERE goal_id=?") inside a list handler with one grouped SQL query, and wrap multi-table writes in BEGIN IMMEDIATE ... COMMIT.',
        'Benchmark or inspect query counts for a grouped list query vs an N+1 loop and wrap a two-table write in a transaction.',
        null,
        'Review: transactions keep multi-table state atomic, while batching or joins eliminate N+1 query bottlenecks.',
        [['What pattern executes one extra query per parent row inside a loop?', 'N+1']]
      ),
      mod(
        'Chapter 5 · Identity & application security',
        'Sessions, password hashing and HttpOnly cookies',
        'Never store plain-text passwords—hash them with a memory-hard algorithm (scrypt, Argon2, or bcrypt) and compare digests in constant time. Issue opaque random session tokens stored hashed on the server, sent to the browser inside HttpOnly, Secure (in HTTPS) cookies with SameSite=Lax so client-side JavaScript cannot steal credentials.',
        'Verify user credentials on POST /api/auth/login, generate a random 32-byte token, store its SHA-256 hash in a sessions table with expiration, and set an HttpOnly cookie.',
        'Build a minimal register/login/logout flow using hashed passwords and server-validated HttpOnly session cookies.',
        'Explain why session tokens are stored hashed in the database and why HttpOnly blocks document.cookie access.',
        'Review: strong password hashing plus HttpOnly opaque session cookies protect learner accounts against credential leaks and XSS token theft.',
        [['Which cookie flag hides a session token from browser JavaScript?', 'HttpOnly']]
      ),
      mod(
        'Chapter 5 · Identity & application security',
        'Authorization boundaries, CSRF and injection defense',
        'Authentication establishes identity; authorization checks permissions on each record. Protect state-changing requests against CSRF by verifying Origin/Referer headers alongside SameSite cookies. Parameterized queries prevent SQL injection; output encoding reduces cross-site scripting. Hiding an edit button does not authorize an update.',
        'Create two learner accounts and one goal for each. Attempt to PATCH the other user’s goal using a valid session. The server must reject it without changing the row. Test a missing session and a forged owner id.',
        'Implement an ownership check for goal updates and an Origin check for state-changing requests.',
        null,
        'Review: trust the authenticated session, not a client-supplied user id. Security checks must be exercised with negative tests.',
        [['What decides whether a user may change a record?', 'authorization'], ['What attack uses untrusted input to alter SQL syntax?', 'SQL injection']]
      ),
      mod(
        'Chapter 6 · Automated testing',
        'Isolated API and database integration tests',
        'Tests are only reliable when each run starts with an isolated disposable database and exercises real HTTP routes, validation, authorization boundaries and persistence—not mocks that hide SQL bugs. Clean up temporary SQLite files cleanly after each test suite finishes.',
        'Spin up the server against a temporary random SQLite path in node:test, run migrations, register two users, test 401/403/422/201/200 responses, and assert row counts.',
        'Write an integration test verifying user registration, goal creation, cross-user 403 rejection and cleanup.',
        null,
        'Review: real HTTP + temporary DB integration tests catch contract, migration and authorization regressions before users ever see them.',
        [['Why should tests use isolated temporary databases?', 'isolation']]
      ),
      mod(
        'Chapter 6 · Automated testing',
        'End-to-end user journey verification',
        'Unit and API tests verify backend logic, while end-to-end browser tests (such as Playwright) confirm the real rendered UI, client scripts, forms, cookies and navigation work together without console errors or layout breaks.',
        'Launch Playwright against the built app, sign in via the login form, submit a new goal, reload the page, and assert the goal persists visually.',
        'Write a short browser check that creates a goal in the UI, reloads, and asserts no console errors occurred.',
        null,
        'Review: full browser journeys prove frontend state, APIs, cookies and database persistence actually integrate end to end.',
        [['What do end-to-end browser tests verify that API tests cannot?', 'UI']]
      ),
      mod(
        'Chapter 7 · Deployment & operations',
        'Production builds, TLS and process managers',
        'Production servers run compiled bundles (npm run build), manage Node processes under systemd or a supervisor so crashes restart automatically, and sit behind a reverse proxy (Caddy or Nginx) terminating HTTPS/TLS certificates and enforcing security headers.',
        'Inspect a systemd unit file using EnvironmentFile and Restart=on-failure alongside a Caddyfile reverse-proxying HTTPS to localhost:3000.',
        'Draft a production service unit and reverse-proxy config separating static/process runtime from persistent data.',
        null,
        'Review: immutable build directories paired with a process manager and TLS reverse proxy keep public deployments stable.',
        [['Which component terminates public HTTPS connections before Node?', 'reverse proxy']]
      ),
      mod(
        'Chapter 7 · Deployment & operations',
        'Database backups, health checks and rollbacks',
        'Build the app, run tests, back up persistent data before migrations, and deploy atomically (e.g., symlink cutover between releases). A /api/health endpoint verifies process and DB readiness, while retaining the prior release allows fast rollback if smoke tests fail.',
        'Take a consistent SQLite backup using .backup or Python sqlite3.backup, switch the /opt/elevate symlink to the new release, restart the service and verify /api/health plus a real user journey.',
        'Run a pre-cutover SQLite backup check and document exact symlink rollback steps for your tracker.',
        null,
        'Review: backups and tested rollback targets turn risky production releases into repeatable routine operations.',
        [['What should always be taken before a production migration?', 'backup']]
      ),
      mod(
        'Chapter 7 · Deployment & operations',
        'Structured logs, monitoring and incident triage',
        'When a production request fails, structured logs (status, route, error code, timestamp without secrets) let you pinpoint root causes rapidly. Monitor disk space, process memory, 5xx spikes and health checks so slow exhaustion (like full disks or leaked memory) is caught before an outage.',
        'Inspect systemd journal logs (journalctl -u app -n 100), check disk space with df -h, verify curl -fsS /api/health, and trace a 500 error safely without exposing PII.',
        null,
        'Document an operational runbook covering log inspection, disk checks, health endpoints and how to verify a live bug fix cleanly.',
        'Review: a full stack release finishes only when the system can be observed, backed up, rolled back and diagnosed in production.',
        [['Which endpoint reports whether the deployed app and database are ready?', 'health']]
      ),
    ],
  },
  {
    id: 'curriculum-python-v2',
    slug: 'python-basics',
    title: 'Python Basics',
    summary: 'Move from Python values, control flow and collections to modular design, virtual environments, file I/O, exception handling and automated tests.',
    project: {
      title: 'Create a command-line expense tracker',
      brief: 'Write a Python 3 application that adds, lists and summarizes expenses stored in a local CSV file. Submit a public repository with instructions and sample output.',
      requirements: [
        'Functions with clear inputs and return values',
        'Input validation and specific error handling',
        'CSV persistence using a context manager',
        'A summary grouped by category',
        'Automated tests for normal and invalid input',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · Python fundamentals',
        'Values, variables and expressions',
        'Python names refer to objects. Common types are int, float, str and bool. Use type() while learning, but design functions around meaningful values. Arithmetic has precedence, so use parentheses when an expression is hard to read. input() returns a string; convert it deliberately and handle invalid text. Avoid float for exact money calculations; decimal.Decimal is better when precision matters.',
        'Ask for a quantity with input(), strip surrounding spaces, then convert with int(). A user typing “three” raises ValueError. Print a helpful message rather than a traceback for expected bad input. For a price, Decimal("19.95") preserves decimal intent more reliably than a binary float.',
        'Write a small receipt calculator that reads quantities and prints a subtotal. Test valid, blank and invalid entries.',
        'Explain how you would read a price and quantity, choose types, calculate a total and respond to invalid input.',
        'Review: input is text, conversions can fail, and precision matters for money. Give variables descriptive names.',
        [['What type does input() return?', 'str'], ['What exception does int("abc") raise?', 'ValueError']]
      ),
      mod(
        'Chapter 1 · Python fundamentals',
        'Conditions, loops and debugging',
        'if/elif/else selects a branch based on Boolean expressions. Indentation defines a block. Use for when iterating over a sequence, range() for a count and while when the stopping condition changes during execution. Ensure a while loop can end. Debug by reproducing the input, reading the traceback and inspecting values near the failing line.',
        'For each number in [3, -1, 0], use if n > 0, elif n < 0 and else to classify it. Then count positive values with a for loop. Predict the output before running. If it differs, print intermediate values or use a debugger rather than randomly editing conditions.',
        'Build a number classifier and a menu loop that exits when the user chooses quit.',
        null,
        'Review: branches are mutually ordered; loops must make progress; a traceback identifies where to investigate.',
        [['Which keyword checks a second condition?', 'elif'], ['Which keyword exits a loop immediately?', 'break']]
      ),
      mod(
        'Chapter 2 · Collections and text',
        'Strings, formatting and lists',
        'Strings hold immutable text with handy methods such as strip(), lower(), split() and join(). Formatted string literals (f-strings) embed values cleanly with format specs like f"{amount:.2f}". Lists hold ordered mutable sequences supporting append, slicing and comprehensions.',
        'Normalize a raw category string with category.strip().title(), format totals with f"{total:.2f}", and filter positive items from a list using a list comprehension.',
        'Parse comma-separated expense lines cleanly, normalize whitespace and format an aligned summary report.',
        null,
        'Review: clean text normalization and explicit numeric formatting prevent sloppy display and duplicate labels.',
        [['Which string method trims leading and trailing spaces?', 'strip'], ['Which Python feature formats variables inline like f"{x:.2f}"?', 'f-string']]
      ),
      mod(
        'Chapter 2 · Collections and text',
        'Dictionaries, sets and grouping',
        'A dictionary maps keys to values and a set stores unique members. Choose based on the operation you need. Check an empty collection before dividing by its length. Use .get() or collections.defaultdict when keys may not exist yet.',
        'Store expenses as dictionaries with amount and category fields inside a list. Loop over them to sum amounts by category in another dictionary using totals.get(key, Decimal("0")). Test the empty-list case.',
        'Build an in-memory expense summary grouped by normalized category.',
        'Explain why you chose a dictionary for category totals and how you handle missing keys and an empty input list.',
        'Review: dictionaries enable fast keyed aggregation while sets enforce uniqueness.',
        [['Which collection stores unique values?', 'set']]
      ),
      mod(
        'Chapter 3 · Functions and modules',
        'Functions, parameters and scope',
        'A function should do one clear job, accept parameters and return a value when the caller needs a result. Use print() at the program boundary rather than inside every calculation. Type hints explain intended inputs, while docstrings clarify purpose. Avoid mutable default arguments like def add(items=[]).',
        'Define summarize(expenses) to return totals by category, then define format_summary(totals) to create display text. Separate calculation from presentation so tests can compare results cleanly.',
        'Refactor the expense summary into small focused functions with clear return values and no hidden global mutations.',
        'Describe function signatures for parsing an amount, adding an expense and summarizing data. State what each returns.',
        'Review: focused functions keep I/O at the edges and make calculations trivial to reuse and test.',
        [['Which keyword sends a function result to its caller?', 'return']]
      ),
      mod(
        'Chapter 3 · Functions and modules',
        'Modules, virtual environments and packages',
        'Organize reusable functions into separate .py modules and guard entry scripts with if __name__ == "__main__": so imports never trigger interactive prompts. Use python -m venv .venv to isolate project packages from the global Python install, and pin dependencies in requirements.txt or pyproject.toml.',
        'Put total_by_category in expense_math.py, import it from cli.py, and test importing expense_math via python -c "import expense_math" without triggering CLI menus.',
        'Split your tracker into a calculation module and a CLI entry point guarded by __name__ == "__main__".',
        null,
        'Review: clean module boundaries and isolated virtual environments prevent import side effects and dependency conflicts.',
        [['Which guard runs script code only when executed directly?', '__main__']]
      ),
      mod(
        'Chapter 4 · Files, errors and testing',
        'Files, CSV and JSON persistence',
        'Use pathlib.Path for paths and with for file operations so handles close even after an error. The csv module reads and writes rows with newline="" and UTF-8 encoding; json works well for nested configuration or structured exports. Never overwrite data blindly without validating input.',
        'Open expenses.csv with csv.DictReader and convert each amount with Decimal. When the file is new, write the CSV header once; when appending, keep newline="" and encoding="utf-8".',
        'Persist expenses to CSV and reload them on a second run, preserving exact decimal totals.',
        'Describe the file format, encoding, with block and how your program initializes a brand-new CSV file.',
        'Review: context managers and explicit UTF-8 encoding protect files against leaks and platform encoding surprises.',
        [['Which statement closes a file automatically after its block?', 'with']]
      ),
      mod(
        'Chapter 4 · Files, errors and testing',
        'Exceptions and defensive input handling',
        'Handle expected runtime failures—such as FileNotFoundError, InvalidOperation or ValueError—narrowly near the boundary where recovery makes sense. Avoid bare except: clauses that swallow syntax errors or KeyboardInterrupt; report line numbers or clear prompts so users know what failed.',
        'Wrap Decimal parsing per CSV row inside try/except InvalidOperation so one malformed line warns clearly and skips safely instead of crashing the whole report.',
        'Test your CSV reader with a missing file and a corrupted amount row, confirming friendly errors instead of raw tracebacks.',
        null,
        'Review: catch specific exceptions, never hide bugs behind broad except Exception blocks, and validate external files row by row.',
        [['Why should except clauses name specific exception types?', 'safety']]
      ),
      mod(
        'Chapter 4 · Files, errors and testing',
        'Tests, packages and a complete CLI',
        'Write tests for normal results, boundaries and failures. unittest or pytest can exercise pure functions without a database or terminal. Provide a README with setup and run commands. A CLI should show clear commands, useful errors and a way to exit. Never rely on a single successful manual run.',
        'Test summarize with no expenses, one category and several categories. Test parsing with a valid amount and invalid text. Use a temporary directory for file tests so a test cannot overwrite real expenses. Run the tests before publishing the repository.',
        'Add tests, usage instructions and sample output to the expense tracker.',
        'Submit a repository containing the CLI, tests and README. Explain how to run it, how records persist and what happens on invalid input.',
        'Review: the capstone combines types, collections, functions, files and tests into one usable program.',
        [['Which Python standard-library module provides unit tests?', 'unittest'], ['What file commonly explains how to run a project?', 'README']]
      ),
    ],
  },
  {
    id: 'curriculum-dataviz-v2',
    slug: 'data-visualization',
    title: 'Data Visualization',
    summary: 'Frame measurable questions, clean and reshape datasets, build truthful charts and communicate findings with reproducible reports.',
    project: {
      title: 'Publish a data story with two charts',
      brief: 'Choose a public dataset, document its source and cleaning, then publish two original charts and a short written analysis. Submit the report URL and source files for review.',
      requirements: [
        'A documented question, source and metric definitions',
        'Reproducible cleaning and aggregation',
        'Two appropriate charts with units and accessible labels',
        'A finding supported by data and a stated limitation',
        'Source repository or notebook with instructions',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · Analytical framing',
        'Questions, measures and data types',
        'Start with a question the audience can act on. Identify the unit of analysis, measure, dimension and time window. A category is different from a continuous number; a count is different from a rate. Document the denominator for every percentage. A chart is not automatically better than a table when exact values matter.',
        'For monthly course enrollments, each row may represent one enrollment. Group by calendar month to create a count. A completion rate instead needs completed enrollments divided by all eligible enrollments. Label the period and eligibility rule so the percentage has a clear meaning.',
        'Write a question and a data dictionary for a small public dataset.',
        null,
        'Review: a clear question and measure come before chart selection. Counts, rates and averages answer different questions.',
        [['What is the bottom part of a rate called?', 'denominator']]
      ),
      mod(
        'Chapter 2 · Data cleaning & preparation',
        'Cleaning, missing data and outliers',
        'Inspect types, duplicates, missing fields, impossible values and outliers before plotting. Missing is not the same as zero. Keep the source dataset unchanged and record each cleaning step in code or a reproducible notebook. A row removed for a valid reason should be counted and explained, because filtering can change the conclusion.',
        'If a CSV has dates stored as text and a blank revenue field, parse the date, flag invalid entries and decide whether blank means unknown. Compare row counts before and after cleaning. Create a summary of missing values by column. Do not fill every blank with zero just to make a chart render.',
        'Clean a sample table and record the number of rows and missing values before and after.',
        'Describe how you identify duplicate rows, parse dates and handle an unknown value without inventing data.',
        'Review: cleaning choices affect results. Preserve raw data and make the transformation repeatable.',
        [['Does a missing value automatically mean zero?', 'no']]
      ),
      mod(
        'Chapter 2 · Data cleaning & preparation',
        'Reshaping tidy tables and grouping',
        'Tidy datasets give each variable its own column and each observation its own row. Wide cross-tab spreadsheets often need melting or unpivoting before plotting code can group by category or date cleanly. Always keep track of row granularity before summing or averaging.',
        'Transform a spreadsheet with columns month, north, south into tidy rows (month, region, sales) before aggregating totals or plotting grouped bars.',
        'Normalize a multi-column CSV into tidy rows and verify the grand total matches before and after reshaping.',
        null,
        'Review: tidy structure turns awkward spreadsheet reports into clean inputs for plotting libraries.',
        [['Which table shape keeps one variable per column and one observation per row?', 'tidy']]
      ),
      mod(
        'Chapter 3 · Chart grammar & plots',
        'Bars, lines, histograms and scatterplots',
        'Use bars to compare categories, lines for a measure across ordered time, histograms for a numeric distribution and scatterplots for pairs of numeric values. Choose a chart based on the question, not decoration. Start a bar length scale at zero to avoid exaggeration; label any meaningful axis truncation on a line. Avoid crowded legends when direct labels work.',
        'Compare sales by product with horizontal bars, monthly sales with a line and order values with a histogram. A scatterplot of ad spending and sales may show association, but it cannot prove ad spending caused the change. Inspect outliers and sample sizes before describing a relationship.',
        'Choose chart types for four different questions and justify each choice.',
        'Create one category comparison and one time-series chart. Explain axes, zero baseline and why each encoding fits.',
        'Review: position and length are easier to compare than area. Chart choice must reflect data type and purpose.',
        [['Which chart commonly shows a numeric distribution?', 'histogram'], ['Which chart commonly shows ordered time?', 'line']]
      ),
      mod(
        'Chapter 3 · Chart grammar & plots',
        'Aggregation, scales and plotting code',
        'Aggregate only after understanding what each row means. A sum of revenue, average of ratings and count of learners are different operations. Check grouping keys and missing values. In Python, keep chart creation in a reproducible script or notebook so the output regenerates directly from cleaned source data.',
        'Read a CSV, parse dates, group by month and count rows. Plot month on the x-axis and count on the y-axis. Verify the first and last points against the grouped table. Export a readable image with title, units and source note.',
        'Create a reproducible grouped chart and compare three plotted values with the source table.',
        'Explain your grouping key, aggregation, axis units and how you checked plotted numbers.',
        'Review: plotting starts with a trustworthy tidy table. Validate transformed values before interpreting the visual.',
        [['Which operation totals numeric values?', 'sum'], ['What must be verified against the grouped table after plotting?', 'values']]
      ),
      mod(
        'Chapter 4 · Design & accessibility',
        'Labels, color and accessibility',
        'Use a takeaway title, axis labels with units, readable ticks and a source note. Color should encode a distinction or draw attention to a finding; it should not be the only way to distinguish categories. Check contrast and provide a text summary or data table for readers who cannot perceive the chart. Avoid 3D effects and dense grid lines that obscure values.',
        'Replace “Sales Chart” with “Sales rose after April, then leveled off.” Label the y-axis “Revenue (₹)” and the x-axis “Month.” Use one accent color for a highlighted period and a neutral color for the rest. Add an alt-text summary that states the trend and an important caveat.',
        'Revise a poorly labeled chart for readability and keyboard or screen-reader context.',
        null,
        'Review: chart design serves comparison and comprehension, including people who cannot see color or graphics.',
        [['What should an axis label include besides a name?', 'unit'], ['What text describes a chart for nonvisual readers?', 'alt text']]
      ),
      mod(
        'Chapter 4 · Design & accessibility',
        'Small multiples and summary tables',
        'When a single line chart gets tangled with eight overlapping series ("spaghetti chart"), split it into small multiples—a grid of small charts sharing identical axes so every group stays readable. Pair visual charts with a concise summary table whenever readers also need exact lookup figures.',
        'Create a 1×3 subplot grid sharing the same y-axis scale across North, South and West regions instead of crowding three intersecting lines on one overloaded legend.',
        'Convert a multi-series comparison into aligned small multiples sharing consistent axis limits.',
        null,
        'Review: small multiples and focused tables eliminate legend hunting while preserving honest scale comparisons.',
        [['What layout splits crowded series into side-by-side panels with shared axes?', 'small multiples']]
      ),
      mod(
        'Chapter 5 · Reproducible reporting',
        'Story, uncertainty and a publishable report',
        'State the key finding, evidence and limitation in that order. Distinguish correlation from causation. Report sample size and time period; avoid overclaiming a trend from a few points. A reproducible report includes its source, cleaning method, chart code and date of access. Review the final export at the size readers will actually see.',
        'A report might say “Enrollments increased 18% from May to June,” show the two counts and note that the data excludes offline registrations. Link the source and explain how the numbers were calculated.',
        'Write a short data story with a finding, supporting numbers and one limitation.',
        'Publish a two-chart report and source files. Explain how another analyst can reproduce the charts and where the evidence is uncertain.',
        'Review: credible visualization combines correct data, readable charts, careful language and reproducibility.',
        [['Does correlation prove causation?', 'no']]
      ),
    ],
  },
  {
    id: 'curriculum-git-v2',
    slug: 'git-basics',
    title: 'Basics of Git',
    summary: 'Practice a practical Git workflow from local commits and clean history to branches, pull requests, recovery and release tags.',
    project: {
      title: 'Complete a collaborative repository workflow',
      brief: 'Create an original small project repository, work on a feature branch, open a pull request and document a resolved conflict or review change. Submit the repository and pull request URLs.',
      requirements: [
        'Meaningful commit history and README',
        'A feature branch and pull request',
        'A reviewed change with test evidence',
        'A documented merge or conflict resolution',
        'A release tag and safe rollback explanation',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · Local history',
        'Repository, working tree and staging',
        'Git records snapshots of tracked files. git init creates a repository; git status distinguishes changed, staged and untracked files. The working tree holds current edits, the index stages selected changes and a commit records the staged snapshot. Inspect git diff and git diff --staged before committing so an unrelated file or secret is not included.',
        'Create README.md, run git status, edit it, then run git add README.md. Compare git diff with git diff --staged. After the commit, git log --oneline shows the new snapshot. Add generated output and secrets to .gitignore before staging; .gitignore does not remove a secret already committed.',
        'Initialize a repository and make two focused commits, checking status and staged diffs each time.',
        'Explain the difference between working tree, staging area and commit, with the commands you used.',
        'Review: inspect changes before staging and again before committing. A commit should capture one coherent change.',
        [['Which command shows changed and staged files?', 'git status']]
      ),
      mod(
        'Chapter 1 · Local history',
        'Commit quality, history and ignored files',
        'A useful commit message explains the change in a short imperative phrase. Keep commits small enough to review and large enough to represent a complete idea. git log shows ancestry; git show displays a commit’s patch. .gitignore patterns exclude untracked generated files, but previously tracked files remain tracked until removed from the index.',
        'Commit a feature as “Add input validation to signup form” rather than “stuff.” Inspect it with git show HEAD. Create a local build folder, add it to .gitignore and confirm git status does not list it. If a file was tracked already, use git rm --cached after confirming its contents are safe to remove from tracking.',
        'Write three logical commits and inspect each patch. Add a generated folder to .gitignore.',
        null,
        'Review: history communicates intent to future maintainers. Secrets need immediate removal and rotation if committed.',
        [['Which command displays the latest commit patch?', 'git show']]
      ),
      mod(
        'Chapter 2 · Branching and collaboration',
        'Branches, merges and conflicts',
        'A branch name points to a commit and moves as new commits are made. git switch -c feature/name creates and checks out a branch. A merge integrates histories. When overlapping edits conflict, inspect both sides and the surrounding intent, edit the final version, stage it and run tests. Removing conflict markers without resolving behavior is insufficient.',
        'On main, create a README section. On a feature branch, change the same line differently, then merge. Read the conflict markers and write one coherent final sentence. Run the project checks and finish the merge. Avoid changing unrelated files while resolving the conflict.',
        'Create a feature branch and deliberately resolve a small README conflict.',
        'Describe the conflicting changes, the final intended result, staging and tests after resolution.',
        'Review: branches isolate work; a conflict is a request for a human decision, not an error to hide.',
        [['Which command creates and selects a branch?', 'git switch -c'], ['Which command combines branch histories?', 'git merge']]
      ),
      mod(
        'Chapter 2 · Branching and collaboration',
        'Remotes, fetch, pull requests and review',
        'A remote is a named repository location. git clone copies a repository; git fetch downloads history without integrating it; git pull fetches and merges or rebases according to configuration. git push sends local commits. A pull request exposes the diff and tests for review. Do not force-push shared history without understanding who depends on it.',
        'Fetch origin, compare your branch with origin/main and push a feature branch. Open a pull request with a clear summary and test evidence. Respond to a review comment with a new commit, then confirm the pull request shows the intended final diff.',
        'Push a branch and open a pull request that explains the change and verification.',
        null,
        'Review: a remote synchronizes history; review verifies both code and rationale before integration.',
        [['Which command downloads history without merging?', 'git fetch'], ['Which command publishes local commits?', 'git push']]
      ),
      mod(
        'Chapter 3 · Recovery and releases',
        'Restore, revert, tags and release hygiene',
        'git restore can discard uncommitted edits, while git revert creates a new inverse commit that safely undoes a published mistake on shared branches. A tag such as v0.1.0 names a tested release commit cleanly. Keep generated artifacts and secrets out of history, and pair release tags with build and rollback verification.',
        'Make a practice commit, revert it safely with git revert HEAD, verify git status is clean, then create an annotated tag with git tag -a v0.1.0 -m "First release" and inspect git show v0.1.0.',
        'Practice safe undo with restore and revert, then tag a verified commit in a disposable repo.',
        'Submit your repository and explain how you would undo a published mistake without rewriting shared history, plus how you tagged your release.',
        'Review: choose undo tools based on whether work is shared, and anchor every release tag to passing checks.',
        [['Which command safely reverses a published commit with a new commit?', 'git revert']]
      ),
    ],
  },
  {
    id: 'curriculum-rdbms-v2',
    slug: 'relational-databases',
    title: 'Relational Database Basics',
    summary: 'Model entities and constraints, write safe SQL queries, aggregate with joins, inspect query plans and protect integrity with transactions.',
    project: {
      title: 'Design and query a small library database',
      brief: 'Create a relational schema for members, books and loans, populate sample data and provide SQL queries plus a written design note. Submit a repository for review.',
      requirements: [
        'Primary and foreign keys with constraints',
        'At least three related tables and sample rows',
        'Queries using JOIN, filtering and aggregation',
        'A transaction for issuing or returning a loan',
        'Indexes, backup and restore instructions',
      ],
    },
    modules: [
      mod(
        'Chapter 1 · Relational modeling',
        'Entities, rows, keys and relationships',
        'A table stores rows with typed columns. A primary key uniquely identifies a row; a foreign key connects it to another table. Model members, books and loans as separate entities. A member can have many loans and a book can appear in many loan records over time. Choose stable ids rather than names or titles as keys because those can repeat or change.',
        'members(id,name), books(id,title) and loans(id,member_id,book_id,loaned_at,returned_at) describe a library. Both loan foreign keys reference existing rows. Decide whether deleting a member with loans should be blocked or cascade; a default cascade can destroy history unexpectedly.',
        'Draw an entity relationship diagram for the library and write CREATE TABLE statements.',
        'Explain the primary and foreign keys, cardinalities and deletion behavior in your schema.',
        'Review: tables separate entities; keys preserve identity and referential integrity.',
        [['Which key uniquely identifies a row?', 'primary']]
      ),
      mod(
        'Chapter 1 · Relational modeling',
        'Constraints and normalization',
        'NOT NULL, UNIQUE, CHECK and foreign key constraints encode rules close to the data. Normalization avoids copying facts into many rows: store a book title in books, not every loan. A duplicated title can become inconsistent after an update. Denormalize only for a measured need with a clear synchronization plan.',
        'Set books.isbn UNIQUE when every ISBN represents one edition, and CHECK(returned_at IS NULL OR returned_at >= loaned_at). Keep member contact details in members rather than loans. Attempt an invalid insert to confirm constraints actually run; some databases require foreign key enforcement to be enabled.',
        'Add at least two constraints and test invalid rows. Remove a duplicated fact from the loans table.',
        null,
        'Review: normalized tables have a clear source of truth, while constraints make invalid states harder to store.',
        [['Which constraint rejects repeated values?', 'UNIQUE']]
      ),
      mod(
        'Chapter 2 · Core SQL queries',
        'SELECT, filtering, sorting and safe writes',
        'SELECT chooses columns, WHERE filters rows, ORDER BY sorts and LIMIT caps results. INSERT creates rows, UPDATE changes matching rows and DELETE removes them. Always check the WHERE condition before an UPDATE or DELETE. Use parameters for external values rather than string concatenation so user input cannot change SQL structure.',
        'SELECT id,title FROM books WHERE title LIKE ? ORDER BY title LIMIT 20 finds matching titles. Before updating a loan, run a SELECT with the same WHERE clause to see which row will change. Return affected row counts and handle a missing id instead of silently reporting success.',
        'Write create, read, update and delete queries for books with parameterized inputs.',
        'Explain how you would prevent a mass update and safely handle a user-supplied search term.',
        'Review: queries should select explicit columns, constrain mutations and separate data from SQL syntax.',
        [['Which clause filters rows before sorting?', 'WHERE']]
      ),
      mod(
        'Chapter 3 · Joins and aggregation',
        'INNER JOIN and LEFT JOIN across tables',
        'INNER JOIN keeps matching rows; LEFT JOIN also keeps unmatched rows from the left. Join loans to members and books on their keys to show names and titles. Be careful with WHERE filters on the right side of a LEFT JOIN—filtering right-side NULLs turns it into an INNER JOIN unintentionally.',
        'Join members to active loans inside the ON clause (LEFT JOIN loans l ON l.member_id=m.id AND l.returned_at IS NULL) so members with zero active loans stay in the output.',
        'Write a report showing all active loans with member names and book titles, plus a LEFT JOIN listing members with zero active loans.',
        'Explain why putting returned_at IS NULL inside WHERE instead of ON changes LEFT JOIN results.',
        'Review: join types control row preservation, while placing filters in ON vs WHERE preserves outer matches.',
        [['Which join keeps unmatched left-side rows?', 'LEFT JOIN']]
      ),
      mod(
        'Chapter 3 · Joins and aggregation',
        'GROUP BY, aggregates and subqueries',
        'GROUP BY collapses individual rows into summary groups evaluated with COUNT, SUM, AVG, MIN and MAX. HAVING filters groups after aggregation (whereas WHERE filters individual rows beforehand). Subqueries or CTEs (WITH ...) help break complex analytical questions into readable steps.',
        'Count active loans per member with GROUP BY m.id, m.name and add HAVING COUNT(l.id) >= 2 to find readers with multiple active loans.',
        'Write aggregate queries counting loans per member and most-borrowed books, testing edge cases with zero loans.',
        null,
        'Review: aggregation shifts query granularity to one row per group; verify join cardinality before counting.',
        [['Which clause groups rows for summary calculations like COUNT?', 'GROUP BY']]
      ),
      mod(
        'Chapter 4 · Performance and reliability',
        'Indexes and query execution plans',
        'An index can speed frequent WHERE, JOIN and ORDER BY operations, but costs storage and write time. Index loan.member_id and loan.book_id if those lookups are common. A composite index depends on column order. Use EXPLAIN or an equivalent query plan and realistic data to compare before and after; adding indexes blindly may not help a small table.',
        'Load sample loans and inspect EXPLAIN QUERY PLAN filtering by member_id before and after creating an index. Limit result pages; an index does not make returning every row cheap.',
        'Measure one library query before and after adding an index using a query plan.',
        null,
        'Review: indexes are measured tradeoffs. Query plans and realistic data guide decisions.',
        [['Which SQL keyword displays a query execution plan?', 'EXPLAIN']]
      ),
      mod(
        'Chapter 4 · Performance and reliability',
        'Transactions, concurrency and backups',
        'A transaction groups related changes atomically: BEGIN, then operations, then COMMIT or ROLLBACK. Issuing a loan might verify availability and insert the loan in one transaction. Keep transactions short. Use parameterized queries and least-privilege credentials. Back up data, test a restore and record recovery steps.',
        'Start a transaction, check that a book has no active loan, then insert a new loan. On a constraint or business-rule failure, roll back and confirm no partial row remains. Test restoring a backup into a separate file.',
        null,
        'Submit schema, queries, transaction, index rationale and a tested backup/restore procedure.',
        'Review: a reliable database protects consistency, confidentiality and recoverability, not just query speed.',
        [['Which command discards uncommitted transaction changes?', 'ROLLBACK']]
      ),
    ],
  },
];
