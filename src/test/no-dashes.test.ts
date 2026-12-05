import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

describe("site text", () => {
  it("uses only '-' and never em or en dashes", () => {
    const files = [...walk("src/site"), "public/llms.txt"];
    const bad = files.filter((f) => /[—–]/.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
});
