import { describe, expect, it } from "vitest";
import { getSpec, specs } from "../lib/specs";
import { sandboxDocument, sanitizeAppHtml } from "../lib/sandbox";
describe("bundled specs", () => { it("switches to each available generated app", () => { expect(specs).toHaveLength(3); expect(getSpec("water").html).toContain("Water"); expect(getSpec("mood").tweak.html).toContain("grateful"); }); });
describe("sandbox sanitizer", () => { it("adds a restrictive in-frame policy", () => expect(sandboxDocument(specs[0].html)).toContain("default-src 'none'")); it("rejects network and framed content", () => { expect(()=>sanitizeAppHtml('<!doctype html><html><head></head><body><img src="https://bad.example/x"></body></html>')).toThrow(); expect(()=>sanitizeAppHtml('<!doctype html><html><head></head><body><iframe></iframe></body></html>')).toThrow(); }); });
