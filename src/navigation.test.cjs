const test = require('node:test');
const assert = require('node:assert/strict');
const {
  APP_URL,
  isTrustedAppUrl,
  isIdentityProviderUrl,
  shouldOpenExternally,
} = require('./navigation.cjs');

test('Set Piece Pro production pages stay inside the app', () => {
  assert.equal(isTrustedAppUrl(APP_URL), true);
  assert.equal(isTrustedAppUrl('https://set-piece-coach-1.replit.app/mobile/settings'), true);
  assert.equal(isTrustedAppUrl('http://set-piece-coach-1.replit.app/mobile/'), false);
  assert.equal(isTrustedAppUrl('https://set-piece-coach-1.replit.app.evil.example/mobile/'), false);
});

test('supported sign-in providers stay in the app window for callbacks', () => {
  assert.equal(isIdentityProviderUrl('https://accounts.google.com/o/oauth2/v2/auth'), true);
  assert.equal(isIdentityProviderUrl('https://appleid.apple.com/auth/authorize'), true);
  assert.equal(isIdentityProviderUrl('https://evil.example/login'), false);
});

test('safe external links may open in the system browser', () => {
  assert.equal(shouldOpenExternally('https://support.apple.com/'), true);
  assert.equal(shouldOpenExternally('mailto:info@example.com'), true);
  assert.equal(shouldOpenExternally('file:///etc/passwd'), false);
  assert.equal(shouldOpenExternally('javascript:alert(1)'), false);
});
