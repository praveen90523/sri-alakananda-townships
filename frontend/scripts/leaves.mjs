import sharp from "sharp";
let seed = 19;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">';
for (let i = 0; i < 105; i++) {
  const t = rand() * Math.PI * 2,
    r = 190 * Math.sqrt(rand()),
    x = 256 + Math.cos(t) * r,
    y = 256 + Math.sin(t) * r;
  for (let j = 0; j < 45; j++) {
    const a = rand() * Math.PI * 2,
      d = rand() * 53,
      v = Math.round(58 + rand() * 54 + (260 - y) * 0.14);
    svg +=
      '<ellipse rx="5" ry="11" fill="rgb(' +
      Math.round(v * 0.82) +
      "," +
      v +
      "," +
      Math.round(v * 0.48) +
      ')" transform="translate(' +
      (x + Math.cos(a) * d) +
      " " +
      (y + Math.sin(a) * d) +
      ") rotate(" +
      rand() * 180 +
      ')"/>';
  }
}
await sharp(Buffer.from(svg + "</svg>"))
  .png({ palette: true })
  .toFile("../model-source/leaves.png");
