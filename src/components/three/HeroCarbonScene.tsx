"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import type { Group } from "three";

function CharcoalBarrel({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh castShadow receiveShadow rotation={[0, 0, 0]}>
      <cylinderGeometry args={[0.48, 0.43, 1.28, 14, 3]} />
      <meshStandardMaterial color="#211d19" roughness={.94} metalness={.02} flatShading />
    </mesh>
    <mesh position={[0, .64, 0]} castShadow><cylinderGeometry args={[.43, .43, .08, 14]} /><meshStandardMaterial color="#332b23" roughness={.9} flatShading /></mesh>
    {[-.42, .42].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.46, .035, 8, 14]} /><meshStandardMaterial color="#6f351e" roughness={.7} /></mesh>)}
  </group>;
}

function CharcoalPieces() {
  const group = useRef<Group>(null);
  useFrame((_, delta) => { if (group.current) group.current.rotation.y += delta * 0.08; });
  return <Float speed={.8} rotationIntensity={.04} floatIntensity={.12}><group ref={group}>
    <CharcoalBarrel position={[-.62, .08, -.12]} scale={.92} />
    <CharcoalBarrel position={[.62, .08, -.12]} scale={.92} />
    <CharcoalBarrel position={[0, -.12, .5]} scale={1.02} />
    <mesh position={[0,-.78,.15]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[1.55,32]} /><meshBasicMaterial color="#2f5d46" transparent opacity={.08} /></mesh>
  </group></Float>;
}
function Sparks() { const ref=useRef<Group>(null); useFrame((_,d)=>{if(ref.current) ref.current.position.y=(ref.current.position.y+d*.025)%1.1}); return <group ref={ref}>{[[-1.3,.2,0],[1.25,.4,.1],[-1.05,.8,0],[1.05,1.1,0],[.2,1.35,0]].map((p,i)=><mesh key={i} position={p as [number,number,number]}><sphereGeometry args={[.025,8,8]} /><meshBasicMaterial color="#b4481a" transparent opacity={.6}/></mesh>)}</group>; }
function Ember() { const ref=useRef<any>(null); useFrame((_,d)=>{if(ref.current) ref.current.scale.y=1+Math.sin(Date.now()*.004)*.08}); return <mesh ref={ref} position={[0,-.45,.25]} scale={[.28,.7,.18]}><sphereGeometry args={[1,12,8]} /><meshBasicMaterial color="#e86b2e" transparent opacity={.12}/></mesh>; }
export default function HeroCarbonScene() { return <Canvas dpr={[1,1.5]} camera={{position:[0,.25,4],fov:38}} gl={{antialias:true,alpha:true,powerPreference:"low-power"}} shadows className="h-full w-full"><ambientLight intensity={.65} color="#fff8ee"/><directionalLight position={[3,4,3]} intensity={2.8} color="#fff2df" castShadow/><pointLight position={[0,-.8,1.8]} intensity={3.8} distance={4} color="#e86b2e"/><pointLight position={[-2,1,1]} intensity={1.5} distance={4} color="#b4481a"/><Ember/><CharcoalPieces/><Sparks/><OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI*.3} maxPolarAngle={Math.PI*.7}/></Canvas>; }
