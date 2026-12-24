// Stands in for Supabase so sign-in and sync can be checked in a browser without touching the real project.
// The app under test still runs the real supabase-js; only its network calls are answered here.
import { build, preview } from 'vite';

export const SUPABASE_URL = 'https://boundarylab-qa.supabase.co';

/** Builds the app with Supabase settings and serves it. Returns its address and a way to stop it. */
export async function serveConfigured(outDir = 'qa-artifacts/configured-dist') {
  process.env.VITE_SUPABASE_URL = SUPABASE_URL;
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_qa';
  await build({ logLevel: 'warn', build: { outDir, emptyOutDir: true } });
  const server = await preview({ logLevel: 'warn', build: { outDir }, preview: { port: 4180, host: '127.0.0.1' } });
  // Another run may hold that port, in which case Vite takes the next one.
  return { url: server.resolvedUrls.local[0], close: () => server.close() };
}

const COLUMNS = ['user_id', 'progress', 'sessions', 'binder', 'settings', 'theme'];

const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

export function fakeSupabase() {
  const users = new Map();
  const rows = new Map();
  let tick = 0;
  const stamp = () => `2026-12-23T18:00:00.${String(++tick).padStart(3, '0')}Z`;
  const server = { users, rows, google: false, confirmEmail: false, down: false, upserts: 0, requests: [], writeDelay: 0 };

  server.addUser = (email, password) => {
    const user = {
      id: `00000000-0000-4000-8000-${String(users.size + 1).padStart(12, '0')}`,
      aud: 'authenticated', role: 'authenticated', email, password,
      app_metadata: {}, user_metadata: {}, identities: [{ id: '1', provider: 'email' }], created_at: new Date().toISOString(),
    };
    users.set(email, user);
    return user;
  };

  server.sessionFor = ({ password: _password, ...user }) => {
    const expires_at = Math.floor(Date.now() / 1000) + 3600;
    const access_token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp: expires_at, aud: 'authenticated' })}.${encode('qa')}`;
    return { access_token, token_type: 'bearer', expires_in: 3600, expires_at, refresh_token: `refresh-${user.id}`, user };
  };

  const userOf = (request) => {
    const payload = request.headers().authorization?.split('.')[1];
    return payload && JSON.parse(Buffer.from(payload, 'base64url').toString()).sub;
  };

  async function answer(request) {
    const url = new URL(request.url());
    const body = request.postDataJSON?.() ?? {};
    const refuse = (status, error_code) => ({ status, json: { code: status, error_code, msg: error_code } });
    if (server.down) return refuse(500, 'unexpected_failure');

    switch (url.pathname) {
      case '/auth/v1/settings':
        return { json: { external: { google: server.google, email: true } } };
      case '/auth/v1/signup': {
        if (users.has(body.email)) return refuse(422, 'user_already_exists');
        const user = server.addUser(body.email, body.password);
        return { json: server.confirmEmail ? user : server.sessionFor(user) };
      }
      case '/auth/v1/otp':
        return { json: {} };
      case '/auth/v1/logout':
        return { status: 204 };
      case '/auth/v1/user':
        return { json: [...users.values()].find((u) => u.id === userOf(request)) };
      case '/auth/v1/token': {
        const user = url.searchParams.get('grant_type') === 'password'
          ? users.get(body.email)
          : [...users.values()].find((u) => `refresh-${u.id}` === body.refresh_token);
        if (!user || (body.password !== undefined && user.password !== body.password)) return refuse(400, 'invalid_credentials');
        return { json: server.sessionFor(user) };
      }
      case '/rest/v1/user_study_state': {
        const id = userOf(request);
        const representation = (request.headers().prefer ?? '').includes('return=representation');
        const shown = (row) => (representation ? [Object.fromEntries(Object.entries(row).reverse())] : []);
        if (request.method() === 'GET') {
          const row = rows.get(id);
          return { json: row ? [row] : [] };
        }
        // The real API refuses the whole write when one key has no column.
        if (Object.keys(body).some((key) => !COLUMNS.includes(key))) return refuse(400, 'PGRST204');
        if (server.writeDelay) await new Promise((resolve) => setTimeout(resolve, server.writeDelay));
        if (request.method() === 'POST') {
          if (body.user_id !== id) return refuse(403, '42501');
          if (rows.has(id)) return { status: 409, json: { code: '23505', message: 'duplicate key value violates unique constraint' } };
          server.upserts += 1;
          const row = { ...body, updated_at: stamp() };
          // jsonb does not keep key order, so hand the keys back in another one.
          rows.set(id, Object.fromEntries(Object.entries(row).reverse()));
          return { status: 201, json: shown(rows.get(id)) };
        }
        if (request.method() === 'PATCH') {
          const current = rows.get(id);
          const expected = url.searchParams.get('updated_at')?.replace(/^eq\./, '');
          if (!current || (expected && current.updated_at !== expected)) return { json: [] };
          server.upserts += 1;
          const row = { ...current, ...body, user_id: id, updated_at: stamp() };
          rows.set(id, Object.fromEntries(Object.entries(row).reverse()));
          return { json: shown(rows.get(id)) };
        }
        return refuse(405, 'method_not_allowed');
      }
      default:
        return refuse(404, 'not_found');
    }
  }

  server.route = (context) => context.route(`${SUPABASE_URL}/**`, async (route) => {
    const request = route.request();
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    server.requests.push(`${request.method()} ${new URL(request.url()).pathname}`);
    return route.fulfill({ ...(await answer(request)), headers });
  });

  return server;
}
