import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { demos } from "../lib/myhd-demos.js";

const require = createRequire(import.meta.resolve("next/package.json"));
const sharp = require("sharp");
const ffmpeg = process.argv[2];
if (!ffmpeg) throw new Error("Indiquez le chemin de FFmpeg en argument.");

const working = ".local/video-frames";
const output = "public/myhd";
await mkdir(working, { recursive: true });
await mkdir(output, { recursive: true });

const xml = (value) => value.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
const text = (value, x, y, size, fill = "#ffffff", weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}">${xml(value)}</text>`;
const width = 1280;
const height = 720;

for (const demo of demos) {
  const images = [];
  for (const [index, [title, lines, visual]] of demo.scenes.entries()) {
    const screenshot = typeof visual[0] === "number";
    const cards = screenshot ? "" : visual.map((value, card) => `
      <rect x="702" y="${221 + card * 98}" width="495" height="74" rx="14" fill="#132f48" stroke="#39647d"/>
      <circle cx="735" cy="${258 + card * 98}" r="7" fill="#5addf8"/>
      ${text(value, 758, 267 + card * 98, 27, "#f0f8ff", 700)}`).join("");
    const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs><linearGradient id="bg"><stop stop-color="#08182f"/><stop offset="1" stop-color="#15465b"/></linearGradient></defs>
      <rect width="1280" height="720" fill="url(#bg)"/>
      <g font-family="Segoe UI, DejaVu Sans, sans-serif">
        ${text("HD NEXT PRINT  /  MyHD", 74, 112, 32, "#ffffff", 700)}
        ${text(demo.label, 74, 157, 20, "#83e4fa", 700)}
        <rect x="74" y="185" width="1132" height="2" fill="#3c6a82"/>
        ${text(title, 74, 292, screenshot ? 36 : 48, "#ffffff", 700)}
        ${lines.map((line, lineIndex) => text(line, 74, 357 + lineIndex * 39, screenshot ? 23 : 27, "#d3e9f7")).join("")}
        ${cards}
        ${[0, 1, 2].map((item) => `<rect x="${74 + item * 70}" y="620" width="58" height="6" rx="3" fill="${item === index ? "#62e1fb" : "#39647d"}"/>`).join("")}
      </g>
    </svg>`);
    let canvas = sharp(frame);
    if (screenshot) {
      const [left, top, cropWidth, cropHeight] = visual;
      const shot = await sharp("public/myhd-catalogue.png").extract({ left, top, width: cropWidth, height: cropHeight })
        .resize(663, 372, { fit: "contain", background: "#f3f6f9" }).png().toBuffer();
      canvas = canvas.composite([{ input: shot, top: 211, left: 541 }]);
    }
    const image = join(working, `${demo.id}-${index}.png`);
    await canvas.png().toFile(image);
    if (index === 0) await sharp(image).jpeg({ quality: 80 }).toFile(join(output, `${demo.id}.jpg`));
    images.push(image);
  }
  const inputs = images.flatMap((image) => ["-loop", "1", "-framerate", "24", "-t", "5", "-i", image]);
  const filters = images.map((_, index) => `[${index}:v]fade=t=in:st=0:d=0.24,setsar=1[v${index}]`);
  const concat = images.map((_, index) => `[v${index}]`).join("") + `concat=n=${images.length}:v=1:a=0[out]`;
  const run = spawnSync(ffmpeg, [
    "-hide_banner", "-loglevel", "error", "-y", ...inputs,
    "-filter_complex", [...filters, concat].join(";"), "-map", "[out]", "-an",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "23",
    "-movflags", "+faststart", join(output, `${demo.id}.mp4`)
  ], { stdio: "inherit" });
  if (run.status !== 0) throw new Error(`Encodage impossible : ${demo.id}`, { cause: run.error });
  console.log(`Vidéo ${demo.id} : ${images.length * 5} secondes.`);
}
