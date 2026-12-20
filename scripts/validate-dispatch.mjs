import assert from 'node:assert/strict';

// Inputs are data. Never interpolate them into shell commands or execute them.
assert.match(process.env.LINGVA_REQUEST_ID ?? '', /^[a-f0-9]{64}$/u, 'Invalid operation correlation ID');
assert.match(process.env.LINGVA_PROJECT_ID ?? '', /^[a-z0-9][a-z0-9_-]{2,63}$/u, 'Invalid synthetic identifier: LINGVA_PROJECT_ID');
// Match Lingva environment slugs: 2–32 lowercase letters, digits, or interior hyphens.
assert.match(
  process.env.LINGVA_ENVIRONMENT_ID ?? '',
  /^[a-z0-9][a-z0-9-]{0,30}[a-z0-9]$/u,
  'Invalid synthetic identifier: LINGVA_ENVIRONMENT_ID'
);
console.log(`Validated Lingva operation ${process.env.LINGVA_REQUEST_ID}`);
