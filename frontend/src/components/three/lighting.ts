import * as T from "three";
const presets = [
  ["#efaf80", "#ffba82", 1.15, 1.9, 1, -55, 19],
  ["#ccdce6", "#fff1d5", 1.08, 3.3, 1, -52, 35],
  ["#e69c75", "#ff9949", 0.84, 3.6, 0.96, -64, 18],
  ["#142444", "#9ab8fc", 0.48, 0.46, 0.73, 22, 46],
] as const;
const skies = presets.map(([sky, sun, ambient, key, exposure, x, y]) => ({
  sky: new T.Color(sky),
  sun: new T.Color(sun),
  ambient,
  key,
  exposure,
  pos: new T.Vector3(x, y, 32),
}));
export function illuminate(
  scene: T.Scene,
  gl: T.WebGLRenderer,
  sun: T.DirectionalLight,
  sky: T.HemisphereLight,
  windows: T.MeshStandardMaterial[],
  mode: number,
  k: number,
) {
  const p = skies[mode],
    night = mode === 3;
  const lerp = (a: number, b: number) => T.MathUtils.lerp(a, b, k);
  if (scene.fog) scene.fog.color.lerp(p.sky, k);
  if (scene.background instanceof T.Color) scene.background.lerp(p.sky, k);
  sky.color.lerp(p.sky, k);
  sky.intensity = lerp(sky.intensity, p.ambient);
  sun.color.lerp(p.sun, k);
  sun.position.lerp(p.pos, k);
  sun.intensity = lerp(sun.intensity, p.key);
  gl.toneMappingExposure = lerp(gl.toneMappingExposure, p.exposure);
  scene.environmentIntensity = lerp(
    scene.environmentIntensity,
    night ? 0.09 : 0.42,
  );
  for (const mat of windows) {
    mat.emissive.set(mat.name.includes("Taillight") ? "#ef3518" : "#ffbc78");
    mat.emissiveIntensity = lerp(
      mat.emissiveIntensity,
      night ? (mat.name.includes("LED") ? 2.1 : 0.72) : 0,
    );
  }
}
