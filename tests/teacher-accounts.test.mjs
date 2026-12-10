import test from 'node:test';
import assert from 'node:assert/strict';
import {teacherAuthClient, readTeacherSession} from '../account-api.js';
import {teacherAuthOrigin} from '../account-config.js';

const key = 'sb_publishable_test';
const origin = 'https://abcdefghijklmnopqrst.supabase.co';
test('the provider is off by default and only a project origin and publishable key can enable it', () => {
  assert.equal(teacherAuthOrigin(), '');
  assert.equal(teacherAuthOrigin({enabled: true, projectURL: origin + '/', publishableKey: key}), origin);
  for (const url of ['http://abcdefghijklmnopqrst.supabase.co', origin + '/account', origin + '.example.org']) {
    assert.throws(() => teacherAuthOrigin({enabled: true, projectURL: url, publishableKey: key}));
  }
  assert.throws(() => teacherAuthOrigin({enabled: true, projectURL: origin, publishableKey: 'sb_secret_test'}));
});
test('send, verify, validate the session and log out using the expected requests', async () => {
  const log = [];
  const auth = teacherAuthClient({origin, key, fetcher: async (url, opts) => {
    log.push({url, opts});
    if (url.endsWith('scope=local')) return new Response(null, {status: 204});
    return Response.json({ok: true});
  }});
  await auth.emailCode('teacher@example.test');
  await auth.verifyCode('teacher@example.test', '123456');
  await auth.user('test-access-token');
  assert.equal(await auth.signOut('test-access-token'), null);
  assert.deepEqual(log.map(x => [x.url.slice(origin.length), x.opts.method]), [
    ['/auth/v1/otp', 'POST'], ['/auth/v1/verify', 'POST'], ['/auth/v1/user', 'GET'], ['/auth/v1/logout?scope=local', 'POST'],
  ]);
  assert.deepEqual(JSON.parse(log[0].opts.body), {email: 'teacher@example.test', create_user: true});
  assert.deepEqual(JSON.parse(log[1].opts.body), {email: 'teacher@example.test', token: '123456', type: 'email'});
  assert.equal(log[0].opts.headers.Authorization, undefined);
  for (const request of log) {
    assert.equal(request.opts.headers.apikey, key);
    assert.equal(request.opts.cache, 'no-store');
    assert.equal(request.opts.redirect, 'error');
  }
  assert.equal(log[2].opts.headers.Authorization, 'Bearer test-access-token');
  assert.equal(log[3].opts.headers.Authorization, 'Bearer test-access-token');
});
test('provider errors do not disclose provider messages and expired sessions are rejected', async () => {
  const auth = teacherAuthClient({origin, key, fetcher: async () => Response.json({email: 'do-not-display@example.test'}, {status: 429})});
  await assert.rejects(auth.emailCode('teacher@example.test'), {status: 429, message: 'Teacher authentication request failed.'});
  assert.equal(readTeacherSession('bad JSON'), null);
  assert.equal(readTeacherSession('{"accessToken":"","expiresAt":20}', 10), null);
  assert.equal(readTeacherSession('{"accessToken":"a","expiresAt":20}', 20), null);
  assert.deepEqual(readTeacherSession('{"accessToken":"a","expiresAt":20}', 19), {accessToken: 'a', expiresAt: 20});
});
