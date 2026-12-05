import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

describe("self-hosted assets", () => {
  it("no file depends on Lovable's asset CDN", () => {
    const files = [...walk("src"), ...walk("public")].filter(
      (f) => /\.(tsx?|css|html|json|txt|xml)$/.test(f) && !f.endsWith("self-hosted-assets.test.ts"),
    );
    const bad = files.filter(
      (f) => f.endsWith(".asset.json") || /__l5e|\.asset\.json/.test(readFileSync(f, "utf8")),
    );
    expect(bad).toEqual([]);
  });
});
