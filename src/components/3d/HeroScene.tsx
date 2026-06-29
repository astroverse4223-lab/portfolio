"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { HolographicCrystal } from "./HolographicCrystal";
import { ParticleField } from "./ParticleField";
import * as THREE from "three";

interface CameraRigProps {
  mouseX: number;
  mouseY: number;
}

function CameraRig({ mouseX, mouseY }: CameraRigProps) {
  const { camera } = useThree();
  const targetX = useRef(0);
  const targetY = useRef(0);

  useFrame(() => {
    targetX.current += (mouseX * 1.5 - targetX.current) * 0.04;
    targetY.current += (mouseY * 1.0 - targetY.current) * 0.04;

    camera.position.x = targetX.current;
    camera.position.y = targetY.current;
    camera.lookAt(new THREE.Vector3(0, 0, 0));
  });

  return null;
}

interface HeroSceneProps {
  mouseX: number;
  mouseY: number;
}

function SceneContent({ mouseX, mouseY }: HeroSceneProps) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} color="#a855f7" />

      <Stars
        radius={120}
        depth={60}
        count={6000}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      <ParticleField count={1500} color="#00d4ff" size={0.015} spread={60} />
      <ParticleField count={800} color="#a855f7" size={0.02} spread={40} />

      <HolographicCrystal />

      <CameraRig mouseX={mouseX} mouseY={mouseY} />

      <EffectComposer>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.8}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}

export default function HeroScene({ mouseX, mouseY }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 500 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.2;
      }}
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <SceneContent mouseX={mouseX} mouseY={mouseY} />
      </Suspense>
    </Canvas>
  );
}
