// Fails if any "[placeholder]" text is left in rendered legal content.
// Run: node scripts/check-placeholders.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "lib", "config"];
const hits = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mdx?)$/.test(f)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (/\[(measurement period|period|EIN|confirm|Vendor|date|Publication date|n)\]/i.test(line))
          hits.push(`${p}:${i + 1}: ${line.trim()}`);
      });
    }
  }
};
roots.forEach((r) => { try { walk(r); } catch {} });
if (hits.length) {
  console.error("Placeholders still present (10DLC reviewers reject these):\n" + hits.join("\n"));
  process.exit(1);
}
console.log("No placeholders found.");
