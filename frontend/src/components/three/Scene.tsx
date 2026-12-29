import { Horizon } from "./Horizon";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  useTexture,
  Environment,
  Lightformer,
  Edges,
} from "@react-three/drei";

import {
  useMemo,
  useEffect,
  useRef,
  useState,
  Suspense,
  type ComponentRef,
} from "react";
import * as T from "three";
import { prepare } from "./model";
import { illuminate } from "./lighting";
import { shots } from "./camera";
import type { Options } from "../../data/aero";

function Model(p: Options) {
  const { scene: source, animations } = useGLTF("/models/aero-connect.glb");
  const { scene: details } = useGLTF("/models/details.glb");
  const [grain, variation] = useTexture([
    "/models/grain.webp",
    "/models/variation.webp",
  ]);
  const model = useMemo(
    () => prepare(source, details, grain, variation),
    [source, details, grain, variation],
  );
  const { scene, plots, bounds, windows } = model;
  const mixer = useMemo(() => new T.AnimationMixer(scene), [scene]);
  const { size, camera, gl } = useThree();
  const route = useMemo(
    () => shots(bounds, size.width / size.height),
    [bounds, size],
  );
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const sun = useRef<T.DirectionalLight>(null),
    sky = useRef<T.HemisphereLight>(null);
  const [hover, setHover] = useState(0);
  const focus = useMemo(() => new T.Vector3(), []);
  const eye = useMemo(() => new T.Vector3(), []);
  const target = useMemo(() => new T.Vector3(), []);
  const gate = useRef<T.PointLight>(null),
    street = useRef<T.PointLight>(null);
  const pools = useRef<T.ShaderMaterial>(null);
  const moving = useRef(false);
  const stats = useRef({ frames: 0, time: 0 });
  const { ready, fail } = p;
  const selected = plots[p.plot - 1];
  useEffect(() => {
    clearTimeout(model.cleanup);
    animations.forEach((a) => mixer.clipAction(a).play());
    ready(
      plots.map(
        (o) => o.userData.name?.split(".")[0] || o.name.replace(/003$/, ""),
      ),
    );

    gl.domElement.addEventListener("webglcontextlost", fail);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", fail);
      mixer.stopAllAction();
      mixer.uncacheRoot(scene);
      model.cleanup = window.setTimeout(() => {
        model.batches.forEach((b) => b.batch.dispose());
        model.dispose();
      }, 100);
    };
  }, [animations, mixer, scene, model, plots, windows, gl, ready, fail]);
  useEffect(() => {
    if (!p.manual) return;
    moving.current = true;
    if (selected) {
      target.copy(selected.position);
      eye
        .copy(target)
        .add(
          new T.Vector3(
            -Math.sign(target.x) * 6,
            Math.max(32, (28 * size.height) / size.width),
            10,
          ),
        );
    } else {
      route.eye.getPoint(0.625, eye);
      target.set(0, 0, 0);
    }
  }, [p.manual, selected, p.reset, route, target, eye, size]);
  useFrame((s, d) => {
    const k = p.reduce ? 1 : 1 - Math.exp(-d * 6);
    const progress = p.reduce ? 0 : p.progress.current;
    if (!p.reduce) {
      mixer.update(Math.min(0.25, d));
      model.update();
    } else model.update();
    if (!p.manual) {
      route.eye.getPoint(progress, eye);
      route.focus.getPoint(progress, target);
      // Keep the spline above traffic and clear the arch even on tall screens.
      const clearance = 1 - T.MathUtils.smoothstep(Math.abs(eye.z - 48), 4, 16);
      eye.setY(Math.max(eye.y, 2.25 + clearance * 6));
      camera.position.lerp(eye, k);
      const pos = camera.position;
      const arch = 1 - T.MathUtils.smoothstep(Math.abs(pos.z - 48), 3, 10);
      pos.setY(Math.max(pos.y, 2.25 + arch * 5.5));
      focus.lerp(target, k);
      camera.lookAt(focus);
    } else if (controls.current && moving.current) {
      camera.position.lerp(eye, k);
      controls.current.target.lerp(target, k);
      controls.current.update();
      focus.copy(controls.current.target);
      if (camera.position.distanceTo(eye) < 0.01) moving.current = false;
    }
    if (s.scene.fog instanceof T.Fog) {
      const near = Math.max(45, camera.position.length() - 34);
      Object.assign(s.scene.fog, { near, far: near + 159 });
    }
    const mode = p.manual
      ? p.light
      : progress < 0.68
        ? 1
        : progress < 0.82
          ? 2
          : 3;
    for (const lamp of [gate.current, street.current])
      if (lamp)
        lamp.intensity = T.MathUtils.lerp(
          lamp.intensity,
          mode === 3 ? 95 : 0,
          k,
        );
    pools.current!.uniforms.strength.value = T.MathUtils.lerp(
      pools.current!.uniforms.strength.value,
      mode === 3 ? 0.43 : 0,
      k,
    );
    illuminate(s.scene, gl, sun.current!, sky.current!, windows, mode, k);
    s.gl.domElement.dataset.time = mixer.time.toFixed(1);
    const a = stats.current;
    a.time += d;
    a.frames++;
    if (a.time > 3) {
      const fps = a.frames / a.time;
      s.gl.domElement.dataset.fps = fps.toFixed(1);
      s.gl.domElement.dataset.calls = String(gl.info.render.calls);
      if (fps < 27) p.slow();
      a.time = a.frames = 0;
    }
  });
  return (
    <>
      <hemisphereLight ref={sky} groundColor="#b9ab98" />
      {p.level > 0 && (
        <>
          <pointLight
            position={[0, 4, 52]}
            color="#ffcf83"
            distance={16}
            intensity={0}
            ref={gate}
          />
          <pointLight
            position={[0, 4, 18]}
            color="#ffce99"
            distance={17}
            ref={street}
          />
        </>
      )}
      <directionalLight
        key={p.level}
        ref={sun}
        castShadow={p.level > 0}
        shadow-mapSize-width={[0, 1024, 2048, 3072][p.level]}
        shadow-mapSize-height={[0, 1024, 2048, 3072][p.level]}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
        shadow-camera-far={175}
        shadow-normalBias={0.055}
      />
      {p.level > 0 && (
        <Environment resolution={128} frames={1}>
          <Lightformer
            position={[0, 8, 0]}
            rotation-x={Math.PI / 2}
            scale={30}
            intensity={2}
          />
          <Lightformer
            position={[-8, 3, 0]}
            rotation-y={Math.PI / 2}
            scale={[18, 6, 1]}
            color="#fce7cb"
            intensity={1.6}
          />
          <Lightformer
            position={[0, 3, 8]}
            rotation-y={Math.PI}
            scale={[22, 6, 1]}
            color="#d0e8ff"
            intensity={1.4}
          />
        </Environment>
      )}
      <mesh rotation-x={-Math.PI / 2} position-y={0.111} renderOrder={1}>
        <planeGeometry args={[13, 96]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={T.AdditiveBlending}
          ref={pools}
          uniforms={{ strength: { value: 0 } }}
          vertexShader={`varying vec2 v;
          void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
          fragmentShader={`varying vec2 v;
          uniform float strength;
          void main(){
            float dist=length(vec2(abs(v.x)-4.2,mod(v.y,12.)-6.));
            float light=exp(-.14*dist*dist)*(1.-smoothstep(5.,6.5,abs(v.x)));
            gl_FragColor=vec4(1.,.54,.21,light*strength);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}
        />
      </mesh>
      <primitive object={scene} dispose={null} />
      {p.manual && (
        <OrbitControls
          ref={controls}
          makeDefault
          enableDamping={!p.reduce}
          minDistance={13}
          maxDistance={route.distance * 1.4}
          maxPolarAngle={1.38}
          onStart={() => {
            moving.current = false;
          }}
        />
      )}
      {p.manual &&
        plots.map((o, i) => (
          <mesh
            key={o.uuid}
            geometry={o.geometry}
            position={o.position}
            scale={o.scale}
            position-y={0.09}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHover(i + 1);
            }}
            onPointerOut={() => setHover(0)}
            onClick={(e) => {
              e.stopPropagation();
              if (e.delta < 6) p.pick(i + 1);
            }}
          >
            <Highlight
              value={selected === o ? 0.56 : hover === i + 1 ? 0.32 : 0.001}
              reduce={p.reduce}
            />
            {selected === o && <Edges color="#fff1c1" linewidth={2} />}
          </mesh>
        ))}
    </>
  );
}
function Highlight({ value, reduce }: { value: number; reduce: boolean }) {
  const mat = useRef<T.MeshBasicMaterial>(null);
  useFrame((_, d) => {
    const m = mat.current!;
    m.opacity = reduce ? value : T.MathUtils.damp(m.opacity, value, 12, d);
  });
  return (
    <meshBasicMaterial
      ref={mat}
      transparent
      opacity={0.001}
      color="#f6c45b"
      depthWrite={false}
    />
  );
}
export default function Scene(p: Options) {
  return (
    <Canvas
      frameloop={p.active ? "always" : "never"}
      shadows={p.level > 0 ? "percentage" : false}
      camera={{ position: [45, 120, 90], fov: 48, near: 0.2, far: 900 }}
      dpr={[1, 1.25, 1.55, 1.75][p.level]}
      gl={{ antialias: true, toneMapping: T.ACESFilmicToneMapping }}
      fallback={<span>3D unavailable</span>}
    >
      <color attach="background" args={["#aecfe2"]} />
      <fog attach="fog" args={["#aecfe2", 100, 360]} />
      <Horizon />
      <Suspense fallback={null}>
        <Model {...p} />
      </Suspense>
    </Canvas>
  );
}
