import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateConsultation, normalizeUsPhone } from '../../lib/practice-growth/validation.ts';

const ok = { full_name: 'Jane Doe', business_name: 'Acme Home Care', email: 'jane@acme.com', phone: '(845) 555-0134', organization_type: 'Home care agency', state: 'Texas', services: ['intake_scheduling'], contact_consent: true };

test('valid submission passes', () => assert.deepEqual(validateConsultation(ok), {}));
test('empty submission reports every required field', () => {
  assert.deepEqual(Object.keys(validateConsultation({})).sort(), ['business_name', 'contact_consent', 'email', 'full_name', 'organization_type', 'phone', 'services', 'state']);
});
test('rejects unknown service and state', () => {
  const e = validateConsultation({ ...ok, services: ['hack'], state: 'Atlantis' });
  assert.ok(e.services && e.state);
});
test('phone normalization', () => {
  assert.equal(normalizeUsPhone('+1 (845) 555-0134'), '8455550134');
  assert.equal(normalizeUsPhone('123'), null);
  assert.equal(normalizeUsPhone('(045) 555-0134'), null);
});
