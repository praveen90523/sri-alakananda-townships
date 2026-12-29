import * as T from "three";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { plots } from "./model";

type Part = [number, number, number, number, number, number, string, number?];
function layout(q: number) {
  const stone: Part[] = [],
    crowns: Part[] = [],
    trunks: Part[] = [],
    lights: Part[] = [],
    hills: Part[] = [];
  let seed = 712;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tree(x: number, z: number, h: number) {
    trunks.push([x, h * 0.26, z, h * 0.032, h * 0.52, h * 0.032, "#665138"]);
    for (let j = 0; j <= q + 1; j++) {
      const a = j * 2.4,
        r = h * (0.22 + rand() * 0.12);
      crowns.push([
        x + Math.cos(a) * h * 0.14,
        h * (0.62 + rand() * 0.22),
        z + Math.sin(a) * h * 0.14,
        r,
        r * (0.9 + rand() * 0.55),
        r,
        ["#567037", "#385831", "#708143", "#304e2d"][Math.floor(rand() * 4)],
        a,
      ]);
    }
  }
  for (let i = 0; i < 420 + q * 280; i++) {
    const a = rand() * 6.28,
      r = 100 + rand() * 170;
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r;
    if (Math.abs(x) > 7 || z < 0) tree(x, z, 5 + rand() * 11);
  }
  for (let i = 0; i < 50; i++) {
    const a = i * 2.4;
    hills.push([
      Math.sin(a) * 380,
      -18,
      Math.cos(a) * 380,
      90 + rand() * 120,
      35 + rand() * 66,
      110,
      "#435942",
      a,
    ]);
  }
  const asphalt = "#515352",
    limestone = "#d7c9aa",
    brass = "#a8834c";
  stone.push([0, 0.02, 0, 9, 0.1, 440, asphalt]);
  for (let i = -30; i < 31; i++)
    stone.push([0, 0.08, i * 6, 0.1, 0.02, 2.4, "#fff2ba"]);
  for (const s of [-1, 1]) {
    stone.push(
      [s * 55, 0.8, 0, 0.35, 1.6, 128, limestone],
      [s * 30, 0.8, 64, 50, 1.6, 0.4, limestone],
      [s * 27.5, 0.8, -64, 55, 1.6, 0.4, limestone],
    );
    for (let j = 0; j < 7; j++) {
      const z = j * 18 - 54;
      stone.push([s * 4.7, 0.15, z, 0.44, 0.28, 12, limestone]);
      for (const dz of [-6, 6])
        stone.push([s * 29.5, 0.13, z + dz, 49, 0.22, 0.28, limestone]);
      for (let k = 1; k < 5; k++)
        stone.push([s * (5 + k * 10), 0.1, z, 0.14, 0.18, 12, limestone]);
      tree(s * 6, z - 3, 4 + rand() * 2);
      tree(s * 52, z, 5 + rand() * 3);
      stone.push(
        [s * 5, 2.5, z + 4, 0.1, 5, 0.1, "#38423f"],
        [s * 4.6, 5, z + 4, 1, 0.12, 0.25, brass],
      );
      lights.push([s * 4.35, 4.89, z + 4, 0.6, 0.12, 0.26, "white"]);
    }
    for (let i = 0; i < 4; i++) {
      const x = s * (5.6 + i * 1.2);
      stone.push([
        x,
        3 - i * 0.32,
        64,
        1,
        6 - i * 0.64,
        2.6,
        i % 2 ? brass : limestone,
      ]);
      lights.push([x, 2.4, 65.32, 0.08, 4, 0.06, "white"]);
    }
    for (let i = 0; i < 19; i++)
      crowns.push([s * (10 + i * 2.4), 0.5, 65.5, 1.55, 0.85, 1.2, "#486536"]);
  }
  for (let i = -3; i <= 3; i++)
    stone.push([0, 0.025, i * 18 - 9, 108, 0.1, 5.7, asphalt]);
  stone.push(
    [0, 6, 64, 16, 0.55, 3.8, limestone],
    [0, 6.45, 64, 17, 0.35, 4.4, brass],
  );
  for (let i = -11; i < 12; i++)
    stone.push([i * 0.65, 6.8, 64, 0.18, 0.45, 4.5, limestone]);
  for (let i = 0; i < 7; i++)
    tree(42 + rand() * 10, -58 + rand() * 8, 3 + rand() * 3);
  return { stone, crowns, trunks, lights, hills };
}

function Batch({
  parts,
  kind,
  night,
}: {
  parts: Part[];
  kind: string;
  night: boolean;
}) {
  const mesh = useRef<T.InstancedMesh>(null);
  const time = useRef({ value: 0 });
  useFrame(({ clock }) => {
    time.current.value = clock.elapsedTime;
  });
  useLayoutEffect(() => {
    const obj = new T.Object3D();
    parts.forEach(([x, y, z, w, h, d, c, a], i) => {
      obj.position.set(x, y, z);
      obj.rotation.y = a || 0;
      obj.scale.set(w, h, d);
      obj.updateMatrix();
      mesh.current!.setMatrixAt(i, obj.matrix);
      mesh.current!.setColorAt(i, new T.Color(c));
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
    mesh.current!.instanceColor!.needsUpdate = true;
    mesh.current!.computeBoundingSphere();
  }, [parts]);
  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, parts.length]}
      castShadow={kind !== "hills"}
      receiveShadow
    >
      {kind === "crowns" || kind === "hills" ? (
        <icosahedronGeometry
          args={[1, kind === "hills" || parts.length < 3300 ? 2 : 1]}
        />
      ) : kind === "trunks" ? (
        <cylinderGeometry args={[0.55, 1, 1, 6]} />
      ) : (
        <boxGeometry />
      )}
      <meshStandardMaterial
        roughness={0.89}
        emissive={night && kind === "lights" ? "#ffba66" : "black"}
        emissiveIntensity={4}
        customProgramCacheKey={() => kind}
        onBeforeCompile={(shader) => {
          if (kind !== "crowns") return;
          shader.uniforms.wind = time.current;
          shader.vertexShader =
            "uniform float wind;\n" +
            shader.vertexShader.replace(
              "#include <begin_vertex>",
              `
 #include <begin_vertex>
 transformed.x+=.036*sin(wind*1.4+instanceMatrix[3].x+position.y)*(position.y+1.);
 transformed*=1.+.17*sin(dot(position,vec3(13.,7.,24.))+instanceMatrix[3].z);`,
            );
        }}
      />
    </instancedMesh>
  );
}

export function Landscape({
  quality,
  night,
}: {
  quality: number;
  night: boolean;
}) {
  const parts = useMemo(() => layout(quality), [quality]);
  return (
    <>
      {Object.entries(parts).map(([kind, data]) => (
        <Batch key={kind} parts={data} kind={kind} night={night} />
      ))}
    </>
  );
}

export function Ground({
  plan,
  selected,
  pick,
  enabled,
}: {
  plan: boolean;
  selected: number;
  pick: (id: number) => void;
  enabled: boolean;
}) {
  const uniforms = useRef(
    useMemo(
      () => ({
        uTime: { value: 0 },
        uPlan: { value: 0 },
        choice: { value: new T.Vector2(999, 999) },
        hovered: { value: new T.Vector2(999, 999) },
      }),
      [],
    ),
  );
  useFrame(({ clock }, dt) => {
    uniforms.current.uTime.value = clock.elapsedTime;
    uniforms.current.uPlan.value = T.MathUtils.damp(
      uniforms.current.uPlan.value,
      +plan,
      4,
      dt,
    );
    const p = plots[selected - 1];
    uniforms.current.choice.value.set(p?.x ?? 999, p?.z ?? 999);
  });
  function hit(point: T.Vector3) {
    return plots.find(
      (p) => Math.abs(point.x - p.x) < 5 && Math.abs(point.z - p.z) < 6,
    );
  }
  return (
    <mesh
      rotation-x={-Math.PI / 2}
      receiveShadow
      onPointerMove={(e) => {
        const p = enabled && hit(e.point);
        uniforms.current.hovered.value.set(p ? p.x : 999, p ? p.z : 999);
      }}
      onPointerOut={() => uniforms.current.hovered.value.set(999, 999)}
      onClick={(e) => {
        const p = hit(e.point);
        if (enabled && p && e.delta < 6) pick(p.id);
      }}
    >
      <planeGeometry args={[1200, 1200]} />
      <meshStandardMaterial
        onBeforeCompile={(shader) => {
          Object.assign(shader.uniforms, uniforms.current);
          shader.fragmentShader =
            `
 uniform float uTime,uPlan;
 uniform vec2 choice,hovered;
 float hashLand(vec2 p){return fract(sin(dot(p,vec2(43.23,78.31)))*32768.);}
 float grain(vec2 p){
 vec2 i=floor(p), f=smoothstep(0.,1.,fract(p));
 return mix(mix(hashLand(i),hashLand(i+vec2(1,0)),f.x),mix(hashLand(i+vec2(0,1)),hashLand(i+1.),f.x),f.y);
 }
 ` +
            shader.fragmentShader.replace(
              "#include <color_fragment>",
              `
 vec2 p=vMapLand;
 float n=grain(p*.08)*.52+grain(p*.7)*.25+grain(p*4.)*.16+.07*grain(p*20.);
 vec3 turf=mix(vec3(.046,.105,.023),vec3(.51,.43,.17),n*n);
 float reveal=smoothstep(.0,.18,uPlan*1.18-clamp(.45+p.y*.005+n*.12,0.,1.));
 vec2 grid=abs(fract(p*.5)-.5);
 turf=mix(turf,vec3(.026,.14,.15)+.09*step(.46,max(grid.x,grid.y)),reveal);
 vec2 cell=vec2(sign(p.x)*10.*floor((abs(p.x)+5.)/10.),18.*floor(p.y/18.+.5));
 vec2 edge=vec2(5.,6.)-abs(p-cell);
 if(abs(cell.x)>=10.&&abs(cell.x)<=50.&&abs(cell.y)<=54.&&cell!=vec2(50.,-54.)&&min(edge.x,edge.y)>0.){
 bool isChosen=distance(cell,choice)<1.;
 if(isChosen||distance(cell,hovered)<1.) turf=mix(turf,vec3(1.,.65,.18),isChosen?.84:.45);
 else if(choice.x<100.) turf*=.65;
 if(min(edge.x,edge.y)<.35) turf+=vec3(1.,.83,.47)*(isChosen?1.6+.5*sin(uTime*3.):.32+reveal);
 }
 diffuseColor.rgb=turf;`,
            );
          shader.vertexShader =
            "varying vec2 vMapLand;\n" +
            shader.vertexShader.replace(
              "#include <begin_vertex>",
              "#include <begin_vertex>\nvMapLand=vec2(position.x,-position.y);",
            );
          shader.fragmentShader =
            "varying vec2 vMapLand;\n" + shader.fragmentShader;
        }}
      />
    </mesh>
  );
}
