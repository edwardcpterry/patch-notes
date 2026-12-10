import {teacherAccounts, teacherAuthOrigin} from './account-config.js';
import {teacherAuthClient, readTeacherSession} from './account-api.js';

let origin = '';
try { origin = teacherAuthOrigin(); } catch { /* Do not offer sign-in with incomplete configuration. */ }
if (origin) run().catch(() => {
  document.getElementById('account-status').textContent = 'Sign-in is temporarily unavailable.';
});

async function run() {
  const auth = teacherAuthClient({origin, key: teacherAccounts.publishableKey});
  const el = id => document.getElementById('account-' + id);
  const storageKey = 'patch-notes-teacher-session:' + new URL('./', location.href).pathname + ':' + origin;
  const emailForm = el('email-form');
  const codeForm = el('code-form');
  const member = el('member');
  const status = el('status');
  let email = '';
  let session = null;
  let expiryTimer;
  let resendAfter = 0;
  let busy = false;

  const save = current => {
    try {
      if (current) sessionStorage.setItem(storageKey, JSON.stringify(current));
      else sessionStorage.removeItem(storageKey);
    } catch { /* Sign-in still works without browser storage. */ }
  };
  const say = text => { status.textContent = text; };
  function view(name, focus = true) {
    el('unavailable').hidden = true;
    emailForm.hidden = name !== 'email';
    codeForm.hidden = name !== 'code';
    member.hidden = name !== 'member';
    if (focus) (name === 'code' ? el('code') : name === 'email' ? el('email') : el('heading')).focus();
  }
  function clear(message) {
    clearTimeout(expiryTimer);
    session = null;
    email = '';
    el('email').value = '';
    el('code').value = '';
    el('recipient').textContent = '';
    el('user').textContent = '';
    save(null);
    view('email');
    say(message);
  }
  function signedIn(userEmail) {
    el('user').textContent = userEmail;
    email = '';
    el('email').value = '';
    el('recipient').textContent = '';
    el('code').value = '';
    view('member');
    say('You’re signed in.');
    clearTimeout(expiryTimer);
    expiryTimer = setTimeout(() => clear('Your session ended. Request a new code to sign in.'), Math.max(0, session.expiresAt - Date.now()));
  }
  async function act(work) {
    if (busy) return;
    busy = true;
    const buttons = [emailForm, codeForm, member].flatMap(section => [...section.querySelectorAll('button')]);
    for (const button of buttons) button.disabled = true;
    try { await work(); } finally {
      busy = false;
      for (const button of buttons) button.disabled = false;
    }
  }
  async function sendCode(address) {
    if (Date.now() < resendAfter) {
      say('Wait a minute before asking for another code.');
      return;
    }
    say('Sending your code…');
    try {
      await auth.emailCode(address);
      resendAfter = Date.now() + 60000;
      email = address;
      el('recipient').textContent = address;
      el('code').value = '';
      view('code');
      say('Code requested. Check your inbox.');
    } catch (error) {
      say(error.status === 429 ? 'Too many requests. Wait a moment and try again.' : 'We couldn’t send a code. Check the address or try again shortly.');
    }
  }
  emailForm.addEventListener('submit', event => {
    event.preventDefault();
    void act(() => sendCode(el('email').value.trim()));
  });
  codeForm.addEventListener('submit', event => {
    event.preventDefault();
    void act(async () => {
      say('Checking your code…');
      try {
        const result = await auth.verifyCode(email, el('code').value.trim());
        if (!result.access_token || !result.user?.email || !(result.expires_in > 0)) throw new Error();
        // Store the access token only. This session ends at provider expiry or when the tab is closed.
        session = {accessToken: result.access_token, expiresAt: Date.now() + Math.min(result.expires_in, 3600) * 1000};
        save(session);
        signedIn(result.user.email);
      } catch (error) {
        say(error.status && error.status < 500 ? 'That code didn’t work. Check it or request a new one.' : 'We couldn’t check your code. Try again shortly.');
        el('code').focus();
      }
    });
  });
  el('change').addEventListener('click', () => {
    email = '';
    el('code').value = '';
    el('recipient').textContent = '';
    view('email');
    say('');
  });
  el('resend').addEventListener('click', () => void act(() => sendCode(email)));
  el('signout').addEventListener('click', () => void act(async () => {
    const token = session?.accessToken;
    clear('You’re signed out on this tab.');
    if (token) await auth.signOut(token).catch(() => {});
  }));
  view('email', false);
  try { session = readTeacherSession(sessionStorage.getItem(storageKey)); } catch {}
  if (session) {
    emailForm.hidden = true;
    say('Checking your session…');
    try {
      const user = await auth.user(session.accessToken);
      if (!user.email) throw new Error();
      signedIn(user.email);
    } catch { clear('Please sign in again.'); }
  } else save(null);
}
