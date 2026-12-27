#!/usr/bin/env node
// Fails if an em dash or en dash appears in the site source or built pages.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
const roots = ["src", "out", "scripts/cv", "docs/email-templates"].filter(existsSync);
const bad = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mjs|css|html|txt|json|webmanifest|xml)$/.test(name)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (/[\u2013\u2014]/.test(line)) bad.push(`${p}:${i + 1}: ${line.trim().slice(0, 100)}`);
      });
    }
  }
};
roots.forEach(walk);
if (bad.length) {
  console.error(`Found ${bad.length} dash(es):\n${bad.join("\n")}`);
  process.exit(1);
}
console.log("No em or en dashes found.");
