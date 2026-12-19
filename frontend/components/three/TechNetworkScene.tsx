'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HOME_COPY } from '@/data/site';

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

function createRoundedSlabGeo(width: number, height: number, radius: number, depth: number) {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  s.moveTo(-hw + radius, -hh);
  s.lineTo(hw - radius, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  s.lineTo(hw, hh - radius);
  s.quadraticCurveTo(hw, hh, hw - radius, hh);
  s.lineTo(-hw + radius, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  s.lineTo(-hw, -hh + radius);
  s.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -depth / 2, 0);
  return geo;
}

function createRoundedFrameGeo(width: number, height: number, radius: number) {
  const hw = width / 2;
  const hh = height / 2;
  const pts: THREE.Vector3[] = [];
  const steps = 6;
  const corners = [
    { cx: hw - radius, cy: -hh + radius, start: -Math.PI / 2, end: 0 },
    { cx: hw - radius, cy: hh - radius, start: 0, end: Math.PI / 2 },
    { cx: -hw + radius, cy: hh - radius, start: Math.PI / 2, end: Math.PI },
    { cx: -hw + radius, cy: -hh + radius, start: Math.PI, end: (Math.PI * 3) / 2 },
  ];
  corners.forEach(({ cx, cy, start, end }) => {
    for (let i = 0; i <= steps; i++) {
      const a = start + (end - start) * (i / steps);
      pts.push(new THREE.Vector3(cx + Math.cos(a) * radius, 0, cy + Math.sin(a) * radius));
    }
  });
  pts.push(pts[0].clone());
  return new THREE.BufferGeometry().setFromPoints(pts);
}

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _col = new THREE.Color();
const _neutralLight = new THREE.Color('#E8ECF5');
const _neutralDark = new THREE.Color('#232836');

function StackCameraFitter({
  targetRef,
}: {
  targetRef: React.RefObject<THREE.Group | null>;
}) {
  const { get, size } = useThree();

  useEffect(() => {
    const fit = () => {
      const { camera } = get();
      const obj = targetRef.current;
      if (!obj || !(camera instanceof THREE.PerspectiveCamera)) return;

      camera.aspect = Math.max(0.25, size.width / Math.max(1, size.height));
      camera.updateProjectionMatrix();

      obj.updateMatrixWorld(true);
      _box.setFromObject(obj);
      _box.getSize(_size);
      _box.getCenter(_center);

      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const halfTanV = Math.tan(fovRad / 2);
      const halfTanH = halfTanV * camera.aspect;
      const fill = 0.72;

      const distV = _size.y / 2 / (halfTanV * fill);
      const distH = _size.x / 2 / (halfTanH * fill);
      const distance = Math.max(distV, distH) + _size.z * 0.85;

      camera.position.set(
        _center.x + 2.8,
        _center.y + 2.15,
        _center.z + THREE.MathUtils.clamp(distance, 4.8, 10.5)
      );
      camera.lookAt(_center.x, _center.y - 0.05, _center.z);
    };

    fit();
    const { gl } = get();
    const ro = new ResizeObserver(fit);
    ro.observe(gl.domElement.parentElement ?? gl.domElement);
    return () => ro.disconnect();
  }, [get, size.width, size.height, targetRef]);

  return null;
}

function ExplodedArchitectureStack({
  activeLayerId,
  theme,
  isSoftwareGl,
  measureRef,
}: {
  activeLayerId: string;
  theme: 'light' | 'dark';
  isSoftwareGl: boolean;
  measureRef: React.RefObject<THREE.Group | null>;
}) {
  const layers = HOME_COPY.technologyLayers;
  const isDark = theme === 'dark';

  const groupRef = useRef<THREE.Group>(null);
  const layerRefs = useRef<Array<THREE.Group | null>>([]);
  const slabMats = useRef<Array<THREE.MeshPhysicalMaterial | null>>([]);
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);

  const activeIndex = Math.max(
    0,
    layers.findIndex((l) => l.id === activeLayerId)
  );

  const geos = useMemo(() => {
    const slab = createRoundedSlabGeo(2.8, 2.8, 0.24, 0.085);
    const frame = createRoundedFrameGeo(2.84, 2.84, 0.25);
    const nodeDot = new THREE.SphereGeometry(0.052, 14, 14);
    const guideRod = new THREE.CylinderGeometry(0.011, 0.011, 3.3, 10);
    const chip = new THREE.BoxGeometry(0.74, 0.032, 0.42);
    const chipSmall = new THREE.BoxGeometry(0.42, 0.032, 0.42);
    return { slab, frame, nodeDot, guideRod, chip, chipSmall };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.24) * 0.14;
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.055;
    }

    const baseSpacing = 0.72;
    const total = layers.length;

    for (let i = 0; i < total; i++) {
      const layerGroup = layerRefs.current[i];
      const mat = slabMats.current[i];
      const centeredIdx = total - 1 - i - (total - 1) / 2;
      const isActive = i === activeIndex;
      const explodeOffset = i < activeIndex ? 0.16 : i > activeIndex ? -0.16 : 0;
      const targetY = centeredIdx * baseSpacing + explodeOffset;
      const targetScale = isActive ? 1.045 : 0.985;

      if (layerGroup) {
        layerGroup.position.y = THREE.MathUtils.damp(layerGroup.position.y, targetY, 5, dt);
        layerGroup.scale.x = THREE.MathUtils.damp(layerGroup.scale.x, targetScale, 5, dt);
        layerGroup.scale.z = THREE.MathUtils.damp(layerGroup.scale.z, targetScale, 5, dt);
      }

      if (mat) {
        _col.set(layers[i].color);
        const targetTint = isActive ? _col : isDark ? _neutralDark : _neutralLight;
        mat.color.lerp(targetTint, 1 - Math.exp(-5 * dt));
        mat.emissive.lerp(isActive ? _col : _neutralDark, 1 - Math.exp(-5 * dt));
        mat.emissiveIntensity = THREE.MathUtils.damp(
          mat.emissiveIntensity,
          isActive ? (isDark ? 0.34 : 0.18) : 0,
          5,
          dt
        );
        mat.opacity = THREE.MathUtils.damp(
          mat.opacity,
          isActive ? (isDark ? 0.88 : 0.9) : isDark ? 0.56 : 0.68,
          5,
          dt
        );
      }
    }

    const conduitHalf = 1.12;
    const corners: Array<[number, number]> = [
      [-conduitHalf, -conduitHalf],
      [conduitHalf, -conduitHalf],
      [conduitHalf, conduitHalf],
      [-conduitHalf, conduitHalf],
    ];
    for (let i = 0; i < corners.length; i++) {
      const pulse = pulseRefs.current[i];
      if (!pulse) continue;
      const phase = ((t * 0.42 + i * 0.25) % 1) * 2 - 1;
      pulse.position.set(corners[i][0], phase * 1.55, corners[i][1]);
    }
  });

  const conduitHalf = 1.12;
  const corners: Array<[number, number]> = [
    [-conduitHalf, -conduitHalf],
    [conduitHalf, -conduitHalf],
    [conduitHalf, conduitHalf],
    [-conduitHalf, conduitHalf],
  ];

  return (
    <group ref={measureRef}>
      <group ref={groupRef}>
        {corners.map(([x, z], idx) => (
          <mesh key={`rod-${idx}`} geometry={geos.guideRod} position={[x, 0, z]}>
            <meshStandardMaterial
              color={isDark ? '#32384A' : '#CBD5E1'}
              metalness={0.8}
              roughness={0.35}
              transparent
              opacity={0.55}
            />
          </mesh>
        ))}

        {corners.map(([x, z], idx) => (
          <mesh
            key={`pulse-${idx}`}
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
            geometry={geos.nodeDot}
            position={[x, 0, z]}
          >
            <meshStandardMaterial
              color={layers[activeIndex]?.color || '#5846E8'}
              emissive={layers[activeIndex]?.color || '#5846E8'}
              emissiveIntensity={1.1}
              roughness={0.2}
              metalness={0.2}
            />
          </mesh>
        ))}

        {layers.map((layer, idx) => {
          const isActive = idx === activeIndex;
          const initialY = (layers.length - 1 - idx - (layers.length - 1) / 2) * 0.72;
          return (
            <group
              key={layer.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              position={[0, initialY, 0]}
            >
              <mesh geometry={geos.slab}>
                <meshPhysicalMaterial
                  ref={(el) => {
                    slabMats.current[idx] = el;
                  }}
                  color={isActive ? layer.color : isDark ? '#232836' : '#E8ECF5'}
                  metalness={isActive ? 0.35 : 0.25}
                  roughness={isSoftwareGl ? 0.26 : 0.18}
                  transparent
                  opacity={isActive ? 0.9 : isDark ? 0.56 : 0.68}
                  clearcoat={0.75}
                  clearcoatRoughness={0.14}
                  envMapIntensity={1.3}
                />
              </mesh>

              <lineLoop position={[0, 0.068, 0]} geometry={geos.frame}>
                <lineBasicMaterial
                  color={isActive ? layer.color : isDark ? '#4B5568' : '#94A3B8'}
                  transparent
                  opacity={isActive ? 0.95 : 0.55}
                />
              </lineLoop>

              <mesh geometry={geos.chip} position={[-0.48, 0.065, -0.34]}>
                <meshStandardMaterial
                  color={isActive ? '#FFFFFF' : isDark ? '#3B4254' : '#CBD5E1'}
                  transparent
                  opacity={isActive ? 0.75 : 0.45}
                  metalness={0.4}
                  roughness={0.25}
                />
              </mesh>
              <mesh geometry={geos.chipSmall} position={[0.52, 0.065, 0.38]}>
                <meshStandardMaterial
                  color={isActive ? '#FFFFFF' : isDark ? '#3B4254' : '#CBD5E1'}
                  transparent
                  opacity={isActive ? 0.7 : 0.4}
                  metalness={0.4}
                  roughness={0.25}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default function TechNetworkScene({
  activeLayerId = 'application',
  theme = 'light',
  paused = false,
}: {
  activeLayerId?: string;
  theme?: 'light' | 'dark';
  paused?: boolean;
}) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);
  const envRef = useRef<THREE.WebGLRenderTarget | null>(null);
  const measureRef = useRef<THREE.Group | null>(null);

  useEffect(() => () => envRef.current?.dispose(), []);

  const isDark = theme === 'dark';

  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [4.2, 2.8, 6.2], fov: 35, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: true }}
      style={{ background: 'transparent' }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = isDark ? 1.12 : 1.04;
        const pmrem = new THREE.PMREMGenerator(gl);
        const room = new RoomEnvironment();
        const target = pmrem.fromScene(room, 0.04);
        envRef.current = target;
        scene.environment = target.texture;
        room.dispose();
        pmrem.dispose();
      }}
    >
      <hemisphereLight
        args={[isDark ? '#E2E8FF' : '#FFFFFF', isDark ? '#0F131E' : '#DCE2F0', isDark ? 0.9 : 1.15]}
      />
      <directionalLight position={[5, 8, 5]} intensity={isDark ? 2.1 : 1.9} color="#FFFFFF" />
      <directionalLight position={[-5, 2, -4]} intensity={isDark ? 0.9 : 0.75} color="#8979FF" />

      <StackCameraFitter targetRef={measureRef} />
      <ExplodedArchitectureStack
        activeLayerId={activeLayerId}
        theme={theme}
        isSoftwareGl={isSoftwareGl}
        measureRef={measureRef}
      />
    </Canvas>
  );
}
