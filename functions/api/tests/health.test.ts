import { describe, expect, it } from "vitest";
import { ping } from "@/modules/health";

describe("health module", () => {
  it("returns ok with an ISO timestamp", () => {
    const result = ping();
    expect(result.ok).toBe(true);
    expect(() => new Date(result.at).toISOString()).not.toThrow();
  });
});
