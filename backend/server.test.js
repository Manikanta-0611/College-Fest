import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';

test('registration, retrieval and admin access use only the server database client', async t => {
  let row;
  let available = true;
  // Isolated PostgREST stand-in. Do not contact a configured project.
  const database = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    res.setHeader('Content-Type', 'application/json');
    if (req.headers.apikey !== 'local-test-only') {
      res.writeHead(401).end('{}');
      return;
    }
    if (req.method === 'HEAD') {
      res.writeHead(available ? 200 : 503).end();
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      for await (const chunk of req) body += chunk;
      row = { ...JSON.parse(body)[0], created_at: '2026-12-01T12:00:00Z' };
      res.writeHead(201).end(JSON.stringify(row));
      return;
    }
    const matches = row && ['email','phone','ticket_id'].every(field =>
      !url.searchParams.has(field) || url.searchParams.get(field) === 'eq.' + row[field]);
    res.end(JSON.stringify(matches ? [row] : []));
  });
  database.listen(0, '127.0.0.1');
  await once(database, 'listening');
  t.after(() => database.close());
  process.env.SUPABASE_URL = 'http://127.0.0.1:' + database.address().port;
  process.env.SUPABASE_SECRET_KEY = 'local-test-only';
  process.env.ADMIN_PASSWORD = 'local-fixture';
  const { app } = await import('./server.js');
  const site = app.listen(0, '127.0.0.1');
  await once(site, 'listening');
  t.after(() => site.close());
  const call = (path, opts) => fetch('http://127.0.0.1:' + site.address().port + '/api/' + path, opts);
  const post = (path, body) => call(path, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body:JSON.stringify(body)
  });
  const form = { name:'Test Person', email:'test@example.com', phone:'1234567890',
    college:'Test College', selectedEventIds:['hackathon'] };
  assert.equal((await (await call('health')).json()).supabaseConnected, true);
  available = false;
  assert.equal((await (await call('health')).json()).supabaseConnected, false);
  available = true;
  assert.equal((await call('vouchers')).status, 200);
  assert.ok((await (await call('events')).json()).length);
  assert.equal((await post('register', {})).status, 400);
  const saved = await post('register', form);
  assert.equal(saved.status, 201);
  const { ticket } = await saved.json();
  assert.equal(ticket.name, form.name);
  assert.equal((await post('register', form)).status, 409);
  for (const query of [ticket.ticketId, form.phone]) {
    const found = await post('ticket/lookup', {email:form.email, query});
    assert.equal(found.status, 200);
    assert.equal((await found.json()).ticket.ticketId, ticket.ticketId);
  }
  assert.equal((await post('ticket/lookup', {email:'other@example.com',query:form.phone})).status,404);
  assert.equal((await post('ticket/lookup', {email:form.email,query:'1234'})).status,404);
  assert.equal((await call('registrations')).status, 401);
  const list = await call('registrations', {headers:{Authorization:'Bearer local-fixture'}});
  assert.equal(list.headers.get('cache-control'),'no-store');
  assert.equal((await list.json()).total, 1);
  delete process.env.ADMIN_PASSWORD;
  assert.equal((await call('registrations')).status, 503);
});

test('public catalog stays available without Supabase settings', async t => {
  const { spawn } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const { createServer } = await import('node:net');
  const portProbe = createServer().listen(0, '127.0.0.1');
  await once(portProbe, 'listening');
  const port = portProbe.address().port;
  portProbe.close();
  await once(portProbe, 'close');
  const child = spawn(process.execPath, ['server.js'], {
    cwd: fileURLToPath(new URL('.', import.meta.url)),
    env: { ...process.env, PORT: String(port), SUPABASE_URL: '', SUPABASE_SECRET_KEY: '',
      SUPABASE_ANON_KEY: '', ADMIN_PASSWORD: '' }
  });
  t.after(() => child.kill());
  await once(child.stdout, 'data', {signal: AbortSignal.timeout(10000)});
  const api = 'http://127.0.0.1:' + port + '/api/';
  assert.equal((await (await fetch(api+'health')).json()).supabaseConnected, false);
  assert.ok((await (await fetch(api+'events')).json()).length);
  const lookup = await fetch(api+'ticket/lookup', { method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({email:'example@example.com', query:'1234567890'}) });
  assert.equal(lookup.status, 503);
});
