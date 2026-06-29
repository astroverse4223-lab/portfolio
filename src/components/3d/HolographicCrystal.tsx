"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Torus } from "@react-three/drei";
import * as THREE from "three";

export function HolographicCrystal() {
  const crystalRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.25;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.x = t * 0.3;
      crystalRef.current.rotation.z = Math.sin(t * 0.4) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.4;
      innerRef.current.rotation.x = t * 0.2;
      const scale = 1 + Math.sin(t * 1.5) * 0.05;
      innerRef.current.scale.setScalar(scale);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.7;
      ring1Ref.current.rotation.z = t * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.5;
      ring2Ref.current.rotation.y = t * 0.8;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.3;
      ring3Ref.current.rotation.z = t * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer crystal */}
      <mesh ref={crystalRef}>
        <octahedronGeometry args={[1.8, 0]} />
        <MeshDistortMaterial
          color="#00aaff"
          emissive="#0066cc"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.05}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.6}
          wireframe={false}
        />
      </mesh>

      {/* Inner glowing core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.5}
          transparent
          opacity={0.9}
          roughness={0}
          metalness={1}
        />
      </mesh>

      {/* Orbital ring 1 - cyan */}
      <Torus ref={ring1Ref} args={[2.8, 0.04, 16, 200]}>
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.7} />
      </Torus>

      {/* Orbital ring 2 - purple */}
      <Torus ref={ring2Ref} args={[2.3, 0.03, 16, 200]} rotation={[Math.PI / 3, 0, 0]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </Torus>

      {/* Orbital ring 3 - blue */}
      <Torus ref={ring3Ref} args={[3.2, 0.025, 16, 200]} rotation={[0, Math.PI / 4, Math.PI / 3]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
      </Torus>

      {/* Core lights */}
      <pointLight color="#00d4ff" intensity={3} distance={8} />
      <pointLight color="#a855f7" intensity={1.5} distance={6} position={[2, 1, 0]} />
      <pointLight color="#3b82f6" intensity={1.5} distance={6} position={[-2, -1, 0]} />
    </group>
  );
}
