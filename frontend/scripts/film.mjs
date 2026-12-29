import { execFileSync } from "node:child_process";
import fs from "node:fs";
import sharp from "sharp";
const folder = "../model-source/final/";
const frames = fs
  .readdirSync(folder)
  .filter((n) => /^\d{4}\.png$/.test(n))
  .sort();
if (frames.length !== 48) throw Error("Expected 48 source frames");
fs.writeFileSync(
  folder + "list.txt",
  frames.map((n) => "file '" + n + "'").join("\n"),
);
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-r",
  "8",
  "-f",
  "concat",
  "-i",
  folder + "list.txt",
  "-vf",
  "tpad=stop_mode=clone:stop_duration=0.25,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd_threshold=7",
  "-frames:v",
  "144",
  "-an",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-crf",
  "18",
  "-movflags",
  "+faststart",
  "public/models/aero.mp4",
]);
await sharp(folder + frames[16])
  .webp({ quality: 90 })
  .toFile("public/images/aero-film.webp");
