"use client";

import { Line, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { type ScenePalette, useScenePalette } from "./use-webgl-scene";

export type HeroTabMode = "erp" | "web" | "mobile";

interface HeroCoreCanvasProps {
  activeTab: HeroTabMode;
  active: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
}

const CLUSTER_NODES: [number, number, number][] = [
  [-1.35, 0.55, 0.35],
  [1.35, 0.45, -0.3],
  [-1.15, -0.65, -0.35],
  [1.2, -0.55, 0.4],
];

function SystemCoreRig({
  activeTab,
  palette,
  pointerRef,
}: {
  activeTab: HeroTabMode;
  palette: ScenePalette;
  pointerRef: RefObject<{ x: number; y: number }>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const erpRef = useRef<THREE.Group>(null);
  const webRef = useRef<THREE.Group>(null);
  const mobileRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const clockAccum = useRef(0);

  const origin = useMemo<[number, number, number]>(() => [0, 0, 0], []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    clockAccum.current += delta;
    const t = clockAccum.current;

    if (rootRef.current) {
      const targetRotY = (pointerRef.current?.x ?? 0) * 0.24;
      const targetRotX = -(pointerRef.current?.y ?? 0) * 0.16;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        6,
        delta
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        6,
        delta
      );
      rootRef.current.position.y = Math.sin(t * 1.4) * 0.05;
    }

    const animateSubGroup = (
      group: THREE.Group | null,
      visible: boolean,
      spinY: number,
      spinX = 0
    ) => {
      if (!group) return;
      const targetScale = visible ? 1 : 0.001;
      const next = THREE.MathUtils.damp(group.scale.x, targetScale, 8, delta);
      group.scale.setScalar(next);
      group.visible = next > 0.02;
      if (group.visible) {
        group.rotation.y = spinY;
        group.rotation.x = spinX;
      }
    };

    animateSubGroup(
      erpRef.current,
      activeTab === "erp",
      Math.sin(t * 0.5) * 0.28,
      Math.cos(t * 0.4) * 0.08
    );
    animateSubGroup(
      webRef.current,
      activeTab === "web",
      -0.25 + Math.sin(t * 0.55) * 0.14,
      0.12
    );
    animateSubGroup(
      mobileRef.current,
      activeTab === "mobile",
      -0.32 + Math.sin(t * 0.65) * 0.18,
      0.08
    );

    if (coreMeshRef.current && activeTab === "erp") {
      coreMeshRef.current.rotation.y += delta * 0.55;
      coreMeshRef.current.rotation.z += delta * 0.25;
    }

    if (activeTab === "erp") {
      CLUSTER_NODES.forEach((nodePos, idx) => {
        const pulse = pulseRefs.current[idx];
        if (!pulse) return;
        const progress = (t * 0.55 + idx * 0.25) % 1;
        const wave =
          progress < 0.5 ? progress * 2 : 1 - (progress - 0.5) * 2;
        pulse.position.set(
          nodePos[0] * wave,
          nodePos[1] * wave,
          nodePos[2] * wave
        );
      });
    }
  });

  const panelColor = palette.card;
  const edgeColor = palette.border;

  return (
    <group ref={rootRef}>
      {/* MODE 1: ERP & APIs Service Cluster */}
      <group ref={erpRef}>
        <mesh ref={coreMeshRef}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={palette.isDark ? 0.35 : 0.18}
            roughness={0.35}
            metalness={0.2}
            wireframe={false}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[0.72, 0.014, 12, 48]} />
          <meshStandardMaterial color={edgeColor} roughness={0.5} />
        </mesh>

        {CLUSTER_NODES.map((pos, idx) => (
          <group key={`node-${idx}`}>
            <Line
              points={[origin, pos]}
              color={edgeColor}
              lineWidth={1.2}
              transparent
              opacity={0.75}
            />
            <mesh position={pos}>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
              <meshStandardMaterial
                color={panelColor}
                roughness={0.4}
                metalness={0.15}
              />
            </mesh>
            <mesh position={pos}>
              <boxGeometry args={[0.26, 0.26, 0.26]} />
              <meshBasicMaterial color={palette.accent} wireframe />
            </mesh>
            <mesh
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshBasicMaterial color={palette.accentSoft} />
            </mesh>
          </group>
        ))}

        {/* Mesh edges between outer nodes */}
        <Line
          points={[CLUSTER_NODES[0], CLUSTER_NODES[1]]}
          color={edgeColor}
          lineWidth={0.8}
          transparent
          opacity={0.35}
        />
        <Line
          points={[CLUSTER_NODES[2], CLUSTER_NODES[3]]}
          color={edgeColor}
          lineWidth={0.8}
          transparent
          opacity={0.35}
        />
      </group>

      {/* MODE 2: Next.js Web Layered Browser Panels */}
      <group ref={webRef} visible={false}>
        {[
          { z: -0.45, x: -0.35, y: 0.22, opacity: 0.72, accentBar: false },
          { z: 0, x: 0, y: 0, opacity: 0.9, accentBar: false },
          { z: 0.45, x: 0.35, y: -0.18, opacity: 1, accentBar: true },
        ].map((panel, idx) => (
          <group key={`panel-${idx}`} position={[panel.x, panel.y, panel.z]}>
            <RoundedBox args={[2.0, 1.25, 0.06]} radius={0.08} smoothness={3}>
              <meshStandardMaterial
                color={panelColor}
                roughness={0.45}
                metalness={0.1}
                transparent={panel.opacity < 1}
                opacity={panel.opacity}
              />
            </RoundedBox>
            {/* Top window bar */}
            <RoundedBox
              args={[1.76, 0.14, 0.075]}
              radius={0.03}
              position={[0, 0.44, 0.01]}
            >
              <meshStandardMaterial
                color={panel.accentBar ? palette.accent : palette.surface}
                roughness={0.4}
              />
            </RoundedBox>
            {/* Content block placeholders */}
            <RoundedBox
              args={[0.78, 0.6, 0.072]}
              radius={0.03}
              position={[-0.46, -0.12, 0.01]}
            >
              <meshStandardMaterial color={palette.surface} roughness={0.6} />
            </RoundedBox>
            <RoundedBox
              args={[0.78, 0.6, 0.072]}
              radius={0.03}
              position={[0.46, -0.12, 0.01]}
            >
              <meshStandardMaterial color={palette.surface} roughness={0.6} />
            </RoundedBox>
          </group>
        ))}
      </group>

      {/* MODE 3: Flutter Floating Phone */}
      <group ref={mobileRef} visible={false}>
        {/* Chassis */}
        <RoundedBox args={[1.22, 2.24, 0.13]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color={edgeColor}
            roughness={0.35}
            metalness={0.25}
          />
        </RoundedBox>
        {/* Screen Plate */}
        <RoundedBox
          args={[1.08, 2.06, 0.14]}
          radius={0.1}
          smoothness={3}
          position={[0, 0, 0.01]}
        >
          <meshStandardMaterial color={panelColor} roughness={0.5} />
        </RoundedBox>
        {/* Floating Header Metric Card */}
        <RoundedBox
          args={[0.88, 0.42, 0.06]}
          radius={0.05}
          position={[0, 0.56, 0.12]}
        >
          <meshStandardMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={palette.isDark ? 0.25 : 0.12}
            roughness={0.35}
          />
        </RoundedBox>
        {/* Floating Screen Modules */}
        <RoundedBox
          args={[0.88, 0.42, 0.06]}
          radius={0.05}
          position={[0, 0.0, 0.14]}
        >
          <meshStandardMaterial color={palette.surface} roughness={0.45} />
        </RoundedBox>
        <RoundedBox
          args={[0.88, 0.42, 0.06]}
          radius={0.05}
          position={[0, -0.56, 0.12]}
        >
          <meshStandardMaterial color={palette.surface} roughness={0.45} />
        </RoundedBox>
      </group>
    </group>
  );
}

function HeroFrameKeepAlive({ trigger }: { trigger: string }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate, trigger]);
  return null;
}

export default function HeroCoreCanvas({
  activeTab,
  active,
  pointerRef,
}: HeroCoreCanvasProps) {
  const palette = useScenePalette();

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0.15, 5.1], fov: 34 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      }}
      className="h-full w-full"
    >
      <HeroFrameKeepAlive trigger={`${active}-${palette.isDark}-${activeTab}`} />
      <ambientLight intensity={palette.isDark ? 0.75 : 1.15} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={palette.isDark ? 1.2 : 1.35}
        color="#ffffff"
      />
      <directionalLight
        position={[-4, -2, 3]}
        intensity={0.75}
        color={palette.accent}
      />
      <SystemCoreRig
        activeTab={activeTab}
        palette={palette}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
