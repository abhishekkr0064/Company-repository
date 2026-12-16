'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface EcosystemProductNode {
  slug: string;
  shortName: string;
  nodeColor: string;
  nodePositionSeed?: {
    orbitRadius?: number;
    orbitAngleDeg?: number;
    elevation?: number;
  };
}

export interface EcosystemAnimationConfig {
  animationSpeed?: number;
  rotationSpeed?: number;
  particleDensity?: number;
  primaryLightColor?: string;
  secondaryLightColor?: string;
  backgroundColor?: string;
  mouseInteraction?: boolean;
  scrollInteraction?: boolean;
  quality?: 'low' | 'medium' | 'high';
  showProductNodes?: boolean;
}

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

const _vec = new THREE.Vector3();
const _mat = new THREE.Matrix4();

function EcosystemRig({
  products,
  config,
  isSoftwareGl,
}: {
  products: EcosystemProductNode[];
  config: EcosystemAnimationConfig;
  isSoftwareGl: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);

  const particleCount = Math.min(350, Math.max(20, config.particleDensity ?? 160));
  const animSpeed = config.animationSpeed ?? 1.0;
  const rotSpeed = config.rotationSpeed ?? 1.0;
  const primaryColor = config.primaryLightColor || '#635BFF';
  const secondaryColor = config.secondaryLightColor || '#00D4FF';

  const particleTransforms = useMemo(() => {
    const items: Array<{ x: number; y: number; z: number; scale: number; phase: number }> = [];
    for (let i = 0; i < particleCount; i++) {
      const t = (i / particleCount) * Math.PI * 2;
      const radius = 2.6 + ((i * 73) % 100) / 38;
      const angle = t * 5 + (i % 7);
      const y = (((i * 29) % 100) / 100 - 0.5) * 2.8;
      items.push({
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        scale: 0.025 + ((i * 13) % 10) * 0.003,
        phase: i * 0.37,
      });
    }
    return items;
  }, [particleCount]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (config.mouseInteraction === false) return;
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      if (config.scrollInteraction === false) return;
      scrollProgress.current = Math.min(1, window.scrollY / 900);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [config.mouseInteraction, config.scrollInteraction]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime * animSpeed;

    if (rootRef.current) {
      const targetRotY = (config.mouseInteraction !== false ? pointerTarget.current.x * 0.25 : 0) + t * 0.08 * rotSpeed;
      const targetRotX = (config.mouseInteraction !== false ? pointerTarget.current.y * 0.14 : 0) + scrollProgress.current * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 4, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 4, dt);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.35 * rotSpeed;
      coreRef.current.rotation.z += dt * 0.15 * rotSpeed;
    }

    if (particlesRef.current) {
      for (let i = 0; i < particleCount; i++) {
        const p = particleTransforms[i];
        const bob = Math.sin(t + p.phase) * 0.12;
        _vec.set(p.x, p.y + bob, p.z);
        _mat.makeTranslation(_vec.x, _vec.y, _vec.z);
        _mat.scale(_vec.set(p.scale, p.scale, p.scale));
        particlesRef.current.setMatrixAt(i, _mat);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const activeProducts = config.showProductNodes !== false ? products : [];

  return (
    <group ref={rootRef}>
      {/* Central Composite AVERIQO Core (4-part structural assembly) */}
      <group ref={coreRef}>
        {/* 1. Primary metallic core */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#1E2440"
            metalness={0.85}
            roughness={0.22}
            emissive={primaryColor}
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* 2. Optical crystalline containment shell */}
        <mesh>
          <octahedronGeometry args={[1.38, 0]} />
          <meshPhysicalMaterial
            color={secondaryColor}
            metalness={0.1}
            roughness={0.12}
            transparent
            opacity={isSoftwareGl ? 0.28 : 0.45}
            transmission={isSoftwareGl ? 0 : 0.72}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>
        {/* 3. Precision equatorial gyro ring */}
        <mesh rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.9, 0.032, 16, 80]} />
          <meshStandardMaterial color={primaryColor} metalness={0.9} roughness={0.18} emissive={primaryColor} emissiveIntensity={0.4} />
        </mesh>
        {/* 4. Secondary inclined gyro ring */}
        <mesh rotation={[-Math.PI / 3.4, -0.35, 0.2]}>
          <torusGeometry args={[2.25, 0.022, 16, 80]} />
          <meshStandardMaterial color={secondaryColor} metalness={0.88} roughness={0.25} emissive={secondaryColor} emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* Dynamic DB Product Nodes (3-part composite assemblies) */}
      {activeProducts.map((prod, idx) => {
        const radius = prod.nodePositionSeed?.orbitRadius ?? 3.1;
        const angleDeg = prod.nodePositionSeed?.orbitAngleDeg ?? idx * (360 / Math.max(1, activeProducts.length));
        const angleRad = THREE.MathUtils.degToRad(angleDeg);
        const y = prod.nodePositionSeed?.elevation ?? (idx % 2 === 0 ? 0.35 : -0.3);
        const x = Math.cos(angleRad) * radius;
        const z = Math.sin(angleRad) * radius;
        const nodeColor = prod.nodeColor || primaryColor;

        return (
          <group key={prod.slug} position={[x, y, z]}>
            {/* Orbit rail ring */}
            <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
              <torusGeometry args={[0.46, 0.02, 12, 48]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.22} />
            </mesh>
            {/* Node metallic chassis */}
            <mesh>
              <dodecahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial
                color={nodeColor}
                metalness={0.75}
                roughness={0.2}
                emissive={nodeColor}
                emissiveIntensity={0.5}
              />
            </mesh>
            {/* Outer halo capsule */}
            <mesh rotation={[0.4, 0.6, 0]}>
              <torusGeometry args={[0.62, 0.012, 8, 36]} />
              <meshStandardMaterial color={nodeColor} metalness={0.6} roughness={0.35} emissive={nodeColor} emissiveIntensity={0.35} />
            </mesh>
          </group>
        );
      })}

      {/* Instanced Neural Lattice Particles */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color={secondaryColor}
          emissive={secondaryColor}
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.4}
        />
      </instancedMesh>
    </group>
  );
}

export default function HeroEcosystemScene({
  products,
  config,
  onContextLost,
}: {
  products: EcosystemProductNode[];
  config: EcosystemAnimationConfig;
  onContextLost?: () => void;
}) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);
  const envTargetRef = useRef<THREE.WebGLRenderTarget | null>(null);

  useEffect(() => {
    return () => {
      envTargetRef.current?.dispose();
    };
  }, []);

  const dpr = isSoftwareGl
    ? 1
    : config.quality === 'low'
      ? 1
      : config.quality === 'medium'
        ? 1.5
        : ([1, 2] as [number, number]);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 1.4, 7.2], fov: 44, near: 0.1, far: 100 }}
      gl={{
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      }}
      onCreated={({ gl, scene }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;

        const pmrem = new THREE.PMREMGenerator(gl);
        const room = new RoomEnvironment();
        const target = pmrem.fromScene(room, 0.04);
        envTargetRef.current = target;
        scene.environment = target.texture;
        room.dispose();
        pmrem.dispose();

        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
    >
      <fogExp2 attach="fog" args={[config.backgroundColor || '#080B16', 0.06]} />
      <hemisphereLight args={[config.secondaryLightColor || '#00D4FF', '#0F172A', 0.75]} />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#FFFDF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color={config.primaryLightColor || '#635BFF'} />
      <pointLight position={[4, 2, -3]} intensity={1.2} color={config.secondaryLightColor || '#00D4FF'} />
      <EcosystemRig products={products} config={config} isSoftwareGl={isSoftwareGl} />
    </Canvas>
  );
}
