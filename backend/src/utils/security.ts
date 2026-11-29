import mongoose from 'mongoose';

/**
 * Escapes special regex characters to prevent ReDoS attacks on search queries.
 */
export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Validates that an ID parameter is a strict 24-char MongoDB ObjectId string.
 */
export function isValidObjectId(id: unknown): id is string {
  return typeof id === 'string' && mongoose.Types.ObjectId.isValid(id);
}

/**
 * Parses a positive integer safely with lower/upper bounds to prevent NaN or memory DoS.
 */
export function parsePositiveInt(val: unknown, fallback: number, max = 100): number {
  const num = Number.parseInt(String(val ?? ''), 10);
  if (!Number.isFinite(num) || num < 1) return fallback;
  return Math.min(num, max);
}

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Recursively strips MongoDB operator keys (`$...`) and prototype pollution keys
 * from untrusted request payloads.
 */
export function sanitizePayload<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => sanitizePayload(item)) as unknown as T;
  }
  if (input && typeof input === 'object' && !(input instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      if (key.startsWith('$') || key.includes('.') || FORBIDDEN_KEYS.has(key)) {
        continue;
      }
      out[key] = sanitizePayload(value);
    }
    return out as T;
  }
  return input;
}

/**
 * Extracts only allowlisted keys from a sanitized request body to prevent mass assignment.
 */
export function pickAllowed<T extends Record<string, unknown>>(
  body: unknown,
  allowedKeys: readonly string[]
): Partial<T> {
  if (!body || typeof body !== 'object') return {};
  const clean = sanitizePayload(body as Record<string, unknown>);
  const picked: Record<string, unknown> = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(clean, key) && clean[key] !== undefined) {
      picked[key] = clean[key];
    }
  }
  return picked as Partial<T>;
}
