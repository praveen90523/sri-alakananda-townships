import * as T from "three";
export function prepare(
  source: T.Group,
  details: T.Group,
  grain: T.Texture,
  variation: T.Texture,
) {
  const scene = source.clone(true),
    plots: T.Mesh[] = [],
    windows = new Map<T.MeshStandardMaterial, T.MeshStandardMaterial>(),
    bounds = new T.Box3(),
    palms = new Map<T.Material, T.Mesh[]>();
  const additions = details.clone(true);
  additions.children
    .filter((o) => /^(Plot|Decorative)/.test(o.name))
    .forEach((o) => additions.remove(o));
  scene.add(additions);
  const materials = new Map<T.Material, T.MeshStandardMaterial>();
  const geometries = new Set<T.BufferGeometry>();
  for (const map of [grain, variation]) {
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.anisotropy = 4;
  }
  scene.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    if (/^Plot_|^WEB_Asphalt/.test(o.name)) bounds.expandByObject(o);
    if (o.name.startsWith("Plot_")) plots.push(o);
    const original = o.material;
    const name = original.name;
    const mat = materials.get(original) || original.clone();
    materials.set(original, mat);
    o.material = mat;
    if (/Canopy/.test(name)) {
      mat.transparent = false;
      mat.alphaTest = 0.48;
      mat.side = T.DoubleSide;
    }
    if (/Green|Forest|Vegetation|Grass|Palm Leaf/.test(name)) {
      mat.color.copy(original.color).multiply(new T.Color("#b1b88c"));
      mat.roughness = 0.95;
    }
    if (/Window|Glass/.test(name)) {
      mat.color.set("#36515b");
      mat.roughness = 0.16;
      mat.metalness = 0.19;
      mat.envMapIntensity = 2.15;
    }
    if (
      /Asphalt|asphalt|Grass\.|Mountain|Plot|Stone|Teak|Concrete|Ivory Walls|Bark|plinth/.test(
        name,
      )
    ) {
      const g = (o.geometry = o.geometry.clone());
      geometries.add(g);
      const { position: v, normal: n } = g.attributes;
      const uv = new Float32Array(v.count * 2);
      const scale = /Mountain|Grass/.test(name)
        ? 19
        : /Plot/.test(name)
          ? 8
          : /sphalt/.test(name)
            ? 5
            : 2;
      for (let i = 0; i < v.count; i++) {
        const x = v.getX(i) * o.scale.x,
          y = v.getY(i) * o.scale.y,
          z = v.getZ(i) * o.scale.z;
        uv[i * 2] = (Math.abs(n.getX(i)) > 0.6 ? z : x) / scale;
        uv[i * 2 + 1] = (Math.abs(n.getY(i)) > 0.6 ? z : y) / scale;
      }
      g.setAttribute("uv", new T.BufferAttribute(uv, 2));
      mat.normalMap = grain;
      mat.normalScale.setScalar(
        /Walls/.test(name) ? 0.09 : /sphalt/.test(name) ? 0.44 : 0.27,
      );
      mat.roughnessMap = variation;
      mat.roughness = 1;
      mat.map = variation;
      if (/Grass|Mountain|Plot|sphalt/.test(name)) {
        // Mix two rotated texture scales to break up repeats across long surfaces.
        mat.onBeforeCompile = (
          shader: T.WebGLProgramParametersWithUniforms,
        ) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <map_fragment>",
            `
            #include <map_fragment>
            vec2 broadUV = mat2(.29,.21,-.21,.29)*vMapUv;
            float patchValue=texture2D(map,broadUV).g-.75;
            diffuseColor.rgb*=vec3(1.)+patchValue*vec3(.58,.42,.31);
          `,
          );
        };
      }
      if (/sphalt/.test(name)) mat.color.set("#565754");
      if (/Grass|Mountain/.test(name))
        mat.color.set(/Mountain/.test(name) ? "#617657" : "#879056");
      if (/Plot/.test(name)) mat.color.set("#bea87e");
    }
    if (
      /Window|LED|Headlight|Architectural Glass|Taillight|Aero Connect Sign/i.test(
        o.material.name,
      )
    ) {
      const mat = o.material;
      windows.set(o.material, mat);
      o.material = mat;
    }
    if (o.parent?.name.startsWith("Palm_Leaf")) {
      const group = palms.get(o.material) || [];
      group.push(o);
      palms.set(o.material, group);
    }
    o.receiveShadow = true;
    o.castShadow = !/Grass|Mountain/.test(o.name);
  });
  plots.sort(
    (a, b) => a.position.x - b.position.x || b.position.z - a.position.z,
  );
  const batches = Array.from(palms, ([material, items]) => {
    const batch = new T.BatchedMesh(
      items.length,
      items.reduce((n, o) => n + o.geometry.attributes.position.count, 0),
      items.reduce((n, o) => n + o.geometry.index!.count, 0),
      material,
    );
    batch.frustumCulled = false;
    batch.perObjectFrustumCulled = false;
    batch.sortObjects = false;
    batch.castShadow = true;
    scene.add(batch);
    const ids = items.map((o) => {
      o.visible = false;
      return batch.addInstance(batch.addGeometry(o.geometry));
    });
    return { batch, items, ids };
  });
  function update() {
    scene.updateMatrixWorld();
    for (const { items, batch, ids } of batches)
      items.forEach((o, i) => batch.setMatrixAt(ids[i], o.matrixWorld));
  }
  return {
    dispose() {
      materials.forEach((m) => m.dispose());
      geometries.forEach((g) => g.dispose());
    },
    cleanup: 0,
    scene,
    plots,
    bounds,
    windows: [...windows.values()],
    update,
    batches,
  };
}
