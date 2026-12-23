import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { POST } from "../app/api/lead/route.ts";

const originalFetch = globalThis.fetch;
const originalEnv = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  LEAD_FROM_EMAIL: process.env.LEAD_FROM_EMAIL,
  LEAD_TO_EMAIL: process.env.LEAD_TO_EMAIL,
};
const sentRequests = [];

before(() => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.LEAD_FROM_EMAIL = "HBS Test <test@example.com>";
  process.env.LEAD_TO_EMAIL = "leads@example.com";
  globalThis.fetch = async (url, options) => {
    sentRequests.push({ url: String(url), options });
    return new Response(null, { status: 200 });
  };
});

after(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function makeRequest(body, ip) {
  return new Request("http://localhost/api/lead", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

test("rejects incomplete chatbot leads without sending email", async () => {
  const response = await POST(makeRequest({}, "198.51.100.10"));

  assert.equal(response.status, 400);
  assert.equal(sentRequests.length, 0);
});

test("sends escaped lead fields without forwarding the conversation transcript", async () => {
  const lead = {
    name: "<script>alert(1)</script>",
    organization: "Example Clinic",
    email: "lead@example.com",
    phone: "212-555-0100",
    state: "NY",
    service: "Billing",
    submissionId: "chat-test-00000001",
    conversation: "Synthetic patient conversation that must not be forwarded",
  };
  const response = await POST(makeRequest(lead, "198.51.100.11"));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(result, { success: true });
  assert.equal(sentRequests.length, 1);
  assert.equal(sentRequests[0].url, "https://api.resend.com/emails");

  const email = JSON.parse(sentRequests[0].options.body);
  assert.match(email.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(email.html, /Synthetic patient conversation/);

  const duplicate = await POST(makeRequest(lead, "198.51.100.12"));
  assert.equal(duplicate.status, 200);
  assert.equal(sentRequests.length, 1);
});
