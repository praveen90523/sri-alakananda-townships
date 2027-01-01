import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const manifest = {};
for (const phase of ["day", "night"]) {
  const source = path.join("../model-source/cinema-frames", phase);
  const output = path.join("public/cinema", phase);
  await fs.mkdir(output, { recursive: true });
  const entries = (await fs.readdir(source))
    .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
    .map((name) => ({
      name,
      number: Number(name.match(/(\d+)(?=\.[^.]+$)/)?.[1]),
    }))
    .sort((a, b) => a.number - b.number);
  const seen = new Map();
  const frames = [];
  const report = {
    missing: [],
    duplicates: [],
    corrupt: [],
    formats: new Set(),
    dimensions: new Set(),
  };
  const present = new Set(entries.map((e) => e.number));
  for (let i = 1; i <= entries.at(-1).number; i++)
    if (!present.has(i)) report.missing.push(i);
  for (const [index, { name, number }] of entries.entries()) {
    let raw, info;
    try {
      const img = sharp(path.join(source, name), { failOn: "warning" });
      const meta = await img.metadata();
      ({ data: raw, info } = await img
        .raw()
        .toBuffer({ resolveWithObject: true }));
      report.formats.add(meta.format);
      report.dimensions.add(info.width + "x" + info.height);
    } catch {
      report.corrupt.push(name);
      continue;
    }
    const hash = createHash("sha256").update(raw).digest("hex");
    if (seen.has(hash)) {
      report.duplicates.push([name, seen.get(hash)]);
      continue;
    }
    seen.set(hash, name);
    if (frames.length && index % 2 && index !== entries.length - 1) continue;
    const sizes = [1280];
    if (frames.length % 3 === 0 || index === entries.length - 1)
      sizes.push(680);
    for (const width of sizes) {
      await sharp(raw, { raw: info })
        .resize({ width, height: width === 680 ? 680 : undefined, fit: "cover", withoutEnlargement: true })
        .webp({ quality: frames.length === 0 ? 94 : 86, smartSubsample: true })
        .toFile(path.join(output, number + "-" + width + ".webp"));
    }
    frames.push({ number, mobile: sizes.length === 2 });
  }
  if (!frames.length) throw Error("No usable frames in " + source);
  manifest[phase] = {
    desktop: frames.map((f) => f.number),
    mobile: frames.filter((f) => f.mobile).map((f) => f.number),
  };
  console.log(phase, entries.length, {
    ...report,
    formats: [...report.formats],
    dimensions: [...report.dimensions],
  });
}
await fs.writeFile("src/data/cinema.json", JSON.stringify(manifest) + "\n");
