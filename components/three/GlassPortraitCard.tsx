'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { PortraitItem } from '@/data/portraits';
import {
  createLoadingPlaceholderTexture,
  loadPortraitTexture,
} from '@/components/three/textureUtils';

interface GlassPortraitCardProps {
  portrait: PortraitItem;
  index: number;
  total: number;
  radius: number;
  cardScale: number;
  isDark: boolean;
  isSoftwareGl: boolean;
  isHovered: boolean;
  wasDraggingRef: React.MutableRefObject<boolean>;
  onHoverChange: (index: number | null) => void;
  onSelect: (portrait: PortraitItem) => void;
}

const CARD_W = 1.78;
const CARD_H = 2.38;
const CARD_D = 0.13;
const PHOTO_W = 1.54;
const PHOTO_H = 2.12;

export function GlassPortraitCard({
  portrait,
  index,
  total,
  radius,
  cardScale,
  isDark,
  isSoftwareGl,
  isHovered,
  wasDraggingRef,
  onHoverChange,
  onSelect,
}: GlassPortraitCardProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const edgeHighlightMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const pointerTiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const swapPulseRef = useRef<number>(1);

  const [texture, setTexture] = useState<THREE.Texture>(() =>
    createLoadingPlaceholderTexture(portrait.accentTint)
  );

  // Load high-resolution portrait texture safely with crossOrigin="anonymous"
  useEffect(() => {
    let active = true;
    const maxAniso = gl.capabilities.getMaxAnisotropy();

    // Subtle settle animation when category filters swap the portrait
    swapPulseRef.current = 0.92;

    loadPortraitTexture(portrait.imageUrl, portrait.treatment, maxAniso)
      .then((loaded) => {
        if (active) {
          setTexture(loaded);
        }
      })
      .catch(() => {
        // Keep clean tinted placeholder if image fails
      });

    return () => {
      active = false;
    };
  }, [portrait.imageUrl, portrait.treatment, gl]);

  // Pre-compute ring placement on the 360° circle
  const angle = (index / total) * Math.PI * 2;
  const baseX = Math.sin(angle) * radius;
  const baseZ = Math.cos(angle) * radius;
  // Gentle vertical harmonic offset gives the carousel an airy architectural float
  const baseY = Math.sin(angle * 2) * 0.16;

  // Shared inner trim frame bar geometries (created once per card)
  const trimGeometries = useMemo(() => {
    const barThick = 0.024;
    const barDepth = 0.036;
    return {
      topBottom: new THREE.BoxGeometry(PHOTO_W + barThick * 2, barThick, barDepth),
      leftRight: new THREE.BoxGeometry(barThick, PHOTO_H, barDepth),
      photoPlane: new THREE.PlaneGeometry(PHOTO_W, PHOTO_H),
      backPlate: new THREE.PlaneGeometry(PHOTO_W + 0.02, PHOTO_H + 0.02),
      edgeRib: new THREE.BoxGeometry(CARD_W - 0.24, 0.014, 0.022),
    };
  }, []);

  useEffect(() => {
    return () => {
      trimGeometries.topBottom.dispose();
      trimGeometries.leftRight.dispose();
      trimGeometries.photoPlane.dispose();
      trimGeometries.backPlate.dispose();
      trimGeometries.edgeRib.dispose();
    };
  }, [trimGeometries]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetOutward = isHovered ? 0.34 : 0;
      const targetX = Math.sin(angle) * (radius + targetOutward);
      const targetZ = Math.cos(angle) * (radius + targetOutward);
      const floatY = baseY + Math.sin(t * 0.9 + index * 0.85) * 0.055 + (isHovered ? 0.09 : 0);

      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 6, dt);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, floatY, 5, dt);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 6, dt);
    }

    if (innerRef.current) {
      swapPulseRef.current = THREE.MathUtils.damp(swapPulseRef.current, 1, 7, dt);
      const targetScale = cardScale * (isHovered ? 1.055 : 1.0) * swapPulseRef.current;

      innerRef.current.scale.x = THREE.MathUtils.damp(innerRef.current.scale.x, targetScale, 7, dt);
      innerRef.current.scale.y = THREE.MathUtils.damp(innerRef.current.scale.y, targetScale, 7, dt);
      innerRef.current.scale.z = THREE.MathUtils.damp(innerRef.current.scale.z, targetScale, 7, dt);

      const targetRotX = isHovered ? -pointerTiltRef.current.y * 0.16 : 0;
      const targetRotY = isHovered ? pointerTiltRef.current.x * 0.22 : 0;

      innerRef.current.rotation.x = THREE.MathUtils.damp(innerRef.current.rotation.x, targetRotX, 8, dt);
      innerRef.current.rotation.y = THREE.MathUtils.damp(innerRef.current.rotation.y, targetRotY, 8, dt);
    }

    if (edgeHighlightMatRef.current) {
      edgeHighlightMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        edgeHighlightMatRef.current.emissiveIntensity,
        isHovered ? 0.72 : 0.18,
        7,
        dt
      );
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverChange(index);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    pointerTiltRef.current.x = 0;
    pointerTiltRef.current.y = 0;
    onHoverChange(null);
    document.body.style.cursor = 'auto';
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!innerRef.current) return;
    const localPoint = innerRef.current.worldToLocal(e.point.clone());
    pointerTiltRef.current.x = THREE.MathUtils.clamp(localPoint.x / (CARD_W * 0.5), -1, 1);
    pointerTiltRef.current.y = THREE.MathUtils.clamp(localPoint.y / (CARD_H * 0.5), -1, 1);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDraggingRef.current) return;
    onSelect(portrait);
  };

  const trimColor = isDark ? '#b9c4d6' : '#d6dce6';
  const glassTint = isDark ? '#dbe7ff' : '#ffffff';
  const backplateColor = isDark ? '#141822' : '#eef1f6';

  return (
    <group
      ref={groupRef}
      position={[baseX, baseY, baseZ]}
      rotation={[0, angle, 0]}
      name={`glass-portrait-card-${portrait.id}`}
    >
      <group
        ref={innerRef}
        scale={cardScale}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
      >
        {/* 1. Crisp Recessed High-Resolution Portrait Photograph Plate */}
        <mesh geometry={trimGeometries.photoPlane} position={[0, 0, 0.016]} renderOrder={1}>
          <meshStandardMaterial
            map={texture}
            roughness={0.18}
            metalness={0.02}
            envMapIntensity={0.45}
            emissive={isDark ? '#141820' : '#000000'}
            emissiveIntensity={isDark ? 0.14 : 0}
          />
        </mesh>

        {/* 2. Frosted Architectural Rear Backing Plate (clean view from back of 360° ring) */}
        <mesh
          geometry={trimGeometries.backPlate}
          position={[0, 0, -0.018]}
          rotation={[0, Math.PI, 0]}
          renderOrder={1}
        >
          <meshPhysicalMaterial
            color={backplateColor}
            roughness={0.55}
            metalness={0.14}
            clearcoat={0.45}
            clearcoatRoughness={0.28}
            envMapIntensity={0.9}
          />
        </mesh>

        {/* 3. Precision Brushed-Metal Micro-Bezel Trim separating photo from thick glass bevel */}
        <group position={[0, 0, 0.008]} renderOrder={2}>
          <mesh
            geometry={trimGeometries.topBottom}
            position={[0, PHOTO_H / 2 + 0.012, 0]}
          >
            <meshStandardMaterial
              color={trimColor}
              metalness={0.88}
              roughness={0.22}
              envMapIntensity={1.3}
            />
          </mesh>
          <mesh
            geometry={trimGeometries.topBottom}
            position={[0, -(PHOTO_H / 2 + 0.012), 0]}
          >
            <meshStandardMaterial
              color={trimColor}
              metalness={0.88}
              roughness={0.22}
              envMapIntensity={1.3}
            />
          </mesh>
          <mesh
            geometry={trimGeometries.leftRight}
            position={[-(PHOTO_W / 2 + 0.012), 0, 0]}
          >
            <meshStandardMaterial
              color={trimColor}
              metalness={0.88}
              roughness={0.22}
              envMapIntensity={1.3}
            />
          </mesh>
          <mesh
            geometry={trimGeometries.leftRight}
            position={[PHOTO_W / 2 + 0.012, 0, 0]}
          >
            <meshStandardMaterial
              color={trimColor}
              metalness={0.88}
              roughness={0.22}
              envMapIntensity={1.3}
            />
          </mesh>
        </group>

        {/* 4. Optical Edge Specular Highlight Ribs (catch rim light and react to hover) */}
        <mesh
          geometry={trimGeometries.edgeRib}
          position={[0, CARD_H / 2 - 0.045, CARD_D / 2 - 0.012]}
          renderOrder={2}
        >
          <meshPhysicalMaterial
            ref={edgeHighlightMatRef}
            color="#ffffff"
            emissive={isDark ? '#8bb8ff' : '#ffffff'}
            emissiveIntensity={0.18}
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* 5. Outer Thick Beveled Liquid Glass Encasement */}
        <RoundedBox
          args={[CARD_W, CARD_H, CARD_D]}
          radius={0.085}
          smoothness={4}
          renderOrder={3}
        >
          {isSoftwareGl ? (
            <meshPhysicalMaterial
              color={glassTint}
              roughness={0.08}
              metalness={0.08}
              ior={1.45}
              reflectivity={0.95}
              clearcoat={1.0}
              clearcoatRoughness={0.05}
              iridescence={0.48}
              iridescenceIOR={1.3}
              iridescenceThicknessRange={[140, 420]}
              envMapIntensity={1.55}
              transparent
              opacity={isDark ? 0.24 : 0.22}
              depthWrite={false}
            />
          ) : (
            <meshPhysicalMaterial
              color={glassTint}
              roughness={0.08}
              metalness={0.0}
              transmission={0.92}
              thickness={0.4}
              ior={1.45}
              attenuationColor={isDark ? '#c5d8ff' : '#f8faff'}
              attenuationDistance={2.2}
              clearcoat={1.0}
              clearcoatRoughness={0.05}
              iridescence={0.38}
              iridescenceIOR={1.32}
              iridescenceThicknessRange={[120, 380]}
              envMapIntensity={1.45}
              transparent
              opacity={1}
              depthWrite={false}
            />
          )}
        </RoundedBox>
      </group>
    </group>
  );
}
