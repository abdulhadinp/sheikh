'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LiquidLightBlobsProps {
  isDark: boolean;
  isSoftwareGl: boolean;
}

interface BlobConfig {
  basePos: [number, number, number];
  scale: [number, number, number];
  speed: number;
  phase: number;
  lightColor: string;
  darkColor: string;
  lightEmissive: string;
  darkEmissive: string;
}

const BLOBS: BlobConfig[] = [
  {
    basePos: [-5.8, 2.2, -5.2],
    scale: [3.2, 2.6, 2.4],
    speed: 0.28,
    phase: 0.2,
    lightColor: '#d9e7ff',
    darkColor: '#1b2c4e',
    lightEmissive: '#c8ddff',
    darkEmissive: '#1e3a6e',
  },
  {
    basePos: [5.4, -1.6, -4.8],
    scale: [3.0, 2.4, 2.5],
    speed: 0.23,
    phase: 1.9,
    lightColor: '#f6e1ec',
    darkColor: '#342246',
    lightEmissive: '#f1d5e5',
    darkEmissive: '#3b2458',
  },
  {
    basePos: [0.4, 3.4, -6.5],
    scale: [3.8, 2.3, 2.2],
    speed: 0.19,
    phase: 3.4,
    lightColor: '#e4f0ee',
    darkColor: '#18333a',
    lightEmissive: '#d6ebe7',
    darkEmissive: '#17404a',
  },
  {
    basePos: [-2.8, -2.9, -4.4],
    scale: [2.7, 2.1, 2.1],
    speed: 0.26,
    phase: 4.8,
    lightColor: '#f5eadb',
    darkColor: '#2c2938',
    lightEmissive: '#efe0cb',
    darkEmissive: '#352f47',
  },
];

const _targetColor = new THREE.Color();
const _targetEmissive = new THREE.Color();

export function LiquidLightBlobs({ isDark, isSoftwareGl }: LiquidLightBlobsProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const matRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);

  const sphereGeometry = useMemo(
    () => new THREE.SphereGeometry(1, isSoftwareGl ? 20 : 32, isSoftwareGl ? 16 : 28),
    [isSoftwareGl]
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    for (let i = 0; i < BLOBS.length; i++) {
      const cfg = BLOBS[i];
      const mesh = meshRefs.current[i];
      const mat = matRefs.current[i];

      if (mesh) {
        mesh.position.x = cfg.basePos[0] + Math.sin(t * cfg.speed + cfg.phase) * 0.75;
        mesh.position.y = cfg.basePos[1] + Math.cos(t * cfg.speed * 0.85 + cfg.phase) * 0.55;
        mesh.position.z = cfg.basePos[2] + Math.sin(t * cfg.speed * 0.6 + cfg.phase * 1.4) * 0.45;
        mesh.rotation.y = t * 0.08 + cfg.phase;
        mesh.rotation.x = Math.sin(t * 0.12 + cfg.phase) * 0.25;
      }

      if (mat) {
        _targetColor.set(isDark ? cfg.darkColor : cfg.lightColor);
        _targetEmissive.set(isDark ? cfg.darkEmissive : cfg.lightEmissive);
        mat.color.lerp(_targetColor, 1 - Math.exp(-4.5 * dt));
        mat.emissive.lerp(_targetEmissive, 1 - Math.exp(-4.5 * dt));
        mat.emissiveIntensity = THREE.MathUtils.damp(
          mat.emissiveIntensity,
          isDark ? 0.55 : 0.32,
          4.5,
          dt
        );
      }
    }
  });

  return (
    <group name="liquid-light-blobs">
      {BLOBS.map((blob, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          geometry={sphereGeometry}
          position={blob.basePos}
          scale={blob.scale}
          renderOrder={0}
        >
          <meshPhysicalMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            color={isDark ? blob.darkColor : blob.lightColor}
            emissive={isDark ? blob.darkEmissive : blob.lightEmissive}
            emissiveIntensity={isDark ? 0.55 : 0.32}
            roughness={0.38}
            metalness={0.05}
            iridescence={0.65}
            iridescenceIOR={1.35}
            clearcoat={0.4}
            transparent
            opacity={isDark ? 0.46 : 0.62}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
