import { describe, expect, it } from "vitest";
import { encodeMimeHeader } from "../gmail";

describe("Gmail MIME headers", () => {
  it("encodes Hungarian UTF-8 subjects as RFC 2047 encoded-words", () => {
    expect(encodeMimeHeader("Új üzenet – visszajelzés")).toBe(
      "=?UTF-8?B?w5pqIMO8emVuZXQg4oCTIHZpc3N6YWplbHrDqXM=?=",
    );
  });
});
