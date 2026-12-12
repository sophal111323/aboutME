"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import type * as THREE from "three";

function GlassCrystal() {
  const coreRef = React.useRef<THREE.Mesh>(null);
  const ringRef = React.useRef<THREE.Mesh>(null);
  const outerRingRef = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.18 + state.pointer.y * 0.25;
      coreRef.current.rotation.z = state.pointer.x * -0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.22;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.08;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.14;
      outerRingRef.current.rotation.x = -Math.PI / 4;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
      <group>
        {/* Inner glowing purple core */}
        <mesh scale={0.78}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#7C3AED"
            emissive="#9333EA"
            emissiveIntensity={1.1}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>

        {/* Outer translucent glass icosahedron */}
        <mesh ref={coreRef} scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            thickness={0.65}
            roughness={0.14}
            transmission={0.92}
            ior={1.35}
            chromaticAberration={0.04}
            anisotropy={0.15}
            color="#DDD6FE"
          />
        </mesh>

        {/* Orbital pastel torus ring */}
        <mesh ref={ringRef} scale={2.05}>
          <torusGeometry args={[1, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#C4B5FD"
            emissive="#7C3AED"
            emissiveIntensity={0.65}
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>

        {/* Secondary delicate outer wireframe ring */}
        <mesh ref={outerRingRef} scale={2.4}>
          <torusGeometry args={[1, 0.01, 12, 64]} />
          <meshStandardMaterial
            color="#DDD6FE"
            transparent
            opacity={0.45}
            roughness={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCrystalScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} color="#DDD6FE" />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F8FAFC" />
      <pointLight position={[-4, -3, 3]} intensity={2.2} color="#9333EA" />
      <pointLight position={[3, 4, -2]} intensity={1.5} color="#C4B5FD" />
      <GlassCrystal />
      <Sparkles
        count={36}
        scale={5.5}
        size={1.8}
        speed={0.35}
        opacity={0.5}
        color="#C4B5FD"
      />
    </Canvas>
  );
}
