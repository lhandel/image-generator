import { ParsedQs } from "qs";

export function parsedQsToRecord(qs: ParsedQs): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(qs)) {
    if (typeof value === "string") {
      result[key] = value;
    } else if (Array.isArray(value) && typeof value[0] === "string") {
      result[key] = value[0]; // Use the first string if it's an array
    }
    // Otherwise skip (e.g., nested object or unsupported type)
  }

  return result;
}
