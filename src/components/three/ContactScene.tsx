"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function CyberLock() {
  const group = useRef<THREE.Group>(null);
  const grid = useRef<THREE.PolarGridHelper>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pulseLight = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointer = state.pointer;
    if (group.current) {
      group.current.rotation.y += delta * 0.35;
      // mouse-parallax tilt
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        pointer.y * -0.35,
        4,
        delta,
      );
      group.current.rotation.z = THREE.MathUtils.damp(
        group.current.rotation.z,
        pointer.x * 0.18,
        4,
        delta,
      );
    }
    if (grid.current) grid.current.rotation.y = t * 0.12;
    const phase = t % 4;
    const pulse = Math.exp(-Math.pow((phase - 0.5) * 3.2, 2));
    if (matRef.current) matRef.current.emissiveIntensity = 0.5 + pulse * 0.9;
    if (pulseLight.current) pulseLight.current.intensity = 10 + pulse * 34;
  });

  return (
    <>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.9}>
        <group ref={group}>
          <mesh position={[0, 0.62, 0]}>
            <torusGeometry args={[0.42, 0.09, 16, 48, Math.PI]} />
            <meshStandardMaterial color="#8ff5ff" emissive="#00f0ff" emissiveIntensity={1.1} metalness={0.75} roughness={0.22} />
          </mesh>
          {/* body */}
          <mesh>
            <boxGeometry args={[1.15, 0.95, 0.42]} />
            <meshStandardMaterial
              ref={matRef}
              color="#0a1a33"
              emissive="#00f0ff"
              emissiveIntensity={0.5}
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>
          <mesh scale={1.02}>
            <boxGeometry args={[1.15, 0.95, 0.42]} />
            <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.16} />
          </mesh>
          {/* keyhole */}
          <mesh position={[0, 0.1, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 0.08, 24]} />
            <meshStandardMaterial color="#020617" emissive="#4f46e5" emissiveIntensity={0.9} metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.1, 0.23]}>
            <boxGeometry args={[0.12, 0.24, 0.08]} />
            <meshStandardMaterial color="#020617" emissive="#4f46e5" emissiveIntensity={0.9} metalness={0.4} roughness={0.5} />
          </mesh>
        </group>
      </Float>

      {/* rotating wireframe grid */}
      <polarGridHelper
        ref={grid}
        args={[3.4, 12, 6, 48, new THREE.Color("#00f0ff"), new THREE.Color("#4f46e5")]}
        position={[0, -1.6, 0]}
      >
        <meshBasicMaterial attach="material" color="#00f0ff" transparent opacity={0.18} wireframe />
      </polarGridHelper>

      <Sparkles count={90} scale={6} size={1.8} speed={0.4} color="#7ff9ff" opacity={0.65} />

      <ambientLight intensity={0.35} />
      <pointLight ref={pulseLight} position={[2.4, 2, 3]} intensity={10} color="#00f0ff" />
      <pointLight position={[-2.6, -1, 2.4]} intensity={9} color="#4f46e5" />
    </>
  );
}

export default function ContactScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.35, 4.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden
    >
      <CyberLock />
    </Canvas>
  );
}
