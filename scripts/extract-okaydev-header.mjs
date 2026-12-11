import fs from "fs";
import path from "path";

const src = process.argv[2];
const outDir = process.argv[3];
const j = JSON.parse(fs.readFileSync(src, "utf8"));
const step = j.normalized_result.steps.find((s) => s.artifacts?.dom?.state === "captured");
const html = step.artifacts.dom.value.text;
const shot = step.artifacts.screenshot.value;

fs.writeFileSync(path.join(outDir, "okaydev-home.png"), Buffer.from(shot.data_base64, "base64"));

const match = html.match(/<header class="core-header"[\s\S]*?<\/header>/);
fs.writeFileSync(path.join(outDir, "okaydev-header.html"), match ? match[0] : "NOT FOUND");
console.log("header bytes", match ? match[0].length : 0);
console.log(match ? match[0].slice(0, 4500) : "none");

const cssLinks = [...html.matchAll(/href="([^"]+\.css[^"]*)"/g)].map((x) => x[1]);
console.log("css", [...new Set(cssLinks)].slice(0, 30));
