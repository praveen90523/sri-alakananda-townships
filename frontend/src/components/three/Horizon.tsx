import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import * as T from "three";
export function Horizon() {
  const uniforms = useMemo(() => ({ horizon: { value: new T.Color() } }), []);
  useFrame(({ scene }) => {
    if (scene.fog) uniforms.horizon.value.copy(scene.fog.color);
  });
  return (
    <mesh>
      <sphereGeometry args={[700, 32, 16]} />
      <shaderMaterial
        side={T.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying vec3 direction;
void main(){direction=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`}
        fragmentShader={`varying vec3 direction;
uniform vec3 horizon;
void main(){
float h=smoothstep(0.,.7,normalize(direction).y);
vec3 zenith=mix(vec3(.001,.003,.014),vec3(.055,.23,.52),smoothstep(.07,.8,horizon.b));
gl_FragColor=vec4(mix(horizon,zenith,h),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}
      />
    </mesh>
  );
}
