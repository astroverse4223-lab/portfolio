"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import type { Skill } from "@/lib/types";

interface SkillSphereProps {
  skill: Skill;
  position: [number, number, number];
}

function SkillSphere({ skill, position }: SkillSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const targetScale = useRef(1);

  useFrame(() => {
    if (!meshRef.current) return;
    targetScale.current = hovered ? 1.4 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale.current, targetScale.current, targetScale.current),
      0.1
    );
  });

  const color = new THREE.Color(skill.color);

  return (
    <Float speed={1.5 + Math.random()} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[0.5, 32, 32]}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <MeshDistortMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={hovered ? 0.8 : 0.3}
            metalness={0.8}
            roughness={0.1}
            distort={hovered ? 0.4 : 0.15}
            speed={2}
            transparent
            opacity={hovered ? 0.95 : 0.7}
          />
        </Sphere>

        {/* Skill name */}
        <Text
          position={[0, -0.75, 0]}
          fontSize={0.22}
          color={hovered ? skill.color : "#94a3b8"}
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Bold.woff"
        >
          {skill.name}
        </Text>

        {/* Level ring */}
        {hovered && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
            <torusGeometry args={[0.65, 0.04, 16, 100, (skill.level / 100) * Math.PI * 2]} />
            <meshBasicMaterial color={skill.color} />
          </mesh>
        )}

        {/* Point light on hover */}
        {hovered && (
          <pointLight color={skill.color} intensity={2} distance={3} />
        )}
      </group>
    </Float>
  );
}

interface SkillsSceneProps {
  skills: Skill[];
}

function SkillsContent({ skills }: SkillsSceneProps) {
  // Arrange spheres in a 3D cloud
  const positions = skills.map((_, i): [number, number, number] => {
    const phi = Math.acos(-1 + (2 * i) / skills.length);
    const theta = Math.sqrt(skills.length * Math.PI) * phi;
    const r = 5.5;
    return [
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi),
    ];
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#00d4ff" />

      {skills.map((skill, i) => (
        <SkillSphere key={skill.name} skill={skill} position={positions[i]} />
      ))}

      <EffectComposer>
        <Bloom intensity={0.8} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
      </EffectComposer>
    </>
  );
}

export default function SkillsScene({ skills }: SkillsSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <SkillsContent skills={skills} />
      </Suspense>
    </Canvas>
  );
}
