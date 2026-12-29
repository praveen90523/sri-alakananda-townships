import sharp from "sharp";
const size = 1024,
  count = size * size;
let seed = 17;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const h = new Float32Array(count);
for (let n = 4; n <= size; n *= 2) {
  const grid = Float32Array.from({ length: n * n }, random);
  const sample = (x, y) => grid[(y % n) * n + (x % n)] - 0.5;
  for (let j = 0; j < count; j++) {
    const x = ((j % size) * n) / size,
      y = (Math.floor(j / size) * n) / size,
      a = Math.floor(x),
      b = Math.floor(y),
      u = x - a,
      v = y - b;
    h[j] +=
      (sample(a, b) * (1 - u) + sample(a + 1, b) * u) * (1 - v) +
      (sample(a, b + 1) * (1 - u) + sample(a + 1, b + 1) * u) * v;
  }
}
const data = Buffer.alloc(count * 3);
const clamp = (x) => Math.min(255, Math.max(0, x));
for (let j = 0; j < count; j++) {
  data[j * 3] = clamp(
    128 + 95 * (h[j] - h[j % size === 1023 ? j - 1023 : j + 1]),
  );
  data[j * 3 + 1] = clamp(128 + 95 * (h[j] - h[(j + size) % count]));
  data[j * 3 + 2] = 255;
}
const raw = { width: size, height: size, channels: 3 };
await sharp(data, { raw })
  .webp({ quality: 96, smartSubsample: true })
  .toFile("public/models/grain.webp");
await sharp(Buffer.from(h.map((x) => clamp(194 + 33 * x))), {
  raw: { ...raw, channels: 1 },
})
  .webp({ quality: 90 })
  .toFile("public/models/variation.webp");
