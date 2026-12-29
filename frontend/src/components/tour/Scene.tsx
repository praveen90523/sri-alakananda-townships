import * as T from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Ground, Landscape } from "./landscape";
import { plots, type Options } from "./model";

const path = new T.CatmullRomCurve3(
  [
    [87, 76, 129],
    [18, 28, 120],
    [0, 4, 86],
    [0, 3, 55],
    [0, 4, 12],
    [0, 12, -24],
    [0, 105, 151],
  ].map((v) => new T.Vector3(...v)),
  false,
  "catmullrom",
  0.21,
);
const aim = new T.CatmullRomCurve3(
  [
    [-36, 9, 19],
    [0, 4, 40],
    [0, 3, 60],
    [0, 2, 10],
    [10, 2, -16],
    [36, 1, -54],
    [0, 0, 0],
  ].map((v) => new T.Vector3(...v)),
);
function Rig({ view, selected, progress, reset }: Options) {
  const { camera, size } = useThree();
  const [free, setFree] = useState(false);
  const target = useMemo(
    () =>
      camera
        .getWorldDirection(new T.Vector3())
        .multiplyScalar(24)
        .add(camera.position),
    [camera],
  );
  const destination = useMemo(() => {
    const p = plots[selected - 1];
    const fit = Math.max(1, (1.04 * size.height) / size.width);
    if (view === "Surroundings" && p)
      return [
        [p.x, 2, p.z + 5],
        [p.x, 1, p.z - 10],
      ];
    if (p)
      return [
        [p.x + 6, 18, p.z + 15],
        [p.x, 0, p.z],
      ];
    switch (view) {
      case "Entrance":
        return [
          [0, 3, 84],
          [0, 3, 61],
        ];
      case "Boulevard":
        return [
          [0, 3, 47],
          [0, 2, 0],
        ];
      case "Garden":
        return [
          [32, 6, -43],
          [46, 2, -54],
        ];
      case "Overhead":
        return [
          [0, 165 * fit, 0.1],
          [0, 0, 0],
        ];
      case "Master plan":
        return [
          [0, 144 * fit, 94 * fit],
          [0, 0, 0],
        ];
      default:
        return [
          [93 * fit, 102 * fit, 119 * fit],
          [0, 0, 0],
        ];
    }
  }, [view, selected, size]);
  const first = useRef(!view);
  useFrame((_, dt) => {
    if (free) return;
    const pos = view
      ? new T.Vector3(...destination[0])
      : path.getPoint(progress.current);
    const look = view
      ? new T.Vector3(...destination[1])
      : aim.getPoint(progress.current);
    const f =
      first.current || matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 1 - Math.exp(-5 * dt);
    first.current = false;
    camera.position.lerp(pos, f);
    target.lerp(look, f);
    camera.lookAt(target);
    if (
      view &&
      camera.position.distanceTo(pos) < 0.12 &&
      target.distanceTo(look) < 0.12
    )
      setFree(true);
  });
  return free ? (
    <OrbitControls
      key={reset}
      target={target}
      minDistance={3}
      maxDistance={600}
      maxPolarAngle={Math.PI * 0.49}
      makeDefault
    />
  ) : null;
}

const skies = [
  ["#67afe6", "#fff6dd", "#fff8df", 3, 1.75, 100],
  ["#718fae", "#ffcf91", "#ffbc72", 3.35, 1.17, 39],
  ["#07142b", "#465471", "#9dbbff", 0.48, 0.36, 60],
] as const;
function Lighting({ light, quality }: Options) {
  const sun = useRef<T.DirectionalLight>(null);
  const ambient = useRef<T.HemisphereLight>(null);
  const scene = useThree((s) => s.scene);
  const uniforms = useMemo(
    () => ({
      zenith: { value: new T.Color("#718fae") },
      mist: { value: new T.Color("#ffcf91") },
      height: { value: 39 },
    }),
    [],
  );
  useEffect(() => {
    const [sky, fog, color, power, fill, h] = skies[light];
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1.1;
    const timeline = gsap.timeline({ defaults: { duration } });
    for (const [from, to] of [
      [uniforms.zenith.value, sky],
      [uniforms.mist.value, fog],
      [scene.fog!.color, fog],
      [sun.current!.color, color],
    ] as const) {
      const { r, g, b } = new T.Color(to);
      timeline.to(from, { r, g, b }, 0);
    }
    timeline
      .to(sun.current, { intensity: power }, 0)
      .to(ambient.current, { intensity: fill }, 0)
      .to(sun.current!.position, { y: h }, 0)
      .to(uniforms.height, { value: h }, 0);
    return () => {
      timeline.kill();
    };
  }, [light, scene, uniforms]);
  return (
    <>
      <fog attach="fog" args={["#ffcf91", 95, 490]} />
      <hemisphereLight ref={ambient} args={["#fff8ee", "#85856e", 1.17]} />
      <directionalLight
        ref={sun}
        position={[55, 39, -88]}
        castShadow={quality > 0}
        shadow-mapSize-width={quality === 2 ? 2048 : 1024}
        shadow-mapSize-height={quality === 2 ? 2048 : 1024}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        shadow-normalBias={0.09}
      />
      {light === 2 &&
        [-54, -18, 18, 54, 65].map((z) => (
          <pointLight
            key={z}
            position={[0, 5, z]}
            intensity={135}
            distance={22}
            color="#ffb566"
          />
        ))}
      <mesh>
        <sphereGeometry args={[1300, 36, 24]} />
        <shaderMaterial
          side={T.BackSide}
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`}
          fragmentShader={`
 varying vec3 ray; uniform vec3 zenith,mist; uniform float height;
 void main(){
 vec3 d=normalize(ray-cameraPosition);
 float a=max(dot(d,normalize(vec3(55.,height,-88.))),0.);
 gl_FragColor=vec4(mix(mist,zenith,smoothstep(-.04,.59,d.y))+mist*(.65*pow(a,16.)+3.*pow(a,800.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}
        />
      </mesh>
    </>
  );
}

function World(props: Options) {
  const gl = useThree((s) => s.gl);
  const { ready, fail, quality, view, selected, reset } = props;
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", fail);
    const frame = requestAnimationFrame(ready);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", fail);
    };
  }, [gl, ready, fail]);
  return (
    <>
      <Rig key={[view, selected, reset].join()} {...props} />
      <Lighting {...props} />
      <Ground
        plan={view === "Master plan" || view === "Overhead"}
        selected={selected}
        pick={props.pick}
        enabled={!!view}
      />
      <Landscape quality={quality} night={props.light === 2} />
      <PerformanceMonitor bounds={() => [24, 48]} onDecline={props.slow} />
      {quality === 2 && (
        <EffectComposer>
          <Bloom luminanceThreshold={1.1} intensity={0.3} />
          <Vignette darkness={0.31} />
        </EffectComposer>
      )}
    </>
  );
}
export default function Scene(props: Options & { running: boolean }) {
  return (
    <Canvas
      frameloop={props.running ? "always" : "never"}
      shadows={props.quality > 0 ? "percentage" : false}
      dpr={[1, [1, 1.35, 1.8][props.quality]]}
      camera={{ fov: 49, near: 0.25, far: 2300 }}
      gl={{ antialias: true, toneMapping: T.ACESFilmicToneMapping }}
    >
      <World {...props} />
    </Canvas>
  );
}
