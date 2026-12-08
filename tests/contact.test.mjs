import assert from 'node:assert/strict';
import { dirname } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compileFunction } from 'node:vm';
import ts from 'typescript';

// Resolve the function's nearest tsconfig just as Vercel does when compiling it.
const entry = fileURLToPath(new URL('../api/contact.ts', import.meta.url));
const configPath = ts.findConfigFile(dirname(entry), ts.sys.fileExists);
const formatDiagnostic = d => ts.flattenDiagnosticMessageText(d.messageText, '\n');
const config = ts.getParsedCommandLineOfConfigFile(configPath, {}, {
  ...ts.sys,
  onUnRecoverableConfigFileDiagnostic: d => assert.fail(formatDiagnostic(d)),
});
assert.deepEqual(config.errors, []);
const program = ts.createProgram([...new Set([...config.fileNames, entry])], config.options);
let output;
const emitted = program.emit(program.getSourceFile(entry), (name, content) => {
  if (name.endsWith('/contact.js')) output = content;
});
assert.equal(emitted.emitSkipped, false, emitted.diagnostics.map(formatDiagnostic).join('\n'));
assert.ok(output, 'The contact function must emit executable JavaScript');
const serverExports = {};
compileFunction(output, ['exports'])(serverExports);
const { default: endpoint } = serverExports;
const origin = 'https://example.test';
const validFields = { first_name: 'Aloha', last_name: 'Test', email: 'visitor@example.test', phone: '', message: 'Mahalo!', website: '' };

function request(body = validFields, { method = 'POST', headers = {} } = {}) {
  return new Request(`${origin}/api/contact`, {
    method,
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

test('contact endpoint validates submissions and reports only confirmed sends', async (t) => {
  const settings = { RESEND_API_KEY: 'test-only-key', CONTACT_FROM_EMAIL: 'from@example.test', CONTACT_TO_EMAIL: 'office@example.test' };
  const previous = Object.fromEntries(Object.keys(settings).map(key => [key, process.env[key]]));
  Object.assign(process.env, settings);
  const sent = [];
  let upstream = () => Response.json({ id: 'test-receipt' });
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    sent.push({ url, options });
    return upstream();
  });
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  await t.test('delivers plain text to the configured mailbox with the visitor as reply-to', async () => {
    const result = await endpoint.fetch(request({ ...validFields, to: 'other@example.test' }));
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { ok: true });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, 'https://api.resend.com/emails');
    assert.equal(sent[0].options.method, 'POST');
    const email = JSON.parse(sent[0].options.body);
    assert.deepEqual(email.to, ['office@example.test']);
    assert.equal(email.reply_to, validFields.email);
    assert.match(email.text, /Mahalo!/);
    assert.equal(email.html, undefined);
  });

  await t.test('blocks invalid or oversized submissions without sending', async () => {
    const cases = [
      [request(validFields, { method: 'GET' }), 405],
      [request(validFields, { headers: { Origin: 'https://another.test' } }), 403],
      [request(validFields, { headers: { 'Content-Type': 'text/plain' } }), 415],
      [request('{'), 400],
      [request({ ...validFields, email: ['not a string'] }), 400],
      [request({ ...validFields, email: 'a@example.test\nCc:b@example.test' }), 400],
      [request({ ...validFields, first_name: ' ' }), 400],
      [request({ ...validFields, website: 'spam' }), 400],
      [request({ ...validFields, message: 'a'.repeat(3001) }), 400],
      [request({ ...validFields, message: 'a'.repeat(25000) }), 413],
    ];
    for (const [input, status] of cases) assert.equal((await endpoint.fetch(input)).status, status);
    assert.equal(sent.length, 1);
  });

  await t.test('fails safely when settings or provider confirmation are missing', async () => {
    delete process.env.RESEND_API_KEY;
    assert.equal((await endpoint.fetch(request())).status, 503);
    assert.equal(sent.length, 1);
    process.env.RESEND_API_KEY = settings.RESEND_API_KEY;

    for (const simulate of [
      () => Response.json({ error: 'private provider details' }, { status: 403 }),
      () => Response.json({}),
      () => { throw new Error('private network details'); },
    ]) {
      upstream = simulate;
      const response = await endpoint.fetch(request());
      assert.equal(response.status, 502);
      assert.deepEqual(await response.json(), { ok: false });
    }
  });
});
