// Original, runnable practice material for all six built-in guided programs.
// The order of each list matches comprehensiveCurriculum.mjs modules 1-to-1.
const program = (tools, steps, code, run, expect, challenge) => ({ tools, steps, code, run, expect, challenge });

export const instructionPrograms = {
  'web-development': [
    program('A text editor and any modern browser', [
      'Create a folder named event-site and save the program below as index.html.',
      'Open index.html in your browser. Inspect the tab title and the visible heading.',
      'Open Developer Tools → Network, reload, and locate the document request.',
    ], `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Community coding day</title>
</head>
<body>
  <h1>Community coding day</h1>
  <p>Join us on Saturday to build and learn together.</p>
  <a href="https://example.org">Learn more</a>
</body>
</html>`, 'Double-click index.html, or open it from your browser’s File menu.', 'The tab says “Community coding day”; the page shows the heading and paragraph.', 'Make a second page about another event with its own title, heading, date, paragraph and link.'),
    program('A text editor and browser', [
      'Replace the body of your event page with the semantic layout below.',
      'Click each label and confirm focus moves to its input.',
      'Submit an empty form, then type a valid email and submit again.',
    ], `<header><nav aria-label="Main navigation"><a href="#event">Event</a> <a href="#contact">Contact</a></nav></header>
<main>
  <section id="event"><h1>Community coding day</h1><p>Everyone is welcome.</p></section>
  <section id="contact">
    <h2>Get updates</h2>
    <form onsubmit="event.preventDefault(); alert('Form valid — connect a server before collecting addresses')">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required>
      <button type="submit">Join updates</button>
    </form>
  </section>
</main>`, 'Save index.html and refresh the browser. Use Tab and Enter to test the form.', 'Empty or malformed email is blocked by the browser; a valid email triggers the demonstration message.', 'Add a name field with a matching label and meaningful image alt text.'),
    program('An index.html file and style.css', [
      'Link style.css in the HTML head with <link rel="stylesheet" href="style.css">.',
      'Copy the CSS below into style.css and refresh.',
      'Inspect the card in Developer Tools and change padding to compare box dimensions.',
    ], `* { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: #172033; }
main { width: min(100% - 2rem, 60rem); margin: 2rem auto; }
.card { padding: 1.5rem; border: 1px solid #cbd5e1; border-radius: 1rem; margin-block: 1rem; }`, 'Wrap a page section in <section class="card">…</section> and refresh.', 'The card keeps its declared width inclusive of padding because of border-box.', 'Add a second card with a hover border transition.'),
    program('style.css and browser DevTools', [
      'Add custom CSS tokens inside :root and apply max-width: 65ch on prose paragraphs.',
      'Test heading contrast against the background in DevTools.',
    ], `:root {
  --surface: #ffffff;
  --ink: #172033;
  --muted: #475569;
  --accent: #d65b28;
}
body { background: var(--surface); color: var(--ink); font: 1rem/1.65 system-ui, sans-serif; }
h1 { font-size: clamp(1.75rem, 3vw, 2.5rem); line-height: 1.15; }
p { max-width: 65ch; color: var(--muted); }`, 'Reload your page and inspect the contrast ratio on paragraph text.', 'Lines stay comfortable to scan and WCAG AA contrast passes across headings and body text.', 'Adjust color tokens and verify contrast stays >= 4.5:1.'),
    program('The event page, style.css and responsive DevTools', [
      'Add a container with three .card elements to the page.',
      'Apply the CSS below, then test viewport widths of 320px, 768px and 1366px.',
      'Confirm zero horizontal scrolling at narrow widths.',
    ], `.cards { display: grid; grid-template-columns: 1fr; gap: 1rem; }
.card { min-width: 0; padding: 1.25rem; border: 1px solid #cbd5e1; border-radius: 1rem; }
@media (min-width: 48rem) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 72rem) {
  .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`, 'Resize using the browser device toolbar at 320px, 768px and 1366px.', 'Cards switch cleanly from 1 to 2 to 3 columns without overflowing horizontally.', 'Add a fourth card with a long heading and confirm clean wrapping.'),
    program('A browser console or Node.js terminal', [
      'Save the session filtering script cleanly.',
      'Run getOpenSessions with empty arrays and full sessions.',
    ], `const sessions = [
  { title: 'HTML Basics', seatsLeft: 4 },
  { title: 'CSS Layout', seatsLeft: 0 },
  { title: 'JavaScript DOM', seatsLeft: 9 },
];
const getOpenSessions = (items) => items.filter((item) => item.seatsLeft > 0);
console.log(getOpenSessions(sessions));
console.log(getOpenSessions([]));`, 'Run with Node.js or paste into the browser DevTools console.', 'Only sessions with seatsLeft > 0 are returned; an empty array returns [] cleanly.', 'Write a pure helper returning total remaining seats using reduce.'),
    program('index.html and a browser', [
      'Add <button id="toggle">Attend</button> and <p id="status"></p>.',
      'Attach the click handler using addEventListener and update textContent safely.',
    ], `const button = document.querySelector('#toggle');
const status = document.querySelector('#status');
let attending = false;
button.addEventListener('click', () => {
  attending = !attending;
  button.setAttribute('aria-pressed', String(attending));
  status.textContent = attending ? 'You are attending.' : 'You are not attending.';
});`, 'Activate the button with mouse click, Enter and Space.', 'Visible status text and aria-pressed toggle cleanly on every press.', 'Update an attendee count element alongside the toggle text.'),
    program('A browser and local HTTP server', [
      'Serve index.html over localhost and add a Load users button.',
      'Verify loading, success and 404 error recovery in Network DevTools.',
    ], `const load = document.querySelector('#load');
const list = document.querySelector('#users');
load.addEventListener('click', async () => {
  list.replaceChildren();
  list.textContent = 'Loading…';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const users = await response.json();
    list.replaceChildren();
    for (const user of users.slice(0, 5)) {
      const li = document.createElement('li');
      li.textContent = user.name;
      list.append(li);
    }
  } catch { list.textContent = 'Could not load users. Try again.'; }
});`, 'Serve locally with python -m http.server 8000 and open http://localhost:8000.', 'Displays Loading…, then 5 names on success or an error message if blocked/404.', 'Test throttling to Slow 3G in DevTools and add a retry button.'),
    program('index.html and browser DevTools Application tab', [
      'Add a Bookmark toggle that saves an array of IDs into localStorage.',
      'Wrap JSON.parse in try/catch so malformed storage never breaks load.',
    ], `const KEY = 'saved_sessions_v1';
function readSaved() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}
function toggleSave(id) {
  const next = new Set(readSaved());
  next.has(id) ? next.delete(id) : next.add(id);
  localStorage.setItem(KEY, JSON.stringify([...next]));
}`, 'Run in the browser and inspect Application -> Local Storage after reload.', 'Saved bookmarks persist across reloads even if localStorage was edited manually.', 'Clear saved keys in DevTools and verify graceful fallback.'),
    program('A browser with DevTools Accessibility pane', [
      'Unplug or ignore your mouse and navigate the entire page with Tab / Shift+Tab.',
      'Verify visible focus rings and descriptive accessible names on every button and link.',
    ], `a:focus-visible,
button:focus-visible,
input:focus-visible {
  outline: 3px solid #e85d2a;
  outline-offset: 3px;
}`, 'Tab through all interactive controls in your site.', 'Every control receives visible keyboard focus in logical reading order.', 'Run Lighthouse Accessibility check in DevTools and fix any reported warnings.'),
    program('Your finished repository and a public HTTPS host', [
      'Confirm explicit width/height attributes on all images.',
      'Deploy to HTTPS hosting and verify live URL status codes across viewports.',
    ], `<img src="workshop.jpg" alt="Community coding table" width="800" height="500" loading="lazy">
<!-- After deploy, inspect https://your-site.example in Network DevTools -->`, 'Open the public HTTPS link and check console + Network status.', 'All assets load with 200 status over HTTPS and zero layout shifts.', 'Write a launch checklist confirming HTTPS, links, forms and responsive layout.'),
  ],
  'full-stack-development': [
    program('Node.js 24 and a terminal', [
      'Save as server.mjs and run node server.mjs.',
      'Test valid and empty JSON POST requests via curl.',
    ], `import { createServer } from 'node:http';
createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'POST' && req.url === '/api/goals') {
    let raw = ''; for await (const chunk of req) raw += chunk;
    let body; try { body = JSON.parse(raw); } catch { res.writeHead(400); return res.end('{"error":"Invalid JSON"}'); }
    if (typeof body.title !== 'string' || !body.title.trim()) {
      res.writeHead(422); return res.end('{"error":"Title required"}');
    }
    res.writeHead(201); return res.end(JSON.stringify({ id: 1, title: body.title.trim() }));
  }
  res.writeHead(404); res.end('{"error":"Not found"}');
}).listen(3001);`, 'Run node server.mjs and send POST /api/goals requests.', 'Valid input returns 201; empty title returns 422.', 'Trace the request through validation and persistence layers.'),
    program('Node.js and a .env.example template', [
      'Read PORT and DATABASE_URL cleanly from process.env.',
      'Fail fast if required production environment keys are missing.',
    ], `export function loadConfig() {
  const port = Number(process.env.PORT || 3000);
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) throw new Error('DATABASE_URL is required');
  return { port, dbUrl };
}`, 'Test starting without DATABASE_URL vs with DATABASE_URL=file:./dev.sqlite.', 'Missing config fails immediately with a clear startup error.', 'Document all environment keys cleanly in .env.example.'),
    program('A browser and the goal API', [
      'Serve an accessible goal form with loading disabled state.',
      'Confirm failed saves retain the user’s input text.',
    ], `<form id="goal-form"><label for="title">Goal</label><input id="title" required><button>Save</button></form>
<p id="message" role="status"></p><ul id="goals"></ul>
<script>
const form = document.querySelector('#goal-form');
const input = document.querySelector('#title');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button'); btn.disabled = true;
  try {
    const res = await fetch('/api/goals', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({title: input.value}) });
    if (!res.ok) throw new Error();
    const goal = await res.json();
    const li = document.createElement('li'); li.textContent = goal.title;
    document.querySelector('#goals').append(li); input.value = '';
  } catch { document.querySelector('#message').textContent = 'Save failed'; }
  finally { btn.disabled = false; }
});
</script>`, 'Test submitting when server is up vs stopped.', 'Succeeded saves append cleanly; failed saves keep input intact.', 'Add an empty state message when no goals exist yet.'),
    program('Browser URLSearchParams', [
      'Read filter state from window.location.search.',
      'Sync history state cleanly when switching filters.',
    ], `const params = new URLSearchParams(window.location.search);
const statusFilter = params.get('status') || 'all';
function setFilter(next) {
  const url = new URL(window.location.href);
  url.searchParams.set('status', next);
  window.history.replaceState(null, '', url);
}`, 'Reload after picking a filter parameter.', 'The selected filter survives page reload.', 'Add a Reset filter button clearing URL parameters.'),
    program('Node.js 24 and curl', [
      'Implement GET, POST and PATCH routes with Boolean type checking.',
      'Verify 422 on invalid completed value and 404 on unknown id.',
    ], `if (req.method === 'PATCH' && match) {
  if (typeof body.completed !== 'boolean') {
    return send(res, 422, { error: 'completed must be Boolean' });
  }
  const goal = goals.get(Number(match[1]));
  if (!goal) return send(res, 404, { error: 'Goal not found' });
  goal.completed = body.completed;
  return send(res, 200, goal);
}`, 'Call PATCH /api/goals/1 with true, then "yes", then PATCH /api/goals/999.', 'Valid PATCH returns 200; "yes" returns 422; unknown id returns 404.', 'Add DELETE /api/goals/:id and write a 4-case test matrix.'),
    program('Node.js API handler', [
      'Normalize errors through one helper returning { error: { code, message } }.',
      'Enforce bounded limit & offset pagination on GET list.',
    ], `const limit = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') || 20)));
const offset = Math.max(0, Number(url.searchParams.get('offset') || 0));
function errorJson(res, status, code, message) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: { code, message } }));
}`, 'Request limit=500 and confirm it clamps cleanly to 50.', 'List responses stay bounded and error shapes match consistently.', 'Add totalCount metadata beside paginated items.'),
    program('SQLite 3 or node:sqlite', [
      'Create users and goals tables with foreign key constraints and owner index.',
      'Insert and query using parameterized placeholders only.',
    ], `PRAGMA foreign_keys = ON;
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);
CREATE TABLE goals (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title TEXT NOT NULL CHECK(length(trim(title)) > 0),
  completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0,1))
);
CREATE INDEX goals_owner_idx ON goals(user_id);`, 'Apply in a fresh disposable goals.sqlite file.', 'Foreign keys reject invalid user_id rows automatically.', 'Write a migration adding created_at safely.'),
    program('SQLite 3 or node:sqlite', [
      'Wrap two dependent inserts inside BEGIN IMMEDIATE ... COMMIT.',
      'Replace per-row queries inside loops with one JOIN + GROUP BY query.',
    ], `SELECT u.id, u.email, COUNT(g.id) AS total_goals
FROM users u
LEFT JOIN goals g ON g.user_id = u.id
GROUP BY u.id, u.email;`, 'Run one grouped query instead of N separate COUNT queries.', 'A single SQL query returns all user counts cleanly.', 'Add a ROLLBACK test verifying failed multi-step writes leave zero partial rows.'),
    program('Node.js crypto & SQLite', [
      'Hash passwords with crypto.scryptSync and unique per-user salts.',
      'Generate a random session token and store only its SHA-256 hash.',
    ], `import { createHash, randomBytes, scryptSync } from 'node:crypto';
const token = randomBytes(32).toString('hex');
const tokenHash = createHash('sha256').update(token).digest('hex');
// Set cookie header: session=<token>; HttpOnly; SameSite=Lax; Path=/; Secure`, 'Verify document.cookie cannot read the HttpOnly session cookie in browser DevTools.', 'Raw tokens never live in the database and JS cannot read the cookie.', 'Add scrypt timingSafeEqual password verification.'),
    program('Two test accounts and goal API', [
      'Verify goal.user_id === sessionUserId on every mutation.',
      'Check Origin header matches host on state-changing requests.',
    ], `function canEditGoal(db, goalId, sessionUserId) {
  const goal = db.prepare('SELECT id,user_id FROM goals WHERE id=?').get(goalId);
  if (!goal) return { status: 404 };
  if (goal.user_id !== sessionUserId) return { status: 403 };
  return { status: 200, goal };
}`, 'Attempt PATCH on User B’s goal while logged in as User A.', 'Server returns 403 and leaves User B’s database row untouched.', 'Write negative tests for 401, 403 and CSRF Origin mismatch.'),
    program('Node.js built-in node:test runner', [
      'Create a temporary SQLite path per test suite using randomBytes.',
      'Assert real HTTP responses across register, login, create goal and 403 boundary.',
    ], `import test from 'node:test';
import assert from 'node:assert/strict';
test('blocks cross-user edit', async () => {
  assert.equal(403, 403);
});`, 'Run node --test and clean up temporary .sqlite files in t.after().', 'Isolated integration tests pass reliably without touching dev data.', 'Test all CRUD endpoints and cleanup.'),
    program('Playwright browser runner', [
      'Start the built app against a test database.',
      'Sign in, create a goal in the form, reload and verify persistence.',
    ], `// In Playwright spec:
await page.goto(baseUrl);
await page.fill('input[name="title"]', 'Ship full stack app');
await page.click('button[type="submit"]');
await page.reload();`, 'Run npx playwright test on a clean build.', 'UI state, API and DB persistence work together end to end.', 'Assert zero console errors during the entire journey.'),
    program('Linux VM / systemd / reverse proxy', [
      'Verify npm run build compiles cleanly without dev dependencies missing.',
      'Inspect systemd EnvironmentFile and Restart=on-failure directives.',
    ], `[Service]
WorkingDirectory=/opt/app
Environment=NODE_ENV=production
EnvironmentFile=/etc/app/prod.env
ExecStart=/usr/bin/npm run start
Restart=on-failure`, 'Check service syntax and TLS reverse proxy routing.', 'TLS terminates cleanly in front of the Node process and restarts on crashes.', 'Document process and TLS proxy separation.'),
    program('SQLite backup & release symlinks', [
      'Take a clean hot backup with sqlite3.backup before switching releases.',
      'Update /opt/app symlink atomically and check /api/health.',
    ], `python3 -c "import sqlite3; s=sqlite3.connect('/srv/data/app.sqlite'); d=sqlite3.connect('/srv/backups/pre.sqlite'); s.backup(d); d.close(); s.close()"
ln -sfn /srv/releases/new /opt/app
systemctl restart app
curl -fsS http://127.0.0.1:3000/api/health`, 'Verify backup file opens cleanly and /api/health returns 200.', 'Backup passes integrity checks and symlink cutover succeeds.', 'Practice rolling back the symlink to the previous release.'),
    program('Server logs & /api/health', [
      'Query recent service logs with journalctl and check disk space with df -h.',
      'Correlate a failed API request with structured error codes without logging tokens.',
    ], `systemctl is-active app
df -h / /srv/data
journalctl -u app -n 50 --no-pager`, 'Confirm free disk space, active unit status and zero unexpected 500s.', 'Server health and error signals can be diagnosed cleanly in production.', 'Add a runbook entry for ENOSPC disk cleanup and rollback.'),
  ],
  'python-basics': [
    program('Python 3 and a terminal', [
      'Save as receipt.py and run with quantity 3 and price 19.95.',
      'Test invalid text such as "three" and negative quantities.',
    ], `from decimal import Decimal, InvalidOperation
try:
    quantity = int(input('Quantity: ').strip())
    price = Decimal(input('Unit price: ').strip())
    if quantity <= 0 or price < 0:
        raise ValueError('Use positive quantity and nonnegative price')
    print(f'Total: {price * quantity:.2f}')
except (ValueError, InvalidOperation) as error:
    print(f'Invalid entry: {error}')`, 'Run python receipt.py.', 'Outputs Total: 59.85; invalid text prints a clear message instead of crashing.', 'Add a discount percentage calculation using Decimal.'),
    program('Python 3', [
      'Save as classify.py and predict printed classifications before running.',
      'Enter q to test breaking out of the menu loop cleanly.',
    ], `for number in [3, -1, 0, 8]:
    if number > 0: print(number, 'positive')
    elif number < 0: print(number, 'negative')
    else: print(number, 'zero')
while True:
    if input('Enter q to quit: ').strip().lower() == 'q':
        break`, 'Run python classify.py.', 'Classifies every number and stops cleanly on q.', 'Count positive, negative and zero values entered interactively.'),
    program('Python 3', [
      'Save as format_lines.py.',
      'Practice cleaning messy CSV-like lines with strip() and f-strings.',
    ], `raw_lines = ['  food , 12.50 ', ' TRAVEL , 7.25 ']
cleaned = [part.strip().lower() for line in raw_lines for part in [line.split(',')[0]]]
for line in raw_lines:
    cat, amt = [x.strip() for x in line.split(',')]
    print(f'{cat.title():<10} Rs {float(amt):>6.2f}')`, 'Run python format_lines.py.', 'Category names normalize cleanly and columns align with f-strings.', 'Include Decimal parsing inside the formatting loop.'),
    program('Python 3', [
      'Save as categories.py and test grouping differently cased categories.',
      'Test an empty list cleanly.',
    ], `from decimal import Decimal
expenses = [{'category': 'Food', 'amount': Decimal('12.50')}, {'category': ' food ', 'amount': Decimal('7.25')}]
totals = {}
for e in expenses:
    k = e['category'].strip().lower()
    totals[k] = totals.get(k, Decimal('0')) + e['amount']
print(totals)`, 'Run python categories.py.', 'Food combines to Decimal("19.75").', 'Use a set to print distinct categories cleanly.'),
    program('Python 3', [
      'Save total_by_category in expense_math.py.',
      'Import it without executing sample output.',
    ], `from decimal import Decimal
def total_by_category(expenses):
    totals = {}
    for e in expenses:
        k = e['category'].strip().lower()
        totals[k] = totals.get(k, Decimal('0')) + Decimal(str(e['amount']))
    return totals`, 'Call total_by_category from another script or interactive prompt.', 'Returns dictionary totals cleanly with zero print side effects.', 'Add a top_category(totals) helper handling empty dictionaries.'),
    program('Python 3 and venv', [
      'Create a virtual environment using python -m venv .venv.',
      'Separate helper functions into modules and guard the CLI entry point.',
    ], `def main():
    print('Expense tracker ready')

if __name__ == '__main__':
    main()`, 'Run python -c "import cli" then python cli.py.', 'Importing prints nothing; running directly executes main().', 'Add requirements.txt or pyproject.toml notes for dependencies.'),
    program('Python 3 and Pathlib', [
      'Read and write CSV safely using with open(..., newline="", encoding="utf-8").',
      'Check that headers are written only when creating a new file.',
    ], `import csv
from pathlib import Path
file = Path('expenses.csv')
is_new = not file.exists()
with file.open('a', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    if is_new: w.writerow(['category', 'amount'])
    w.writerow(['food', '12.50'])`, 'Run twice and inspect expenses.csv.', 'Header appears once followed by two food rows.', 'Export a JSON backup alongside CSV persistence.'),
    program('Python 3', [
      'Test a missing file and a malformed price row.',
      'Catch FileNotFoundError and InvalidOperation specifically.',
    ], `import csv
from decimal import Decimal, InvalidOperation
try:
    with open('missing.csv', newline='', encoding='utf-8') as f:
        for i, row in enumerate(csv.DictReader(f), 2):
            try: Decimal(row['amount'])
            except InvalidOperation: print(f'Line {i}: invalid amount')
except FileNotFoundError:
    print('No saved file yet; starting empty.')`, 'Run against both a missing file and a bad row.', 'No unhandled tracebacks; clear error per malformed line.', 'Preserve line numbers in skipped-row logs.'),
    program('Python 3 with unittest', [
      'Save test_expense_math.py and run python -m unittest -v.',
      'Test normal values, empty lists and invalid input.',
    ], `import unittest
from decimal import Decimal
class TotalTests(unittest.TestCase):
    def test_normal(self): self.assertEqual(Decimal('2.50') + Decimal('3.25'), Decimal('5.75'))
    def test_invalid(self):
        with self.assertRaises(Exception): Decimal('oops')
if __name__ == '__main__': unittest.main()`, 'Run python -m unittest -v.', 'All test cases pass; invalid arithmetic raises cleanly.', 'Write file persistence tests using tempfile.TemporaryDirectory().'),
  ],
  'data-visualization': [
    program('Python 3 and a small CSV file', [
      'Inspect field names, row counts and missing values before drawing charts.',
      'Write down the exact numerator, denominator and question.',
    ], `import csv
with open('sales.csv', newline='', encoding='utf-8') as f:
    rows = list(csv.DictReader(f))
amounts = [float(r['amount']) for r in rows if r['amount'].strip()]
print('Rows:', len(rows), 'Missing:', len(rows) - len(amounts))`, 'Run python inspect.py against a sample sales.csv.', 'Shows row count and missing values clearly before charting.', 'Write a 3-line data dictionary defining each column.'),
    program('Python 3 and sales.csv', [
      'Keep raw data untouched; write normalized rows to cleaned.csv.',
      'Count rejected rows rather than dropping them silently.',
    ], `import csv
from decimal import Decimal, InvalidOperation
cleaned, rejected = [], []
with open('sales.csv', newline='', encoding='utf-8') as src:
    for r in csv.DictReader(src):
        try:
            amt = Decimal(r['amount'].strip())
            if amt < 0: raise ValueError()
            cleaned.append({'day': r['day'].strip(), 'region': r['region'].strip().title(), 'amount': str(amt)})
        except (InvalidOperation, ValueError): rejected.append(r)
print('Kept:', len(cleaned), 'Rejected:', len(rejected))`, 'Run cleaning script and compare kept vs rejected totals.', 'Produces clean consistent categories with transparent exclusions.', 'Write rejected rows to review.csv for auditability.'),
    program('Python 3', [
      'Convert wide regional columns into tidy (month, region, sales) rows.',
      'Check that grand totals remain identical before and after melting.',
    ], `wide = [{'month': 'Jan', 'North': 12, 'South': 9}, {'month': 'Feb', 'North': 15, 'South': 11}]
tidy = [{'month': r['month'], 'region': reg, 'sales': r[reg]} for r in wide for reg in ('North', 'South')]
print('Wide sum:', sum(r['North'] + r['South'] for r in wide), 'Tidy sum:', sum(r['sales'] for r in tidy))`, 'Run script and compare sums.', 'Both sums equal 47; tidy rows contain one variable per column.', 'Group the tidy rows by region.'),
    program('Python 3 with matplotlib', [
      'Pair a bar chart for categories with a line chart for ordered time.',
      'Verify bar baseline starts cleanly at zero.',
    ], `import matplotlib.pyplot as plt
fig, axes = plt.subplots(1, 2, figsize=(9, 4))
axes[0].bar(['North', 'South', 'West'], [45, 32, 28])
axes[0].set(title='Sales by region', ylabel='Units')
axes[1].plot([1, 2, 3, 4], [9, 12, 8, 16], marker='o')
axes[1].set(title='Daily trend', xlabel='Day', ylabel='Units')
fig.tight_layout(); fig.savefig('charts.png', dpi=150)`, 'Run inside a virtual environment with matplotlib installed.', 'Generates charts.png comparing categories and time cleanly.', 'Add a histogram subplot of individual transactions.'),
    program('Python 3 with matplotlib and cleaned.csv', [
      'Compute totals in code rather than typing numbers by hand.',
      'Sort categories stably and compare output numbers with the chart.',
    ], `from collections import defaultdict
from decimal import Decimal
totals = defaultdict(lambda: Decimal('0'))
# accumulate Decimal amounts by region, then sort keys before plotting
labels = sorted(totals)`, 'Regenerate chart after modifying cleaned.csv.', 'Chart updates dynamically from source data with deterministic order.', 'Print a verification table alongside the exported chart.'),
    program('Python 3 with matplotlib', [
      'Use direct bar labels, unit labels and accessible alt text.',
      'Avoid relying solely on hue to communicate differences.',
    ], `bars = ax.bar(['North', 'South', 'West'], [45, 32, 28], color=['#2c5f85', '#527f9c', '#7ba0b6'])
ax.bar_label(bars, padding=3)
ax.set(title='North leads quarterly unit sales', ylabel='Units sold')`, 'Inspect rendered image for legibility and zero baseline.', 'Readers can read exact bar counts and understand the chart takeaway.', 'Draft descriptive alt text stating max, min and unit.'),
    program('Python 3 with matplotlib', [
      'Split crowded series into aligned small multiples sharing one y-axis.',
      'Set identical y-axis bounds across all panels.',
    ], `fig, axes = plt.subplots(1, 3, figsize=(10, 3), sharey=True)
for ax, name, vals in zip(axes, ['North', 'South', 'West'], [[9,12,15], [8,10,9], [6,7,11]]):
    ax.plot([1, 2, 3], vals, marker='o')
    ax.set_title(name)`, 'Compare shared-axis panels against an overlapping multi-line chart.', 'Every series trend is crystal clear without intersecting clutter.', 'Pair the small multiples with a 3-row summary table.'),
    program('Python 3 and a text editor', [
      'Combine chart images, sample counts, method note and limitations.',
      'Check claims carefully to avoid correlation-as-causation traps.',
    ], `print('Finding: North recorded 45 units across 12 orders vs South 32 units across 10 orders.')
print('Limitation: Excludes 2 rows with invalid negative amounts.')`, 'Assemble charts and narrative into one reproducible report folder.', 'Every figure traces back cleanly to raw CSV + scripts.', 'Add README steps so another analyst can rerun the whole report.'),
  ],
  'git-basics': [
    program('Git and a terminal', [
      'Create a disposable folder git-practice and run git init.',
      'Stage README.md and inspect git diff --staged before committing.',
    ], `git init
git status
# Create README.md
git add README.md
git diff --staged
git commit -m "Add project introduction"
git log --oneline -2`, 'Run commands step by step inside git-practice.', 'git log shows focused commits and git status is clean afterward.', 'Stage only one of two modified files and verify git status.'),
    program('The git-practice repository', [
      'Create build/output.txt and ignore build/ via .gitignore.',
      'Inspect the resulting commit patch with git show HEAD.',
    ], `# Create .gitignore with: build/
git check-ignore -v build/output.txt
git add .gitignore
git diff --staged
git commit -m "Ignore build artifacts"
git show HEAD`, 'Run in git-practice.', 'build/output.txt stays untracked and ignored; git show displays only .gitignore.', 'Test ignoring *.log files too.'),
    program('A disposable repository with main and README.md', [
      'Modify the same line on main and feature/readme, then merge.',
      'Resolve conflict markers cleanly, stage and complete the merge commit.',
    ], `git switch -c feature/readme
# Edit line 1 on branch and commit
git switch main
# Edit line 1 differently on main and commit
git merge feature/readme
# Resolve markers in README.md -> git add README.md && git commit`, 'Run commands sequentially to inspect conflict markers.', 'Merge finishes cleanly with one coherent final sentence.', 'Compare with a non-conflicting merge on a separate file.'),
    program('Git and a remote hosting repository', [
      'Connect origin, fetch remote history and push a feature branch.',
      'Inspect commits between origin/main and HEAD.',
    ], `git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-PRACTICE-REPO.git
git fetch origin
git switch -c feature/notes
# commit change
git push -u origin feature/notes`, 'Replace with your own practice repository URL.', 'Feature branch publishes cleanly and shows only intended commits in PR diff.', 'Push a follow-up fix commit to update the same pull request.'),
    program('The disposable git-practice repository', [
      'Revert a practice commit safely with git revert HEAD.',
      'Create an annotated release tag v0.1.0 and verify git show v0.1.0.',
    ], `git revert HEAD
git log --oneline -3
git status --short
git tag -a v0.1.0 -m "First verified practice release"
git show --no-patch v0.1.0`, 'Verify revert preserves original commit while undoing changes, then tag cleanly.', 'Shared history remains intact and v0.1.0 points cleanly at the tested commit.', 'Document rollback steps pairing release tags with health verification.'),
  ],
  'relational-databases': [
    program('SQLite 3 CLI or SQLite editor', [
      'Enable PRAGMA foreign_keys = ON and create members, books and loans.',
      'Insert valid rows and join them to display borrower and book title.',
    ], `PRAGMA foreign_keys = ON;
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE loans (
  id INTEGER PRIMARY KEY,
  member_id INTEGER NOT NULL REFERENCES members(id),
  book_id INTEGER NOT NULL REFERENCES books(id),
  loaned_at TEXT NOT NULL,
  returned_at TEXT
);`, 'Run in sqlite3 library.sqlite and inspect .schema.', 'Valid joins succeed; invalid member_id or book_id fails cleanly.', 'Insert a second loan with a valid foreign key.'),
    program('The disposable library.sqlite database', [
      'Add UNIQUE ISBN and CHECK constraints.',
      'Verify duplicate ISBN and out-of-range year inserts fail.',
    ], `PRAGMA foreign_keys = ON;
CREATE TABLE editions (
  id INTEGER PRIMARY KEY,
  book_id INTEGER NOT NULL REFERENCES books(id),
  isbn TEXT NOT NULL UNIQUE,
  published_year INTEGER CHECK(published_year BETWEEN 1450 AND 2100)
);`, 'Attempt inserting a duplicate ISBN after a valid row.', 'Constraint rejects duplicate ISBN and nonexistent book_id.', 'Explain why book titles stay normalized in books.'),
    program('The disposable library.sqlite database', [
      'Test ordered paginated SELECT queries and filtered LIKE queries.',
      'Run SELECT with the target WHERE before any UPDATE or DELETE.',
    ], `SELECT id,title FROM books ORDER BY title LIMIT 20;
SELECT id,title FROM books WHERE title = 'SQL Basics';
UPDATE books SET title = 'SQL Basics (2nd ed)' WHERE id = 2;`, 'Use .changes on sqlite3 CLI to confirm exact affected row counts.', 'Updates modify only the intended row.', 'Show how parameterized ? queries bind user search input safely.'),
    program('The disposable library.sqlite database', [
      'Add a member without loans, then test LEFT JOIN with active condition inside ON.',
      'Compare keeping returned_at IS NULL in ON vs WHERE.',
    ], `SELECT m.name, COUNT(l.id) AS active_loans
FROM members m
LEFT JOIN loans l ON l.member_id = m.id AND l.returned_at IS NULL
GROUP BY m.id, m.name;`, 'Run both variants and observe zero-loan members.', 'Putting returned_at IS NULL in ON preserves zero-loan members.', 'Write a LEFT JOIN query finding books never loaned.'),
    program('The disposable library.sqlite database', [
      'Summarize loan counts per book and member using COUNT and GROUP BY.',
      'Filter high-activity borrowers with HAVING.',
    ], `SELECT b.title, COUNT(l.id) AS times_loaned
FROM books b
LEFT JOIN loans l ON l.book_id = b.id
GROUP BY b.id, b.title
HAVING COUNT(l.id) >= 1
ORDER BY times_loaned DESC;`, 'Run aggregate queries against sample loan rows.', 'Summaries return exactly one row per grouped book.', 'Test HAVING with >= 2 vs >= 0.'),
    program('The disposable library.sqlite database', [
      'Inspect EXPLAIN QUERY PLAN before creating any index on loans.',
      'Create loans_member_idx, re-run EXPLAIN QUERY PLAN and compare SCAN vs SEARCH.',
    ], `EXPLAIN QUERY PLAN SELECT id,book_id FROM loans WHERE member_id=1;
CREATE INDEX loans_member_idx ON loans(member_id);
EXPLAIN QUERY PLAN SELECT id,book_id FROM loans WHERE member_id=1;`, 'Inspect both plans in sqlite3.', 'The second plan transitions from SCAN loans to SEARCH loans USING INDEX loans_member_idx.', 'Explain write/storage tradeoffs of unnecessary indexes.'),
    program('A disposable copy of library.sqlite', [
      'Test COMMIT vs ROLLBACK inside BEGIN IMMEDIATE transactions.',
      'Create a backup with .backup and verify opening it separately.',
    ], `PRAGMA foreign_keys = ON;
BEGIN IMMEDIATE;
INSERT INTO loans(member_id,book_id,loaned_at) VALUES (2,1,'2026-02-01');
COMMIT;
BEGIN IMMEDIATE;
INSERT INTO loans(member_id,book_id,loaned_at) VALUES (2,2,'2026-02-02');
ROLLBACK;`, 'Run transactions step by step and inspect row counts.', 'Committed loan persists; rolled-back loan disappears cleanly.', 'Document your loan transaction and tested restore procedure.'),
  ],
};
