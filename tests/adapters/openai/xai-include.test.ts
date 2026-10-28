import { expect, test } from "bun:test";
import { normalizeXaiInclude } from "../../../src/adapters/openai-responses/xai-include";

test("xAI strips only rejected selector without mutating input", () => {
  const body = { include: ["output.encrypted_content", "web_search_call.action.sources"], input: "hello" };
  expect(normalizeXaiInclude(body, { baseUrl: "https://cli-chat-proxy.grok.com/v1" }))
    .toEqual({ include: ["web_search_call.action.sources"], input: "hello" });
  expect(body.include).toHaveLength(2);
  expect(normalizeXaiInclude({ include: ["output.encrypted_content"] }, { baseUrl: "https://api.x.ai/v1" })).toEqual({});
});
test("OpenAI and unrelated gateways preserve selectors", () => {
  const body = { include: ["output.encrypted_content"] };
  for (const baseUrl of ["https://api.openai.com/v1", "https://api.x.ai.evil.test/v1"]) {
    expect(normalizeXaiInclude(body, { baseUrl })).toBe(body);
  }
  expect(normalizeXaiInclude({ input: "hello" }, { baseUrl: "https://api.x.ai/v1" })).toEqual({ input: "hello" });
});
