// Teacher signup stays off until owner approval, provider setup and a live email test.
// Only use the browser-safe publishable key; never put any server credential here.
export const teacherAccounts = {
  enabled: false,
  projectURL: '',
  publishableKey: '',
};

export function teacherAuthOrigin(config = teacherAccounts) {
  if (config.enabled !== true) return '';
  if (!/^https:\/\/[a-z0-9]{20}\.supabase\.co\/?$/.test(config.projectURL) ||
      !/^sb_publishable_[A-Za-z0-9_-]+$/.test(config.publishableKey)) {
    throw new Error('Invalid public teacher account configuration.');
  }
  return new URL(config.projectURL).origin;
}
