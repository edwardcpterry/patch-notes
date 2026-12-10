export function teacherAuthClient({origin, key, fetcher = fetch}) {
  async function request(path, {body, token, method = 'GET'} = {}) {
    const headers = {apikey: key, 'X-Supabase-Api-Version': '2024-01-01'};
    if (body) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = 'Bearer ' + token;
    const response = await fetcher(origin + '/auth/v1' + path, {
      method, headers, credentials: 'omit', cache: 'no-store',
      redirect: 'error', referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(12000),
      ...(body ? {body: JSON.stringify(body)} : {}),
    });
    if (!response.ok) {
      const error = new Error('Teacher authentication request failed.');
      error.status = response.status;
      throw error;
    }
    return response.status === 204 ? null : response.json();
  }
  return {
    emailCode: email => request('/otp', {method: 'POST', body: {email, create_user: true}}),
    verifyCode: (email, token) => request('/verify', {method: 'POST', body: {email, token, type: 'email'}}),
    user: token => request('/user', {token}),
    signOut: token => request('/logout?scope=local', {method: 'POST', token}),
  };
}

export function readTeacherSession(raw, now = Date.now()) {
  try {
    const session = JSON.parse(raw);
    if (typeof session.accessToken === 'string' && session.accessToken &&
        Number.isFinite(session.expiresAt) && session.expiresAt > now) return session;
  } catch { /* Storage can be unavailable or empty. */ }
  return null;
}
