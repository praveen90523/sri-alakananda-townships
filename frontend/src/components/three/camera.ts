import * as T from "three";
// The asphalt runs along Z. The arch spans Z 47–49, roofs reach Y 7.
export function shots(bounds: T.Box3, aspect: number) {
  const r = bounds.getBoundingSphere(new T.Sphere()).radius;
  const distance =
    r /
    Math.sin(Math.atan(Math.tan((24 * Math.PI) / 180) * Math.min(1, aspect)));
  const aerial = new T.Vector3(0.39, 0.39, 0.82)
    .normalize()
    .multiplyScalar(distance * (aspect > 1.25 ? 0.73 : 0.9));
  const overhead = new T.Vector3(0, distance * 0.98, distance * 0.16);
  const path = (points: number[][]) =>
    new T.CatmullRomCurve3(
      points.map((p) => new T.Vector3(...p)),
      false,
      "catmullrom",
      0.28,
    );
  return {
    distance,
    eye: path([
      aerial.toArray(),
      [-3, 4.2, 69],
      [0, 2.3, 43],
      [8.3, 2.8, 41],
      [0, 5, -6],
      overhead.toArray(),
      [-36, 24, 59],
      [0, 9, 74],
      aerial.toArray(),
    ]),
    focus: path([
      [aspect > 1.25 ? -19 : 0, 0, aspect > 1.25 ? 9 : -9],
      [0, 3, 47],
      [0, 3, -10],
      [14, 3.25, 33],
      [-10, 4, -18],
      [0, 0, 0],
      [0, 4, 6],
      [0, 4, 42],
      [0, 0, 0],
    ]),
  };
}
