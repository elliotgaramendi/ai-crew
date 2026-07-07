"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useSyncExternalStore } from "react";
import type { Group, Points } from "three";
import { AdditiveBlending } from "three";

const nodePositions = [
  [-2.7, 0.55, 0],
  [-2.05, 1.25, -0.35],
  [-1.95, -0.88, 0.2],
  [-1.05, 0.08, 0.1],
  [-0.15, 1.05, -0.2],
  [-0.05, -1.05, 0.28],
  [0.78, 0.18, 0],
  [1.42, 1.08, -0.24],
  [1.55, -0.82, 0.22],
  [2.3, 0.4, -0.1],
  [2.82, 1.12, -0.32],
  [2.9, -0.58, 0.18],
] as const;

const connectionPairs = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [6, 8],
  [7, 9],
  [8, 9],
  [9, 10],
  [9, 11],
  [4, 7],
  [5, 8],
] as const;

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
        <pointLight color="#0ea5e9" intensity={9} position={[-3, 3, 4]} />
        <pointLight color="#14b8a6" intensity={6} position={[3, -2, 3]} />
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
      <NeuralNetwork isMobile={isMobile} />
    </group>
  );
}

function NeuralSphere() {
  return (
    <mesh position={[-2.18, -0.18, 0]} rotation={[0.16, -0.4, 0.08]}>
      <sphereGeometry args={[0.96, 32, 32]} />
      <meshBasicMaterial color="#0891b2" opacity={0.25} transparent wireframe />
    </mesh>
  );
}

function OrbitalTorus() {
  return (
    <mesh position={[-2.18, -0.18, 0]} rotation={[1.34, 0.12, 0.4]}>
      <torusGeometry args={[1.28, 0.012, 12, 96]} />
      <meshBasicMaterial color="#8b5cf6" opacity={0.46} transparent />
    </mesh>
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
    <group position={isMobile ? [-0.2, 0, 0] : [0.42, 0.05, 0]} scale={isMobile ? 0.68 : 0.84}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            args={[linePositions, 3]}
            attach="attributes-position"
          />
        </bufferGeometry>
        <lineBasicMaterial color="#0891b2" opacity={0.5} transparent />
      </lineSegments>

      {nodePositions.map((position, index) => (
        <mesh key={`${position.join("-")}-${index}`} position={position}>
          <sphereGeometry args={[index === 3 || index === 6 || index === 9 ? 0.11 : 0.074, 16, 16]} />
          <meshBasicMaterial color={index === 3 || index === 6 || index === 9 ? "#0369a1" : "#0f766e"} />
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
        color="#0891b2"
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
