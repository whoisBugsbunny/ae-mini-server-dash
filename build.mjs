import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

// Each page gets its own bundle; the share page doesn't need the chart library.
const BUNDLES = [
    { entry: "src/dashboard-chart.js", out: "assets/dashboard.bundle.js", pages: ["index.html"] },
    { entry: "src/share.js", out: "assets/share.bundle.js", pages: ["share/index.html"] },
];

for (const { entry, out, pages } of BUNDLES) {
    await build({
        entryPoints: [entry],
        bundle: true,
        minify: true,
        legalComments: "inline",
        format: "iife",
        target: "es2019",
        outfile: out,
    });

    // Cache-busting: point each page at <bundle>.js?v=<content hash>, so browsers fetch
    // the new code after every change instead of reusing an old cached copy.
    const version = createHash("sha256").update(readFileSync(out)).digest("hex").slice(0, 10);
    const file = out.split("/").pop().replaceAll(".", "\\.");
    for (const page of pages) {
        const html = readFileSync(page, "utf8");
        const tag = new RegExp(`(assets/${file})(\\?v=[0-9a-f]+)?"`);
        if (!tag.test(html)) throw new Error(`${out} <script> tag not found in ${page}`);
        writeFileSync(page, html.replace(tag, `$1?v=${version}"`));
    }
    console.log(`built ${out} (v=${version})`);
}
