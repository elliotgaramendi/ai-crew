"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useSyncExternalStore } from "react";
import type { Group, Points } from "three";
import { AdditiveBlending } from "three";

import {
  connectionPairs,
  heroSceneColors,
  heroWorld,
  hubNodeIndexes,
  nodePositions,
} from "@/components/sections/hero/hero-neural-scene.config";

export function HeroNeuralScene() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <div className="h-full w-full" data-testid="hero-neural-scene">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.5]}
        fallback={<HeroSceneFallback />}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.9} />
        <pointLight
          color={heroSceneColors.keyLight}
          intensity={9}
          position={[-3, 3, 4]}
        />
        <pointLight
          color={heroSceneColors.fillLight}
          intensity={6}
          position={[3, -2, 3]}
        />
        <SceneRig isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

function SceneRig({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<Group>(null);
  const elapsedRef = useRef(0);

  useFrame(({ pointer }, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    elapsedRef.current += delta;
    groupRef.current.rotation.y = elapsedRef.current * 0.08 + pointer.x * 0.12;
    groupRef.current.rotation.x = pointer.y * 0.08;
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.9 : 1}>
      <ParticleField count={isMobile ? 72 : 132} reducedMotion={reducedMotion} />
      <NeuralSphere />
      <OrbitalTorus />
      <OrbitingMoon reducedMotion={reducedMotion} />
      <NeuralNetwork isMobile={isMobile} />
    </group>
  );
}

function NeuralSphere() {
  return (
    <mesh position={heroWorld.position} rotation={heroWorld.rotation}>
      <sphereGeometry args={[heroWorld.radius, 32, 32]} />
      <meshBasicMaterial
        color={heroSceneColors.sphere}
        opacity={0.25}
        transparent
        wireframe
      />
    </mesh>
  );
}

function OrbitalTorus() {
  return (
    <mesh position={heroWorld.position} rotation={[1.34, 0.12, 0.4]}>
      <torusGeometry args={[heroWorld.orbitRadius, 0.012, 12, 96]} />
      <meshBasicMaterial
        color={heroSceneColors.torus}
        opacity={0.46}
        transparent
      />
    </mesh>
  );
}

function OrbitingMoon({ reducedMotion }: { reducedMotion: boolean }) {
  const moonOrbitRef = useRef<Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!moonOrbitRef.current || reducedMotion) {
      return;
    }

    elapsedRef.current += delta;
    moonOrbitRef.current.rotation.z = elapsedRef.current * 0.34;
    moonOrbitRef.current.rotation.y = elapsedRef.current * 0.18;
  });

  return (
    <group
      position={heroWorld.position}
      ref={moonOrbitRef}
      rotation={[1.34, 0.12, 0.4]}
    >
      <mesh position={[heroWorld.orbitRadius, 0, 0.18]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color={heroSceneColors.moon} />
      </mesh>
      <mesh position={[heroWorld.orbitRadius, 0, 0.18]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial
          color={heroSceneColors.moonAccent}
          opacity={0.14}
          transparent
        />
      </mesh>
    </group>
  );
}

function NeuralNetwork({ isMobile }: { isMobile: boolean }) {
  const linePositions = useMemo(() => {
    const points = connectionPairs.flatMap(([from, to]) => [
      ...nodePositions[from],
      ...nodePositions[to],
    ]);

    return new Float32Array(points);
  }, []);

  return (
    <group
      position={isMobile ? [-0.2, 0, 0] : [0.42, 0.05, 0]}
      rotation={[0.04, -0.24, 0.02]}
      scale={isMobile ? 0.68 : 0.84}
    >
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            args={[linePositions, 3]}
            attach="attributes-position"
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={heroSceneColors.networkLine}
          opacity={0.5}
          transparent
        />
      </lineSegments>

      {nodePositions.map((position, index) => (
        <mesh key={`${position.join("-")}-${index}`} position={position}>
          <sphereGeometry args={[hubNodeIndexes.has(index) ? 0.11 : 0.074, 16, 16]} />
          <meshBasicMaterial
            color={
              hubNodeIndexes.has(index)
                ? heroSceneColors.nodeHub
                : heroSceneColors.node
            }
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<Points>(null);
  const elapsedRef = useRef(0);
  const positions = useMemo(() => {
    const particles = Array.from({ length: count }, (_, index) => {
      // Golden-angle distribution keeps particles organic without random layout shifts.
      const angle = index * 2.399963229728653;
      const radius = 1.2 + (index % 18) * 0.18;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.52;
      const z = ((index % 9) - 4) * 0.18;

      return [x, y, z];
    }).flat();

    return new Float32Array(particles);
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) {
      return;
    }

    elapsedRef.current += delta;
    pointsRef.current.rotation.z = elapsedRef.current * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial
        blending={AdditiveBlending}
        color={heroSceneColors.particle}
        opacity={0.38}
        size={0.02}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function HeroSceneFallback() {
  return (
    <div className="h-full w-full bg-[radial-gradient(circle_at_35%_50%,color-mix(in_oklch,var(--brand)_18%,transparent),transparent_34%),radial-gradient(circle_at_70%_50%,color-mix(in_oklch,var(--brand-2)_14%,transparent),transparent_30%)]" />
  );
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener("change", onStoreChange);

      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
