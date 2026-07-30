"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/** Classic shield outline extruded into a metallic plate. */
function useShieldGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.0);
    s.bezierCurveTo(0.45, 1.0, 0.68, 0.95, 0.8, 0.85);
    s.bezierCurveTo(0.84, 0.3, 0.72, -0.4, 0, -1.05);
    s.bezierCurveTo(-0.72, -0.4, -0.84, 0.3, -0.8, 0.85);
    s.bezierCurveTo(-0.68, 0.95, -0.45, 1.0, 0, 1.0);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geo.center();
    return geo;
  }, []);
}

function LockEmblem() {
  return (
    <group position={[0, 0.08, 0.2]}>
      <mesh position={[0, 0.16, 0]}>
        <torusGeometry args={[0.15, 0.038, 14, 40, Math.PI]} />
        <meshStandardMaterial color="#9ff7ff" emissive="#00f0ff" emissiveIntensity={1.4} metalness={0.6} roughness={0.25} />
      </mesh>
      {/* body */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[0.4, 0.32, 0.1]} />
        <meshStandardMaterial color="#0b2440" emissive="#00f0ff" emissiveIntensity={0.85} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* keyhole */}
      <mesh position={[0, -0.04, 0.06]}>
        <cylinderGeometry args={[0.045, 0.045, 0.03, 20]} />
        <meshStandardMaterial color="#020617" emissive="#4f46e5" emissiveIntensity={0.4} metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.12, 0.06]}>
        <boxGeometry args={[0.05, 0.1, 0.03]} />
        <meshStandardMaterial color="#020617" emissive="#4f46e5" emissiveIntensity={0.4} metalness={0.4} roughness={0.6} />
      </mesh>
    </group>
  );
}

function HudRing({
  radius,
  tilt,
  speed,
  opacity,
  reverse = false,
}: {
  radius: number;
  tilt: number;
  speed: number;
  opacity: number;
  reverse?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += (reverse ? -1 : 1) * speed * delta;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 128]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={opacity} />
    </mesh>
  );
}

/** Glowing data-arc lines flowing behind the shield. */
function DataArcs() {
  const group = useRef<THREE.Group>(null);
  const arcs = useMemo(() => {
    const make = (r: number, start: number, span: number, color: string, opacity: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 60; i++) {
        const a = start + (span * i) / 60;
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, -0.8 - r * 0.12));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      return new THREE.Line(geo, mat);
    };
    return [
      make(2.1, 0.4, 1.6, "#00f0ff", 0.4),
      make(2.35, 2.6, 1.2, "#00f0ff", 0.28),
      make(2.6, 4.4, 1.9, "#4f46e5", 0.18),
    ];
  }, []);

  useFrame((state) => {
    if (group.current) group.current.rotation.z = state.clock.elapsedTime * 0.06;
  });

  return (
    <group ref={group}>
      {arcs.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function ShieldRig() {
  const rig = useRef<THREE.Group>(null);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const target = useRef({ x: 0, y: 0 });
  const shieldGeo = useShieldGeometry();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Interactive tilt: lean toward the cursor
    if (rig.current) {
      const g = rig.current;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target.current.x * 0.45, 4, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, target.current.y * 0.3, 4, delta);
    }
    // Light pulse every 4 seconds
    const phase = t % 4;
    const pulse = Math.exp(-Math.pow((phase - 0.5) * 3.2, 2));
    if (coreMat.current) coreMat.current.emissiveIntensity = 0.1 + pulse * 0.55;
    if (light.current) light.current.intensity = 14 + pulse * 42;
  });

  return (
    <group ref={rig}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh geometry={shieldGeo}>
          <meshStandardMaterial
            ref={coreMat}
            color="#0a1a33"
            metalness={0.9}
            roughness={0.26}
            emissive="#00f0ff"
            emissiveIntensity={0.1}
          />
        </mesh>
        <mesh geometry={shieldGeo} scale={1.012}>
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.14} />
        </mesh>
        <LockEmblem />
      </Float>

      <HudRing radius={1.4} tilt={1.35} speed={0.24} opacity={0.55} />
      <HudRing radius={1.68} tilt={1.15} speed={0.16} opacity={0.32} reverse />
      <HudRing radius={1.95} tilt={1.5} speed={0.1} opacity={0.18} />
      <DataArcs />
      <Sparkles count={70} scale={5.4} size={1.6} speed={0.35} color="#7ff9ff" opacity={0.6} />

      <ambientLight intensity={0.35} />
      <pointLight ref={light} position={[2.5, 2, 3.4]} intensity={14} color="#00f0ff" />
      <pointLight position={[-3, -1.5, 2.5]} intensity={10} color="#4f46e5" />
      <directionalLight position={[0, 3, 4]} intensity={0.7} color="#cfefff" />
    </group>
  );
}

export default function ShieldScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden
    >
      <ShieldRig />
    </Canvas>
  );
}
