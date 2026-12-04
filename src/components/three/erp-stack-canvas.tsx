"use client";

import { Line, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { ERP_LAYERS, type ErpLayerId } from "./erp-architecture-data";
import { type ScenePalette, useScenePalette } from "./use-webgl-scene";

interface ErpStackCanvasProps {
  active: boolean;
  selectedId: ErpLayerId;
  hoveredId: ErpLayerId | null;
  scrollProgressRef: RefObject<number>;
  onHover: (id: ErpLayerId | null) => void;
  onSelect: (id: ErpLayerId) => void;
}

function LayerDetails({
  id,
  highlighted,
  palette,
}: {
  id: ErpLayerId;
  highlighted: boolean;
  palette: ScenePalette;
}) {
  const detailColor = highlighted ? palette.accent : palette.border;
  const mutedDetail = palette.surface;

  if (id === "clients") {
    return (
      <group position={[0, 0.13, 0]}>
        <RoundedBox
          args={[1.05, 0.06, 0.72]}
          radius={0.02}
          position={[-0.45, 0, 0]}
        >
          <meshStandardMaterial color={detailColor} roughness={0.4} />
        </RoundedBox>
        <RoundedBox
          args={[0.42, 0.06, 0.84]}
          radius={0.02}
          position={[0.62, 0, 0]}
        >
          <meshStandardMaterial color={mutedDetail} roughness={0.4} />
        </RoundedBox>
      </group>
    );
  }

  if (id === "api") {
    return (
      <group position={[0, 0.13, 0]}>
        <RoundedBox args={[1.6, 0.06, 0.44]} radius={0.02} position={[0, 0, 0]}>
          <meshStandardMaterial color={detailColor} roughness={0.4} />
        </RoundedBox>
        <RoundedBox
          args={[0.32, 0.08, 0.24]}
          radius={0.02}
          position={[-0.65, 0.01, 0.45]}
        >
          <meshStandardMaterial color={mutedDetail} roughness={0.5} />
        </RoundedBox>
        <RoundedBox
          args={[0.32, 0.08, 0.24]}
          radius={0.02}
          position={[0.65, 0.01, -0.45]}
        >
          <meshStandardMaterial color={mutedDetail} roughness={0.5} />
        </RoundedBox>
      </group>
    );
  }

  if (id === "services") {
    return (
      <group position={[0, 0.13, 0]}>
        {[
          [-0.55, -0.35],
          [0.55, -0.35],
          [-0.55, 0.35],
          [0.55, 0.35],
        ].map(([x, z], idx) => (
          <RoundedBox
            key={idx}
            args={[0.82, 0.06, 0.48]}
            radius={0.02}
            position={[x, 0, z]}
          >
            <meshStandardMaterial
              color={idx === 0 && highlighted ? palette.accent : mutedDetail}
              roughness={0.45}
            />
          </RoundedBox>
        ))}
      </group>
    );
  }

  // database
  return (
    <group position={[0, 0.15, 0]}>
      {[-0.72, 0, 0.72].map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.12, 24]} />
          <meshStandardMaterial
            color={idx === 1 || highlighted ? detailColor : mutedDetail}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function IsometricStackRig({
  selectedId,
  hoveredId,
  scrollProgressRef,
  onHover,
  onSelect,
  palette,
}: {
  selectedId: ErpLayerId;
  hoveredId: ErpLayerId | null;
  scrollProgressRef: RefObject<number>;
  onHover: (id: ErpLayerId | null) => void;
  onSelect: (id: ErpLayerId) => void;
  palette: ScenePalette;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const tierRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseLeftRef = useRef<THREE.Mesh>(null);
  const pulseRightRef = useRef<THREE.Mesh>(null);
  const timeAccum = useRef(0);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    timeAccum.current += delta;

    const progress = THREE.MathUtils.clamp(
      scrollProgressRef.current ?? 0.35,
      0,
      1
    );
    const spacing = 0.48 + progress * 0.42;

    ERP_LAYERS.forEach((layer, idx) => {
      const group = tierRefs.current[idx];
      if (!group) return;
      const isFocused = layer.id === (hoveredId ?? selectedId);
      const targetY = (1.5 - idx) * spacing + (isFocused ? 0.07 : 0);
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        targetY,
        7,
        delta
      );
    });

    const span = spacing * 1.5;
    const cycle = (timeAccum.current * 0.45) % 1;
    const yUp = -span + cycle * span * 2;
    const yDown = span - cycle * span * 2;

    if (pulseLeftRef.current) {
      pulseLeftRef.current.position.set(-1.38, yDown, 0.86);
    }
    if (pulseRightRef.current) {
      pulseRightRef.current.position.set(1.38, yUp, -0.86);
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(timeAccum.current * 0.25) * 0.06;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Vertical Data Conduits */}
      <Line
        points={[
          [-1.38, -1.5, 0.86],
          [-1.38, 1.5, 0.86],
        ]}
        color={palette.border}
        lineWidth={1}
        transparent
        opacity={0.45}
      />
      <Line
        points={[
          [1.38, -1.5, -0.86],
          [1.38, 1.5, -0.86],
        ]}
        color={palette.border}
        lineWidth={1}
        transparent
        opacity={0.45}
      />

      <mesh ref={pulseLeftRef}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color={palette.accentSoft} />
      </mesh>
      <mesh ref={pulseRightRef}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color={palette.accentSoft} />
      </mesh>

      {ERP_LAYERS.map((layer, idx) => {
        const activeId = hoveredId ?? selectedId;
        const isHighlighted = layer.id === activeId;

        return (
          <group
            key={layer.id}
            ref={(el) => {
              tierRefs.current[idx] = el;
            }}
            position={[0, (1.5 - idx) * 0.56, 0]}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
              onHover(layer.id);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "auto";
              onHover(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(layer.id);
            }}
          >
            <RoundedBox args={[2.5, 0.2, 1.72]} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                color={isHighlighted ? palette.surface : palette.card}
                emissive={isHighlighted ? palette.accent : "#000000"}
                emissiveIntensity={
                  isHighlighted ? (palette.isDark ? 0.22 : 0.1) : 0
                }
                roughness={0.42}
                metalness={0.12}
              />
            </RoundedBox>
            {/* Accent Perimeter Rim */}
            <RoundedBox args={[2.53, 0.04, 1.75]} radius={0.02}>
              <meshBasicMaterial
                color={isHighlighted ? palette.accent : palette.border}
                wireframe
              />
            </RoundedBox>
            <LayerDetails
              id={layer.id}
              highlighted={isHighlighted}
              palette={palette}
            />
          </group>
        );
      })}
    </group>
  );
}

function FrameKeepAlive({
  trigger,
}: {
  trigger: string;
}) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate, trigger]);
  return null;
}

export default function ErpStackCanvas({
  active,
  selectedId,
  hoveredId,
  scrollProgressRef,
  onHover,
  onSelect,
}: ErpStackCanvasProps) {
  const palette = useScenePalette();

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [5.3, 4.15, 5.3], fov: 29 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      }}
      className="h-full w-full"
    >
      <FrameKeepAlive
        trigger={`${active}-${palette.isDark}-${selectedId}-${hoveredId ?? ""}`}
      />
      <ambientLight intensity={palette.isDark ? 0.6 : 0.55} />
      <directionalLight
        position={[5, 9, 3]}
        intensity={palette.isDark ? 1.25 : 1.35}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, 1, -4]}
        intensity={palette.isDark ? 0.65 : 0.45}
        color={palette.accent}
      />
      <IsometricStackRig
        selectedId={selectedId}
        hoveredId={hoveredId}
        scrollProgressRef={scrollProgressRef}
        onHover={onHover}
        onSelect={onSelect}
        palette={palette}
      />
    </Canvas>
  );
}
