// Guest Mode, sign-in, sync, and backup in a real browser, both themes, desktop and phone.
// Needs the built app for Guest Mode: npm run build && npm run preview -- --port 4173
// It also builds and serves its own copy with Supabase settings, answered by tests/fake-supabase.mjs.
// Screenshots go to QA_SHOTS (default qa-artifacts/).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fakeSupabase, serveConfigured } from './fake-supabase.mjs';
import { answerAny, assert, goTo, inspect, launch, missed, showSidebar, startMode } from './qa-helpers.mjs';

const shots = process.env.QA_SHOTS || 'qa-artifacts';
mkdirSync(shots, { recursive: true });

const SIZES = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844, hasTouch: true, isMobile: true },
];
const NOTE = 'Progress in this browser merges into your account. If someone else used this computer, only work done after they signed out is added.';
const PASSWORD = 'traverse-closes';

const app = await serveConfigured();
// Browsers log every refused request. These are the refusals this script asks for.
const { open, finish } = await launch({ allow: /Failed to load resource: .*(400|422|500|ERR_INTERNET_DISCONNECTED)/ });
const problems = [];

const stored = (page, key) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), key);
const sidebar = (page) => page.locator('.sidebar');
const dialogOf = (page) => page.getByRole('dialog');
const visit = (server, options = {}) => open({ url: app.url, prepare: (context) => server.route(context), ...options });

async function snap(page, name, size) {
  for (const problem of await inspect(page, size.name === 'phone' ? 40 : 32)) problems.push(`${name}: ${problem}`);
  await page.screenshot({ path: `${shots}/${name}.png` });
}

async function openSignIn(page) {
  await showSidebar(page);
  await sidebar(page).getByRole('button', { name: 'Sign in to sync' }).click();
  await dialogOf(page).waitFor();
}

async function signIn(page, email, password = PASSWORD) {
  await openSignIn(page);
  await dialogOf(page).getByLabel('Email').fill(email);
  await dialogOf(page).getByLabel('Password').fill(password);
  await dialogOf(page).getByRole('button', { name: 'Sign in', exact: true }).click();
}

const waitStatus = (page, label) => page.locator('.account-status', { hasText: label }).first().waitFor();

// ---- Screens: every state of the dialog and Settings, in both themes and sizes.
for (const size of SIZES) {
  for (const theme of ['light', 'dark']) {
    const where = `${theme}-${size.name}`;

    const guest = await open({ ...size, theme });
    await goTo(guest, 'Settings');
    await guest.getByRole('heading', { name: 'Account' }).scrollIntoViewIfNeeded();
    await guest.getByRole('button', { name: 'Import progress (.json)' }).scrollIntoViewIfNeeded();
    await snap(guest, `auth-settings-guest-${where}`, size);
    await openSignIn(guest);
    assert((await dialogOf(guest).innerText()).includes('Cloud sync isn’t configured on this preview yet'), `${where}: no notice without settings`);
    await snap(guest, `auth-not-configured-${where}`, size);
    await guest.context().close();

    const server = fakeSupabase();
    const page = await visit(server, { ...size, theme });
    await openSignIn(page);
    const dialog = dialogOf(page);
    assert((await dialog.innerText()).includes(NOTE), `${where}: merge note missing`);
    await snap(page, `auth-sign-in-${where}`, size);

    await dialog.getByRole('button', { name: 'Sign in', exact: true }).click();
    assert((await dialog.getByLabel('Email').getAttribute('aria-invalid')) === 'true', `${where}: empty email not marked`);
    assert(await dialog.getByLabel('Email').evaluate((el) => el === document.activeElement), `${where}: focus should go to the first problem`);
    await dialog.getByLabel('Email').fill('tony@example');
    await dialog.getByRole('button', { name: 'Create an account' }).click();
    await dialog.getByLabel('Password').fill('short');
    await dialog.getByRole('button', { name: 'Create account' }).click();
    await dialog.getByText('Enter a full email address').waitFor();
    await dialog.getByText('Use at least 8 characters.').waitFor();
    await snap(page, `auth-create-errors-${where}`, size);

    await dialog.getByRole('button', { name: 'Sign in instead' }).click();
    await dialog.getByLabel('Email').fill('nobody@example.com');
    await dialog.getByLabel('Password').fill('wrong-password');
    await page.keyboard.press('Enter');
    await dialog.getByRole('alert').getByText('do not match an account').waitFor();
    await snap(page, `auth-wrong-password-${where}`, size);

    await dialog.getByRole('button', { name: 'Continue with Google' }).click();
    await dialog.getByRole('alert').getByText('Google sign-in is not turned on yet').waitFor();
    assert(page.url() === app.url, `${where}: a disabled Google sign-in left the page`);

    await dialog.getByRole('button', { name: 'Magic link' }).click();
    assert((await dialog.getByLabel('Password').count()) === 0, `${where}: magic link asks for a password`);
    await dialog.getByLabel('Email').fill('tony@example.com');
    await snap(page, `auth-magic-link-${where}`, size);
    await dialog.getByRole('button', { name: 'Email me a sign-in link' }).click();
    await page.getByRole('dialog', { name: 'Check your email' }).waitFor();
    await snap(page, `auth-link-sent-${where}`, size);
    await page.getByRole('button', { name: 'Keep studying' }).click();

    server.addUser('tony.the.party.chief@example-surveying.com', PASSWORD);
    await signIn(page, 'tony.the.party.chief@example-surveying.com');
    await waitStatus(page, 'Synced');
    assert((await dialogOf(page).count()) === 0, `${where}: the dialog stayed open after signing in`);
    if (size.name === 'phone') await snap(page, `auth-menu-signed-in-${where}`, size);
    await goTo(page, 'Settings');
    await page.getByRole('button', { name: 'Import progress (.json)' }).scrollIntoViewIfNeeded();
    await snap(page, `auth-settings-signed-in-${where}`, size);
    await page.context().close();
  }
}

// ---- Keyboard: focus stays inside, one Escape closes one thing, and focus returns.
{
  const page = await visit(fakeSupabase());
  await openSignIn(page);
  const inside = () => page.evaluate(() => Boolean(document.activeElement?.closest('dialog')));
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press(key);
      assert(await inside(), `${key} left the dialog`);
    }
  }
  await page.keyboard.press('Escape');
  assert((await dialogOf(page).count()) === 0, 'Escape should close the dialog');
  assert((await page.evaluate(() => document.activeElement.textContent)) === 'Sign in to sync', 'focus should return to the button');

  await openSignIn(page);
  await dialogOf(page).getByText(NOTE).click();
  assert((await dialogOf(page).count()) === 1, 'a click inside should not close the dialog');
  await page.mouse.click(20, 20);
  assert((await dialogOf(page).count()) === 0, 'a backdrop click should close the dialog');

  const phone = await visit(fakeSupabase(), SIZES[1]);
  await openSignIn(phone);
  await phone.keyboard.press('Escape');
  assert((await dialogOf(phone).count()) === 0 && await sidebar(phone).isVisible(), 'Escape over the menu should close only the dialog');
}

// ---- A guest creates an account, keeps studying, and picks it up on a second device.
{
  const server = fakeSupabase();
  const desk = await visit(server, { seed: { bl2_settings: { selectedExam: 'or', calculator: 'casio' }, bl2_progress: missed('or', ['UT-309', 'PD-02']) } });
  await openSignIn(desk);
  await dialogOf(desk).getByRole('button', { name: 'Create an account' }).click();
  await dialogOf(desk).getByLabel('Email').fill('ann@example.com');
  await dialogOf(desk).getByLabel('Password').fill(PASSWORD);
  await dialogOf(desk).getByRole('button', { name: 'Create account' }).click();
  await waitStatus(desk, 'Synced');
  const row = () => server.rows.get(server.users.get('ann@example.com').id);
  assert(Object.keys(row().progress).length === 2, 'guest progress should reach the new account');

  await desk.getByRole('button', { name: 'Quick Practice' }).click();
  await answerAny(desk);
  const before = server.upserts;
  await desk.getByRole('button', { name: 'Submit Answer' }).click();
  await waitStatus(desk, 'Syncing…');
  await waitStatus(desk, 'Synced');
  assert(server.upserts === before + 1, `one answer should make one write, not ${server.upserts - before}`);
  const answers = Object.keys(row().progress).length;
  assert(answers >= 2 && JSON.stringify(Object.keys(await stored(desk, 'bl2_progress')).sort()) === JSON.stringify(Object.keys(row().progress).sort()), 'the answer should be in both places');
  await desk.getByRole('button', { name: 'Exit' }).click();

  const phone = await visit(server, { ...SIZES[1], theme: 'dark', seed: { bl2_progress: missed('or', ['OR3-013']) } });
  await signIn(phone, 'ann@example.com');
  await waitStatus(phone, 'Synced');
  const merged = new Set([...Object.keys(row().progress), 'or:OR3-013']);
  assert(Object.keys(await stored(phone, 'bl2_progress')).length === merged.size && merged.size > answers, 'the phone should hold both histories');
  assert((await stored(phone, 'bl2_settings')).calculator === 'casio', 'the account calculator should follow to the phone');
  await goTo(phone, 'Binder & Weak Spots');
  await phone.getByLabel('Binder for ORS 209 County Surveyors').fill('Blue binder');
  await phone.waitForFunction(() => document.querySelector('.account-status')?.textContent === 'Synced');

  await goTo(desk, 'Binder & Weak Spots');
  await sidebar(desk).getByRole('button', { name: 'Sync now' }).click();
  await desk.waitForFunction(() => document.querySelector('[aria-label="Binder for ORS 209 County Surveyors"]').value === 'Blue binder');

  await desk.reload({ waitUntil: 'networkidle' });
  await waitStatus(desk, 'Synced');
  assert((await desk.locator('.account-who').first().innerText()) === 'ann@example.com', 'a reload should stay signed in');

  // Offline: work is kept, sign-out warns, and reconnecting catches up.
  await desk.context().setOffline(true);
  await waitStatus(desk, 'Offline');
  await goTo(desk, 'Settings');
  await desk.getByLabel('Display name').fill('Ann');
  await sidebar(desk).getByRole('button', { name: 'Sign out' }).click();
  await sidebar(desk).getByText('have not reached your account').waitFor();
  assert((await stored(desk, 'bl2_settings')).displayName === 'Ann', 'offline work should be saved here');
  await desk.context().setOffline(false);
  await waitStatus(desk, 'Synced');
  assert(row().settings.displayName === 'Ann', 'reconnecting should send offline work');

  server.down = true;
  await desk.getByLabel('Display name').fill('Ann B');
  await waitStatus(desk, 'Not synced');
  server.down = false;
  await sidebar(desk).getByRole('button', { name: 'Sync now' }).click();
  await waitStatus(desk, 'Synced');

  // Signing out keeps the work here; the next person does not inherit it.
  await sidebar(desk).getByRole('button', { name: 'Sign out' }).click();
  await sidebar(desk).getByText('Guest · local only').waitFor();
  assert(await desk.evaluate(() => document.activeElement?.getAttribute('aria-label') === 'Account'), 'focus should stay in the account panel');
  assert(Object.keys(await stored(desk, 'bl2_progress')).length > 0, 'signing out should not erase progress');
  server.addUser('bob@example.com', PASSWORD);
  // Records every status shown, so a "Synced" left over from the last account cannot slip by.
  await desk.evaluate(() => {
    window.__statuses = [];
    new MutationObserver(() => {
      const shown = document.querySelector('.account-status')?.textContent;
      if (shown && shown !== window.__statuses.at(-1)) window.__statuses.push(shown);
    }).observe(document.querySelector('.sidebar'), { subtree: true, childList: true, characterData: true });
  });
  await signIn(desk, 'bob@example.com');
  await desk.waitForFunction(() => window.__statuses.includes('Synced'));
  const shown = await desk.evaluate(() => window.__statuses);
  assert(shown[0] === 'Syncing…', `a new sign-in first showed "${shown[0]}"`);
  const bob = server.rows.get(server.users.get('bob@example.com').id);
  assert(Object.keys(bob.progress).length === 0 && bob.settings.displayName === 'Surveyor', 'another account inherited the last one’s work');
  assert(Object.keys(row().progress).length === merged.size, 'the first account changed');
}

// ---- Bookmarks, session history and flags follow the account; removing a bookmark on one device removes it on the other.
{
  const server = fakeSupabase();
  server.addUser('ann@example.com', PASSWORD);
  const desk = await visit(server);
  await signIn(desk, 'ann@example.com');
  await waitStatus(desk, 'Synced');
  await desk.getByRole('button', { name: 'Quick Practice' }).click();
  await desk.getByRole('button', { name: 'Save', exact: true }).click();
  await desk.getByRole('button', { name: 'Flag issue' }).click();
  await dialogOf(desk).getByLabel('What is wrong?').selectOption('wording');
  await dialogOf(desk).getByRole('button', { name: 'Flag issue' }).click();
  for (let i = 0; i < 5; i += 1) {
    await answerAny(desk);
    await desk.getByRole('button', { name: 'Submit Answer' }).click();
    await desk.getByRole('button', { name: /Next Question|Finish/ }).click();
  }
  await sidebar(desk).getByRole('button', { name: 'Sync now' }).click();
  await waitStatus(desk, 'Synced');

  const phone = await visit(server, SIZES[1]);
  await signIn(phone, 'ann@example.com');
  await waitStatus(phone, 'Synced');
  assert((await stored(phone, 'bl2_sessions')).length === 1, 'the finished session should reach the phone');
  assert((await stored(phone, 'bl2_reports')).length === 1, 'the flag should reach the phone');
  await goTo(phone, 'Quiz Center');
  await phone.getByRole('button', { name: /^Remove from saved/ }).click();
  await phone.waitForFunction(() => document.querySelector('.account-status')?.textContent === 'Synced');

  await goTo(desk, 'Quiz Center');
  await sidebar(desk).getByRole('button', { name: 'Sync now' }).click();
  await desk.getByText('Nothing saved yet').waitFor();
  assert((await stored(desk, 'bl2_sessions')).length === 1, 'syncing should not duplicate a session');
}

// ---- Two devices write at once: both answers stay in the account after both report Synced.
{
  const server = fakeSupabase();
  server.addUser('ann@example.com', PASSWORD);
  server.writeDelay = 80;
  const desk = await visit(server);
  await signIn(desk, 'ann@example.com');
  await waitStatus(desk, 'Synced');
  const phone = await visit(server, SIZES[1]);
  await signIn(phone, 'ann@example.com');
  await waitStatus(phone, 'Synced');
  await phone.getByRole('button', { name: 'Close menu' }).click();

  await desk.getByRole('button', { name: 'Quick Practice' }).click();
  await answerAny(desk);
  await phone.getByRole('button', { name: 'Quick Practice' }).click();
  await answerAny(phone);
  await Promise.all([
    desk.getByRole('button', { name: 'Submit Answer' }).click(),
    phone.getByRole('button', { name: 'Submit Answer' }).click(),
  ]);
  await waitStatus(desk, 'Synced');
  await showSidebar(phone);
  await waitStatus(phone, 'Synced');
  const row = server.rows.get(server.users.get('ann@example.com').id);
  const deskKeys = Object.keys(await stored(desk, 'bl2_progress'));
  const phoneKeys = Object.keys(await stored(phone, 'bl2_progress'));
  for (const key of new Set([...deskKeys, ...phoneKeys])) {
    assert(row.progress[key], `concurrent sync dropped ${key}`);
  }
}

// ---- Shared browser: guest work after sign-out must not carry the previous account’s counts or binder.
{
  const server = fakeSupabase();
  server.addUser('ann@example.com', PASSWORD);
  server.addUser('bob@example.com', PASSWORD);
  const prior = missed('or', ['UT-309']);
  prior['or:UT-309'].attempts = 20;
  prior['or:UT-309'].correct = 5;
  const page = await visit(server, { seed: { bl2_progress: prior } });
  await signIn(page, 'ann@example.com');
  await waitStatus(page, 'Synced');
  await goTo(page, 'Binder & Weak Spots');
  await page.getByLabel('Binder for ORS 209 County Surveyors').fill('Blue');
  await page.getByLabel('Tab for ORS 209 County Surveyors').fill('Tab 2');
  await waitStatus(page, 'Synced');
  await sidebar(page).getByRole('button', { name: 'Sign out' }).click();
  await sidebar(page).getByText('Guest · local only').waitFor();

  await startMode(page, 'Mistake Clinic');
  await answerAny(page);
  await page.getByRole('button', { name: 'Submit Answer' }).click();
  await page.getByRole('button', { name: 'Exit' }).click();
  await goTo(page, 'Binder & Weak Spots');
  await page.getByLabel('Tab for ORS 209 County Surveyors').fill('Tab 9');

  await signIn(page, 'bob@example.com');
  await waitStatus(page, 'Synced');
  const bob = server.rows.get(server.users.get('bob@example.com').id);
  const guest = bob.progress['or:UT-309'];
  assert(guest && guest.attempts === 1, `Bob inherited ${guest?.attempts ?? 0} attempts, not the guest’s 1`);
  assert((bob.binder['ors-209']?.binder ?? '') !== 'Blue', 'Bob inherited Ann’s binder name');
  assert((bob.binder['ors-209']?.tab ?? '') === 'Tab 9', 'the guest’s tab change should reach Bob');
  const ann = server.rows.get(server.users.get('ann@example.com').id);
  assert(ann.progress['or:UT-309'].attempts === 20, 'Ann’s account lost her prior attempts');
}

// ---- Links back into the app: a good magic link signs in, an expired one explains itself.
{
  const server = fakeSupabase();
  const session = server.sessionFor(server.addUser('link@example.com', PASSWORD));
  const { access_token, refresh_token, expires_in, expires_at, token_type } = session;
  const good = await visit(server, { url: `${app.url}#${new URLSearchParams({ access_token, refresh_token, expires_in, expires_at, token_type, type: 'magiclink' })}` });
  await waitStatus(good, 'Synced');
  assert(!good.url().includes('access_token'), 'the token should not stay in the address bar');

  const expired = await visit(server, { url: `${app.url}#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid` });
  await dialogOf(expired).getByText('That sign-in link has expired').waitFor();
  assert(!expired.url().includes('error'), 'the error should not stay in the address bar');
}

// ---- Google, once it is turned on.
{
  const server = fakeSupabase();
  server.google = true;
  const page = await visit(server);
  await page.route('**/auth/v1/authorize**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>Google</title>' }));
  await openSignIn(page);
  await dialogOf(page).getByRole('button', { name: 'Continue with Google' }).click();
  await page.waitForURL('**/auth/v1/authorize**');
  const sent = new URL(page.url()).searchParams;
  assert(sent.get('provider') === 'google' && sent.get('redirect_to') === new URL(app.url).origin, `wrong Google request: ${sent}`);
}

// ---- Backup: export on one browser, import on another, and an old file cannot undo newer answers.
{
  const from = await open({ seed: { bl2_settings: { selectedExam: 'or', displayName: 'Tony' }, bl2_progress: missed('or', ['UT-309', 'PD-02']) } });
  await goTo(from, 'Settings');
  const [download] = await Promise.all([from.waitForEvent('download'), from.getByRole('button', { name: 'Export progress (.json)' }).click()]);
  assert(/^boundarylab-progress-\d{4}-\d\d-\d\d\.json$/.test(download.suggestedFilename()), `odd file name ${download.suggestedFilename()}`);
  const file = `${shots}/backup.json`;
  await download.saveAs(file);
  assert(Object.keys(JSON.parse(readFileSync(file, 'utf8')).progress).length === 2, 'the export should hold both answers');

  const newer = missed('or', ['UT-309']);
  newer['or:UT-309'].attempts = 9;
  const to = await open({ seed: { bl2_progress: newer } });
  await goTo(to, 'Settings');
  await to.getByLabel('Backup file').setInputFiles(file);
  await to.getByText('1 of 2 answered questions in the backup was new').waitFor();
  const after = await stored(to, 'bl2_progress');
  assert(after['or:UT-309'].attempts === 9 && after['or:PD-02'].attempts === 3, 'import should merge, not replace');
  assert((await to.getByLabel('Display name').inputValue()) === 'Tony', 'imported settings should show at once');

  writeFileSync(`${shots}/not-a-backup.json`, '{"hello":1}');
  await to.getByLabel('Backup file').setInputFiles(`${shots}/not-a-backup.json`);
  await to.getByText('That is not a BoundaryLab backup').waitFor();
  await goTo(to, 'Dashboard');
  await to.getByRole('heading', { name: 'Welcome back, Tony' }).waitFor();
}

await app.close();
if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
await finish('auth QA');
