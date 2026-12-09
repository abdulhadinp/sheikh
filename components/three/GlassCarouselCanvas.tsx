'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { PortraitItem } from '@/data/portraits';
import { GlassPortraitCard } from '@/components/three/GlassPortraitCard';
import { LiquidLightBlobs } from '@/components/three/LiquidLightBlobs';
import { detectSoftwareWebGL, isWebGLAvailable } from '@/components/three/textureUtils';
import Image from 'next/image';

interface GlassCarouselCanvasProps {
  portraits: PortraitItem[];
  isDark: boolean;
  isPaused: boolean;
  onSelectPortrait: (portrait: PortraitItem) => void;
  onActivePortraitChange?: (portrait: PortraitItem) => void;
}

/**
 * Generates a zero-dependency procedural studio environment map via RoomEnvironment + PMREMGenerator
 * so beveled glass and brushed-aluminum micro-bezels reflect authentic studio softboxes.
 */
function StudioEnvironment({ isDark }: { isDark: boolean }) {
  const getThree = useThree((state) => state.get);

  useEffect(() => {
    const { gl, scene } = getThree();
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(roomEnv, 0.04);
    const prevEnv = scene.environment;
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = prevEnv;
      renderTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [getThree]);

  useEffect(() => {
    const { scene } = getThree();
    scene.environmentIntensity = isDark ? 0.95 : 1.15;
  }, [getThree, isDark]);

  return null;
}

interface CarouselRigProps {
  portraits: PortraitItem[];
  isDark: boolean;
  isPaused: boolean;
  isSoftwareGl: boolean;
  prefersReducedMotion: boolean;
  dragDeltaRef: React.MutableRefObject<number>;
  isDraggingRef: React.MutableRefObject<boolean>;
  wasDraggingRef: React.MutableRefObject<boolean>;
  onSelectPortrait: (portrait: PortraitItem) => void;
  onActivePortraitChange?: (portrait: PortraitItem) => void;
}

const _bgColor = new THREE.Color();

function CarouselRig({
  portraits,
  isDark,
  isPaused,
  isSoftwareGl,
  prefersReducedMotion,
  dragDeltaRef,
  isDraggingRef,
  wasDraggingRef,
  onSelectPortrait,
  onActivePortraitChange,
}: CarouselRigProps) {
  const getThree = useThree((state) => state.get);
  const size = useThree((state) => state.size);
  const ringRef = useRef<THREE.Group>(null);
  const rotationYRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const lastReportedIdxRef = useRef<number>(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Responsive geometry scaling & camera distance across mobile / tablet / desktop
  const isMobile = size.width < 640;
  const isTablet = size.width >= 640 && size.width < 1024;
  const radius = isMobile ? 3.25 : isTablet ? 4.05 : 4.55;
  const cardScale = isMobile ? 0.72 : isTablet ? 0.88 : 1.0;

  useEffect(() => {
    const perspectiveCam = getThree().camera as THREE.PerspectiveCamera;
    const targetFov = isMobile ? 48 : isTablet ? 44 : 40;
    const targetZ = isMobile ? 9.4 : isTablet ? 9.2 : 9.15;
    perspectiveCam.fov = targetFov;
    perspectiveCam.position.set(0, 0.28, targetZ);
    perspectiveCam.lookAt(0, 0.05, 0);
    perspectiveCam.updateProjectionMatrix();
  }, [getThree, isMobile, isTablet]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    // Smooth background & fog transition when toggling Light Alabaster / Dark Obsidian
    _bgColor.set(isDark ? '#090b10' : '#f4f5f8');
    if (state.scene.background instanceof THREE.Color) {
      state.scene.background.lerp(_bgColor, 1 - Math.exp(-5 * dt));
    }
    if (
      state.scene.fog instanceof THREE.Fog &&
      state.scene.background instanceof THREE.Color
    ) {
      state.scene.fog.color.copy(state.scene.background);
    }

    // Apply horizontal drag input as angular velocity
    if (Math.abs(dragDeltaRef.current) > 0.0001) {
      velocityRef.current += dragDeltaRef.current * 0.0052;
      dragDeltaRef.current = 0;
    }

    // Constant smooth 360° auto-rotation; decelerates gently when hovering a card
    const shouldAutoRotate = !isPaused && !prefersReducedMotion && !isDraggingRef.current;
    const targetBaseSpeed = shouldAutoRotate ? (hoveredIndex !== null ? 0.032 : 0.165) : 0;

    rotationYRef.current += (targetBaseSpeed + velocityRef.current) * dt;
    velocityRef.current = THREE.MathUtils.damp(velocityRef.current, 0, 5.5, dt);

    if (ringRef.current) {
      ringRef.current.rotation.y = rotationYRef.current;
      ringRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.06;
    }

    // Identify which portrait card is currently facing the camera (+Z)
    if (portraits.length > 0 && onActivePortraitChange) {
      const step = (Math.PI * 2) / portraits.length;
      const normalized = ((-rotationYRef.current % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const frontIdx = Math.round(normalized / step) % portraits.length;
      if (frontIdx !== lastReportedIdxRef.current) {
        lastReportedIdxRef.current = frontIdx;
        onActivePortraitChange(portraits[frontIdx]);
      }
    }
  });

  return (
    <>
      <color attach="background" args={[isDark ? '#090b10' : '#f4f5f8']} />
      <fog attach="fog" args={[isDark ? '#090b10' : '#f4f5f8', 9.5, 22]} />
      <StudioEnvironment isDark={isDark} />

      {/* Warm/Cool Balanced 3-Point Studio Lighting Rig */}
      <hemisphereLight
        args={[isDark ? '#8ba8d9' : '#f8fbff', isDark ? '#1a1c28' : '#e6e0d8', isDark ? 0.75 : 1.05]}
      />
      <directionalLight
        position={[5.5, 6.5, 7.5]}
        intensity={isDark ? 1.85 : 1.95}
        color="#fff6eb"
      />
      <directionalLight
        position={[-6, 3.5, -5.5]}
        intensity={isDark ? 1.45 : 1.1}
        color={isDark ? '#7da6ff' : '#dcebff'}
      />
      <pointLight
        position={[0, -3.2, 4.5]}
        intensity={isDark ? 0.75 : 0.55}
        color={isDark ? '#c4b5fd' : '#ffffff'}
      />

      {/* Floating Organic 3D Iridescent Light Blobs behind the glass carousel */}
      <LiquidLightBlobs isDark={isDark} isSoftwareGl={isSoftwareGl} />

      {/* 360° Rotating Circular Carousel of Beveled Glass Portrait Cards */}
      <group ref={ringRef} position={[0, 0, 0]}>
        {portraits.map((item, idx) => (
          <GlassPortraitCard
            key={`${item.id}-${idx}`}
            portrait={item}
            index={idx}
            total={portraits.length}
            radius={radius}
            cardScale={cardScale}
            isDark={isDark}
            isSoftwareGl={isSoftwareGl}
            isHovered={hoveredIndex === idx}
            wasDraggingRef={wasDraggingRef}
            onHoverChange={setHoveredIndex}
            onSelect={onSelectPortrait}
          />
        ))}
      </group>
    </>
  );
}

export function GlassCarouselCanvas({
  portraits,
  isDark,
  isPaused,
  onSelectPortrait,
  onActivePortraitChange,
}: GlassCarouselCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [isSoftwareGl] = useState<boolean>(() => detectSoftwareWebGL());
  const [contextLost, setContextLost] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const isDraggingRef = useRef(false);
  const wasDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const dragDeltaRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Keyboard scrubbing (ArrowLeft / ArrowRight)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        dragDeltaRef.current -= 140;
      } else if (e.key === 'ArrowLeft') {
        dragDeltaRef.current += 140;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    wasDraggingRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    if (Math.abs(e.clientX - startXRef.current) > 6) {
      wasDraggingRef.current = true;
    }
    dragDeltaRef.current += dx * 1.65;
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
    window.setTimeout(() => {
      wasDraggingRef.current = false;
    }, 40);
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <div className="relative flex h-full w-full items-center justify-center px-6 pt-28 pb-32">
        <div className="grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
          {portraits.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPortrait(item)}
              className="glass-surface group relative aspect-[3/4] overflow-hidden rounded-2xl p-2 text-left transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 45vw, 22vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full touch-pan-y select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-label="Interactive 360-degree 3D rotating glass portrait carousel. Drag horizontally to rotate or click any portrait to inspect."
      role="region"
    >
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 2]}
        camera={{ position: [0, 0.28, 9.15], fov: 40, near: 0.1, far: 60 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            setContextLost(true);
          });
          dom.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <CarouselRig
          portraits={portraits}
          isDark={isDark}
          isPaused={isPaused}
          isSoftwareGl={isSoftwareGl}
          prefersReducedMotion={prefersReducedMotion}
          dragDeltaRef={dragDeltaRef}
          isDraggingRef={isDraggingRef}
          wasDraggingRef={wasDraggingRef}
          onSelectPortrait={onSelectPortrait}
          onActivePortraitChange={onActivePortraitChange}
        />
      </Canvas>
    </div>
  );
}
