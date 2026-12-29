"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import Link from "next/link";
import layout from "./layout.json";
import "./viewer.css";

const views = ["Aerial introduction","Highway approach","Entrance","Residential plots","Master plan","Free explore","Panoramic finale"];
const shots = [
 [340,360,530,0,0,0],[570,85,420,320,0,240],[180,46,270,60,0,60],[110,100,140,-55,0,-55],[0,550,1,0,0,0],[300,220,330,0,0,0],[-370,290,380,0,0,0]
];
const plan="/highway/master-plan.webp";
function point(x:number,y:number,h=0){return new T.Vector3((x-815)*.55,h,(y-505)*.55)}
function polygon(points:number[][]){
 const shape=new T.Shape();points.forEach(([x,y],i)=>{const p=point(x,y);if(i)shape.lineTo(p.x,-p.z);else shape.moveTo(p.x,-p.z)});shape.closePath();
 return new T.ShapeGeometry(shape).rotateX(-Math.PI/2);
}
export default function HighwayViewer(){
 const mount=useRef<HTMLDivElement>(null);
 const [view,setView]=useState(0),[light,setLight]=useState(0),[plot,setPlot]=useState<number|null>(null),[tour,setTour]=useState(false),[ready,setReady]=useState(false),[fallback,setFallback]=useState(false);
 const [quality,setQuality]=useState("Balanced");
 const actions=useRef({move:(_i:number)=>{},lighting:(_i:number)=>{},zoom:(_factor:number)=>{},quality:(_name:string)=>{}});
 function go(i:number){setView(i);actions.current.move(i)}
 useEffect(()=>{if(!tour)return;const timer=setInterval(()=>setView(v=>{const next=v===4?6:(v+1)%7;actions.current.move(next);return next}),5500);return()=>clearInterval(timer)},[tour]);
 useEffect(()=>{
 const host=mount.current;if(!host||fallback)return;
 let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}catch{setFallback(true);return}
 host.appendChild(renderer.domElement);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(43,1,.3,4200),controls=new OrbitControls(cam,renderer.domElement);
 controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.475;controls.minDistance=18;controls.maxDistance=950;
 scene.background=new T.Color("#adc6d2");scene.fog=new T.FogExp2("#b9c6bc",.0011);
 const sun=new T.DirectionalLight("#fff0d2",3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-470,right:470,top:470,bottom:-470,far:1800});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.12;scene.add(sun);
 const sky=new T.HemisphereLight("#d3e6f8","#746549",2);scene.add(sky);
 const textures:T.Texture[]=[];
 let seed=418;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function material(color:string,grain=0){const m=new T.MeshStandardMaterial({color,roughness:.93});if(grain){const bytes=new Uint8Array(128*128*4);for(let i=0;i<bytes.length;i+=4){const v=255-rand()*grain;bytes[i]=bytes[i+1]=bytes[i+2]=v;bytes[i+3]=255}const t=new T.DataTexture(bytes,128,128);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipMapLinearFilter;t.generateMipmaps=true;t.repeat.set(.07,.07);t.needsUpdate=true;m.map=t;m.bumpMap=t;m.bumpScale=.15;textures.push(t)}return m}
 const earth=material("#957653",73),grass=material("#7c8a53",85),road=material("#505150",60),soil=material("#b6a075",80),curb=material("#d5c7af");
 function surface(points:number[][],m:T.Material,h:number){const mesh=new T.Mesh(polygon(points),m);mesh.position.y=h;mesh.receiveShadow=true;scene.add(mesh);return mesh}
 surface([[0,-2500],[3200,-2500],[3200,3500],[-2500,3500],[-2500,-2500]],earth,-.2);surface(layout.land,grass,0);layout.roads.forEach(r=>surface(r,road,.12));
 const selectable:T.Mesh[]=[],lines:T.Vector3[]=[];const positions=new Map<number,T.Vector3>();
 for(const p of layout.parcels){const m=surface(p.points,soil,.20);m.userData.id=p.id;selectable.push(m);const center=new T.Vector3();p.points.forEach(([x,y],i)=>{const a=point(x,y,.32);center.add(a);const b=p.points[(i+1)%p.points.length];lines.push(a,point(b[0],b[1],.32))});positions.set(p.id,center.divideScalar(p.points.length))}
 scene.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:"#e1d5b4"})));
 function box(x:number,y:number,w:number,h:number,d:number,m:T.Material){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.copy(point(x,y,h/2+.16));o.castShadow=o.receiveShadow=true;scene.add(o);return o}
 // Highway median, lane dashes and illustrative gateway at the internal approach.
 box(1370,782,3,1,267,grass);for(const x of [1338,1401])for(let y=550;y<1010;y+=25)box(x,y,.35,.03,5,curb);
 for(const x of [880,917])box(x,789,2.2,8,3,curb);box(898.5,789,22.5,1.5,3,curb).position.y=8;
 const trunks:T.Matrix4[]=[],crowns:T.Matrix4[]=[],dummy=new T.Object3D();
 function tree(x:number,y:number){const base=point(x,y);const h=4+rand()*3;dummy.position.copy(base);dummy.position.y=h*.4;dummy.scale.set(.45,h*.8,.45);dummy.updateMatrix();trunks.push(dummy.matrix.clone());for(let i=0;i<5;i++){dummy.position.set(base.x+(rand()-.5)*3,h+rand()*2,base.z+(rand()-.5)*3);const r=1.5+rand()*1.8;dummy.scale.set(r,r*.85,r);dummy.rotation.y=rand()*6;dummy.updateMatrix();crowns.push(dummy.matrix.clone())}}
 for(let x=318;x<1240;x+=16)tree(x,147+15*Math.cos(x*.008)-(x>840?(x-840)*.11:0));for(let x=320;x<875;x+=17)tree(x,451+(x-320)*.625);
 function instances(g:T.BufferGeometry,m:T.Material,list:T.Matrix4[]){const mesh=new T.InstancedMesh(g,m,list.length);list.forEach((v,i)=>mesh.setMatrixAt(i,v));mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)}
 instances(new T.CylinderGeometry(.75,1,1,6),material("#65513a"),trunks);instances(new T.IcosahedronGeometry(1,2),material("#526e41",85),crowns);
 const lamps= new T.MeshStandardMaterial({color:"#f0dbb1",emissive:"#ffbe71",emissiveIntensity:0});
 for(const y of [250,390,540])for(let x=345;x<1230;x+=120){box(x,y,0.32,5,.32,road);box(x,y,1.4,.35,.7,lamps).position.y=5.25}
 const gold=material("#d1a458");let selected:T.Mesh|undefined;
 const ray=new T.Raycaster(),pointer=new T.Vector2();let downX=0,downY=0;
 const canvas=renderer.domElement;
 function down(e:PointerEvent){downX=e.clientX;downY=e.clientY}
 function up(e:PointerEvent){if(Math.hypot(e.clientX-downX,e.clientY-downY)>6)return;const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pointer,cam);const hit=ray.intersectObjects(selectable)[0];if(hit){if(selected)selected.material=soil;selected=hit.object as T.Mesh;selected.material=gold;setPlot(selected.userData.id)}}
 let travel=true,lighting=0;const eye=new T.Vector3(),target=new T.Vector3();const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function move(i:number){travel=i!==5;eye.fromArray(shots[i]);target.fromArray(shots[i],3);if(reduced&&travel){cam.position.copy(eye);controls.target.copy(target)}}
 function manual(){travel=false;setTour(false);setView(5)}
 controls.addEventListener("start",manual);canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointerup",up);
 function lost(e:Event){e.preventDefault();setFallback(true)}canvas.addEventListener("webglcontextlost",lost);
 function resize(){if(!host)return;cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)}
 const observer=new ResizeObserver(resize);observer.observe(host);resize();
 function applyQuality(q:string){renderer.setPixelRatio(Math.min(devicePixelRatio,({Mobile:1,Balanced:1.25,High:1.6,Ultra:2}[q]??1)));renderer.shadowMap.enabled=q!=="Mobile";resize()}
 const preset=innerWidth<700?"Mobile":"Balanced";applyQuality(preset);setQuality(preset);
 actions.current={move,lighting:i=>{lighting=i},zoom:f=>{travel=false;cam.position.sub(controls.target).multiplyScalar(f).add(controls.target)},quality:applyQuality};
 cam.position.set(430,430,700);move(0);const colors=["#b5cad3","#d5ad8b","#172c48"].map(c=>new T.Color(c));const sunlight=["#fff2d9","#ffc081","#b6cbff"].map(c=>new T.Color(c));
 let previous=performance.now();renderer.setAnimationLoop(()=>{const now=performance.now(),k=1-Math.exp(-Math.min(.1,(now-previous)/1000)*2);previous=now;if(travel){cam.position.lerp(eye,k);controls.target.lerp(target,k)}controls.target.clamp(new T.Vector3(-330,0,-250),new T.Vector3(340,0,290));controls.update();(scene.background as T.Color).lerp(colors[lighting],k);scene.fog!.color.copy(scene.background as T.Color);sun.color.lerp(sunlight[lighting],k);sun.position.lerp(new T.Vector3(-300,[560,130,310][lighting],-230),k);sun.intensity+=([3,2.6,.45][lighting]-sun.intensity)*k;sky.intensity+=([2,1.5,.45][lighting]-sky.intensity)*k;lamps.emissiveIntensity+=((lighting===2?5:0)-lamps.emissiveIntensity)*k;renderer.render(scene,cam)});setReady(true);
 return()=>{renderer.setAnimationLoop(null);observer.disconnect();canvas.removeEventListener("webglcontextlost",lost);canvas.removeEventListener("pointerdown",down);canvas.removeEventListener("pointerup",up);controls.dispose();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments){o.geometry.dispose();if(!Array.isArray(o.material))o.material.dispose();if(o instanceof T.InstancedMesh)o.dispose()}});gold.dispose();textures.forEach(t=>t.dispose());sun.shadow.dispose();renderer.dispose();canvas.remove()};
 },[fallback]);
 const root=useRef<HTMLElement>(null);
 return <main className="hc" ref={root}><div className="hc-stage" ref={mount}/>{(!ready||fallback)&&<div className="hc-poster" style={{backgroundImage:`url(${plan})`}}/>}
 <div className="hc-title"><small>Tallapalem · Anakapalli</small><h1>Alakananda Highway City</h1><p>{fallback?"Client layout plan":ready?"Conceptual 3D visualization · brochure-based layout":"Loading the layout…"}</p></div>
 <div className="hc-exit"><Link href="/projects/anakapalli/highway-city">Exit experience</Link></div>
 <div className="hc-tools">{!fallback&&<><label>Camera<select value={view} onChange={e=>{setTour(false);go(+e.target.value)}}>{views.map((v,i)=><option key={v} value={i}>{v}</option>)}</select></label>
 <button aria-pressed={tour} onClick={()=>{setTour(!tour);if(!tour)go(0)}}>{tour?"Pause tour":"Cinematic tour"}</button>
 <label>Lighting<select value={light} onChange={e=>{setLight(+e.target.value);actions.current.lighting(+e.target.value)}}>{["Day","Golden hour","Night"].map((v,i)=><option value={i} key={v}>{v}</option>)}</select></label>
 <label>Quality<select value={quality} onChange={e=>{setQuality(e.target.value);actions.current.quality(e.target.value)}}>{["Mobile","Balanced","High","Ultra"].map(v=><option key={v}>{v}</option>)}</select></label>
 <button aria-label="Zoom in" onClick={()=>actions.current.zoom(.8)}>＋</button><button aria-label="Zoom out" onClick={()=>actions.current.zoom(1.25)}>−</button><button onClick={()=>{setTour(false);go(0)}}>Reset camera</button></>}
 <a href={plan} target="_blank" rel="noreferrer">Numbered plan ↗</a><button onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void root.current?.requestFullscreen?.().catch(()=>{})}}>Fullscreen</button>
 <Link href="/contact#site-visit">Book a site visit</Link></div>
 {plot&&<aside className="hc-selection"><button onClick={()=>setPlot(null)} aria-label="Close plot information">×</button><h2>Plot {plot}</h2><Link href="/contact#site-visit">Enquire about this plot ↗</Link></aside>}
 </main>
}
