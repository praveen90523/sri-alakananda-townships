import { MeshoptEncoder as enc, MeshoptDecoder as dec } from "meshoptimizer";
import fs from "node:fs";
import assert from "node:assert/strict";
await Promise.all([enc.ready, dec.ready]);
const file = "public/models/aero-connect.glb";
const backup = "../model-source/aero-connect.glb";
fs.mkdirSync("../model-source", { recursive: true });
if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);
const b = fs.readFileSync(backup),
  end = 20 + b.readUInt32LE(12),
  j = JSON.parse(b.subarray(20, end)),
  bin = b.subarray(end + 8);
assert.equal(j.nodes.length, 387);
assert.equal(j.nodes.filter((n) => n.name.startsWith("Plot_")).length, 16);
const ext = "EXT_meshopt_compression",
  chunks = [];
let offset = 0,
  decoded = 0;
const access = new Map(j.accessors.map((a) => [a.bufferView, a]));
for (const [i, v] of j.bufferViews.entries()) {
  const a = access.get(i),
    start = v.byteOffset || 0,
    src = bin.subarray(start, start + v.byteLength);
  let data = src;
  const stride = a && src.length / a.count;
  if (a && stride % 4 === 0 && stride <= 256) {
    const encoded = enc.encodeGltfBuffer(
      new Uint8Array(src),
      a.count,
      stride,
      "ATTRIBUTES",
      0,
    );
    if (encoded.length < src.length) {
      const test = new Uint8Array(src.length);
      dec.decodeGltfBuffer(test, a.count, stride, encoded, "ATTRIBUTES");
      assert(src.equals(test));
      v.extensions = {
        [ext]: {
          buffer: 0,
          byteOffset: offset,
          byteLength: encoded.length,
          byteStride: stride,
          count: a.count,
          mode: "ATTRIBUTES",
        },
      };
      v.buffer = 1;
      v.byteOffset = decoded;
      decoded += src.length;
      data = encoded;
    }
  }
  if (data === src) v.byteOffset = offset;
  chunks.push(data, Buffer.alloc(-data.length & 3));
  offset += (data.length + 3) & ~3;
}
j.buffers = [
  { byteLength: offset },
  { byteLength: decoded, extensions: { [ext]: { fallback: true } } },
];
for (const key of ["extensionsRequired", "extensionsUsed"])
  j[key] = [...(j[key] || []), ext];
let json = Buffer.from(JSON.stringify(j));
json = Buffer.concat([json, Buffer.alloc(-json.length & 3, 32)]);
const header = Buffer.from(b.subarray(0, 20)),
  bh = Buffer.from(b.subarray(end, end + 8));
header.writeUInt32LE(json.length + 28 + offset, 8);
header.writeUInt32LE(json.length, 12);
bh.writeUInt32LE(offset);
const out = Buffer.concat([header, json, bh, ...chunks]);
console.log(b.length, out.length);
if (out.length < b.length) fs.writeFileSync(file, out);
