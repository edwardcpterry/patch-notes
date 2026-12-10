# Teacher accounts: launch checklist

The first release uses a one-time email code, with no password, billing, marketing opt-in, advertising or mandatory account for free lessons and studio tools. Signing in for the first time verifies the email before a session is granted. Account data is managed by Supabase, the teacher account provider (under the Patch Notes owner's control), not by this GitHub repository. Google/Microsoft sign-in and purchases are out of scope.

1. Sign in to an owner-controlled Supabase organisation. Use a dedicated Patch Notes project, select a suitable data region and review the provider terms and data-processing arrangements. Enable email sign-in and new-user registration for the pilot. Set the Site URL and allowed redirects to your exact deployment address; don't use broad wildcards. Do not upload paid files.
2. Configure [production email delivery](https://supabase.com/docs/guides/auth/auth-smtp) using an authenticated sender domain and custom SMTP (or the Send Email hook). The default sender cannot reach the public. Disable provider click tracking for authentication messages. In the [email templates](https://supabase.com/docs/guides/auth/auth-email-templates), make the passwordless message use `{{ .Token }}`, not a clickable verification link. Set a short OTP expiry, sensible resend and burst limits, and verify abuse controls before public launch. Keep any private credentials in provider settings only.
3. Confirm the account privacy notice before collecting any public email addresses: identify the controller and contact, purposes and lawful basis, providers, retention/deletion, any transfers and rights. Explain that pupils do not need accounts and an email address is not a mailing-list opt-in. See the [ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/).
4. In a controlled preview set `projectURL` and `publishableKey` in `account-config.js` and turn on `enabled`. Do not put a service-role/secret key in Git, in JS, or in chat. Netlify builds restrict account API requests to the configured project via the generated Content Security Policy.
5. On the actual preview host, test a new inbox outside the Supabase team, verification, invalid and expired codes, resend, reload, sign-out, and returning sign-in. Verify that the session token clears and the verification response does not appear in logs. Check desktop and phone widths, keyboard navigation and direct free downloads while signed out. Run:

   ```sh
   node --test tests/teacher-accounts.test.mjs
   node scripts/generate-public-pages.mjs --check
   node scripts/build-release.mjs
   ```

6. Only then enable public signup. Make the email-code expiry and deletion/support route clear in the privacy notice. To stop launch, turn off `enabled` **and** disable new-user signup at the provider. Turning the site switch off alone is not a provider-side access control.
