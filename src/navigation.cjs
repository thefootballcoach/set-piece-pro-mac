const APP_URL = 'https://set-piece-coach-1.replit.app/mobile/';
const APP_ORIGIN = new URL(APP_URL).origin;
const AUTH_HOSTS = new Set(['accounts.google.com', 'appleid.apple.com']);

function parseUrl(value) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function isTrustedAppUrl(value) {
  const url = parseUrl(value);
  return !!url && url.protocol === 'https:' && url.origin === APP_ORIGIN;
}

function isIdentityProviderUrl(value) {
  const url = parseUrl(value);
  return !!url && url.protocol === 'https:' && AUTH_HOSTS.has(url.hostname);
}

function shouldOpenExternally(value) {
  const url = parseUrl(value);
  if (!url) return false;
  return url.protocol === 'https:' || url.protocol === 'mailto:' || url.protocol === 'tel:';
}

module.exports = {
  APP_URL,
  isTrustedAppUrl,
  isIdentityProviderUrl,
  shouldOpenExternally,
};
