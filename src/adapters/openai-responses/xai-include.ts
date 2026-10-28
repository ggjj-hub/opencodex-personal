import { isXaiResponsesDestination } from "../../providers/xai-transport";

/** xAI rejects Codex's output encrypted-content selector; retain all other include values. */
export function normalizeXaiInclude(body: unknown, provider: { baseUrl: string }): unknown {
  if (!isXaiResponsesDestination(provider) || !body || typeof body !== "object" || Array.isArray(body)) return body;
  const request = body as Record<string, unknown>;
  if (!Array.isArray(request.include) || !request.include.includes("output.encrypted_content")) return body;
  const next = { ...request };
  const include = request.include.filter(value => value !== "output.encrypted_content");
  if (include.length) next.include = include;
  else delete next.include;
  return next;
}
