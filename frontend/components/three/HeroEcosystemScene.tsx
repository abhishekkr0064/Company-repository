'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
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
    const rendererStr = String(
      gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _targetCoreColor = new THREE.Color();
const _targetGlassTint = new THREE.Color();
const _targetAccentLight = new THREE.Color();
const _neutralCore = new THREE.Color('#6D5BFF');
const _neutralGlassLight = new THREE.Color('#DCE4F9');
const _neutralGlassDark = new THREE.Color('#A8B6F0');
const _neutralLight = new THREE.Color('#5846E8');
const _blueColor = new THREE.Color('#407BFF');
const _emeraldColor = new THREE.Color('#10B981');

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(16, 17, 24, 0.34)');
    grad.addColorStop(0.45, 'rgba(16, 17, 24, 0.14)');
    grad.addColorStop(0.75, 'rgba(16, 17, 24, 0.03)');
    grad.addColorStop(1, 'rgba(16, 17, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createSculptureGeometries() {
  const leftLegShape = new THREE.Shape();
  leftLegShape.moveTo(-1.38, -1.35);
  leftLegShape.lineTo(-0.82, -1.35);
  leftLegShape.lineTo(-0.08, 1.32);
  leftLegShape.lineTo(-0.46, 1.32);
  leftLegShape.closePath();

  const leftLegGeo = new THREE.ExtrudeGeometry(leftLegShape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelSegments: 4,
    curveSegments: 12,
  });
  leftLegGeo.translate(0, 0, -0.24);

  const rightLegShape = new THREE.Shape();
  rightLegShape.moveTo(0.82, -1.35);
  rightLegShape.lineTo(1.38, -1.35);
  rightLegShape.lineTo(0.46, 1.32);
  rightLegShape.lineTo(0.08, 1.32);
  rightLegShape.closePath();

  const rightLegGeo = new THREE.ExtrudeGeometry(rightLegShape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelSegments: 4,
    curveSegments: 12,
  });
  rightLegGeo.translate(0, 0, -0.24);

  const rearArchShape = new THREE.Shape();
  rearArchShape.moveTo(-1.12, -1.16);
  rearArchShape.lineTo(-0.78, -1.16);
  rearArchShape.lineTo(0, 1.18);
  rearArchShape.lineTo(0.78, -1.16);
  rearArchShape.lineTo(1.12, -1.16);
  rearArchShape.lineTo(0.24, 1.44);
  rearArchShape.lineTo(-0.24, 1.44);
  rearArchShape.closePath();

  const rearSpineGeo = new THREE.ExtrudeGeometry(rearArchShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 3,
  });
  rearSpineGeo.translate(0, 0, -0.44);

  const crossbarShape = new THREE.Shape();
  crossbarShape.moveTo(-0.76, -0.48);
  crossbarShape.lineTo(0.76, -0.48);
  crossbarShape.lineTo(0.64, -0.14);
  crossbarShape.lineTo(-0.64, -0.14);
  crossbarShape.closePath();

  const crossbarGeo = new THREE.ExtrudeGeometry(crossbarShape, {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.045,
    bevelSegments: 4,
  });
  crossbarGeo.translate(0, 0, -0.25);

  const apexShape = new THREE.Shape();
  apexShape.moveTo(-0.44, 1.16);
  apexShape.lineTo(0, 1.56);
  apexShape.lineTo(0.44, 1.16);
  apexShape.lineTo(0.24, 1.02);
  apexShape.lineTo(0, 1.24);
  apexShape.lineTo(-0.24, 1.02);
  apexShape.closePath();

  const apexGeo = new THREE.ExtrudeGeometry(apexShape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 4,
  });
  apexGeo.translate(0, 0, -0.28);

  const crystalCoreGeo = new THREE.OctahedronGeometry(0.32, 0);
  crystalCoreGeo.scale(0.68, 1.52, 0.54);

  const blueArcGeo = new THREE.TorusGeometry(2.06, 0.022, 16, 128, Math.PI * 1.18);
  const emeraldArcGeo = new THREE.TorusGeometry(2.3, 0.02, 16, 128, Math.PI * 1.08);
  const markerGeo = new THREE.OctahedronGeometry(0.11, 0);
  const innerRingGeo = new THREE.TorusGeometry(1.76, 0.01, 12, 96);

  return {
    leftLegGeo,
    rightLegGeo,
    rearSpineGeo,
    crossbarGeo,
    apexGeo,
    crystalCoreGeo,
    blueArcGeo,
    emeraldArcGeo,
    markerGeo,
    innerRingGeo,
  };
}

function CameraFitter({
  targetRef,
  fillRatio = 0.72,
}: {
  targetRef: React.RefObject<THREE.Group | null>;
  fillRatio?: number;
}) {
  const { get, size } = useThree();

  useEffect(() => {
    const fitCamera = () => {
      const { camera } = get();
      const obj = targetRef.current;
      if (!obj || !(camera instanceof THREE.PerspectiveCamera)) return;

      camera.aspect = Math.max(0.25, size.width / Math.max(1, size.height));
      camera.updateProjectionMatrix();

      const prevRotX = obj.rotation.x;
      const prevRotY = obj.rotation.y;
      const prevRotZ = obj.rotation.z;
      const prevPosY = obj.position.y;
      obj.rotation.set(0.08, -0.24, 0);
      obj.position.set(0, 0, 0);
      obj.updateMatrixWorld(true);

      _box.setFromObject(obj);
      _box.getSize(_size);
      _box.getCenter(_center);

      obj.rotation.set(prevRotX, prevRotY, prevRotZ);
      obj.position.set(0, prevPosY, 0);
      obj.updateMatrixWorld(true);

      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const halfTanV = Math.tan(fovRad / 2);
      const halfTanH = halfTanV * camera.aspect;

      const distV = _size.y / 2 / (halfTanV * fillRatio);
      const distH = _size.x / 2 / (halfTanH * fillRatio);
      const depthPad = _size.z * 0.65;
      const distance = Math.max(distV, distH) + depthPad;

      camera.position.set(
        _center.x * 0.15,
        0.08,
        THREE.MathUtils.clamp(distance, 4.4, 12.5)
      );
      camera.lookAt(0, 0, 0);
    };

    fitCamera();

    const { gl } = get();
    const ro = new ResizeObserver(fitCamera);
    ro.observe(gl.domElement.parentElement ?? gl.domElement);
    return () => ro.disconnect();
  }, [get, size.width, size.height, targetRef, fillRatio]);

  return null;
}

function ArchitecturalARig({
  activeProductSlug,
  theme,
  config,
  isSoftwareGl,
  isMobileViewport,
  measureRef,
}: {
  activeProductSlug: string | null;
  theme: 'light' | 'dark';
  config: EcosystemAnimationConfig;
  isSoftwareGl: boolean;
  isMobileViewport: boolean;
  measureRef: React.RefObject<THREE.Group | null>;
}) {
  const animGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glassMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const blueArcGroupRef = useRef<THREE.Group>(null);
  const emeraldArcGroupRef = useRef<THREE.Group>(null);
  const blueArcMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const emeraldArcMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);

  const pointerTarget = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const activeSlugRef = useRef<string | null>(activeProductSlug);
  useEffect(() => {
    activeSlugRef.current = activeProductSlug;
  }, [activeProductSlug]);

  const geos = useMemo(() => createSculptureGeometries(), []);
  const shadowTex = useMemo(() => createContactShadowTexture(), []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      shadowTex.dispose();
    };
  }, [geos, shadowTex]);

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

  const animSpeed = config.animationSpeed ?? 1;
  const rotSpeed = config.rotationSpeed ?? 1;
  const isDark = theme === 'dark';

  const primaryMetalColor = isDark ? '#DCE2EE' : '#262B38';
  const secondaryMetalColor = isDark ? '#9DA7BD' : '#586073';
  const rearSpineColor = isDark ? '#32384A' : '#13161E';
  const ringColor = isDark ? '#6E7790' : '#A9B1C2';

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime * animSpeed;
    const slug = activeSlugRef.current;

    const isBlue = slug === 'scholastica-erp';
    const isEmerald = slug === 'workventory';

    if (animGroupRef.current) {
      const floatY = Math.sin(t * 0.72) * 0.085;
      const idleRotY = -0.24 + Math.sin(t * 0.34) * 0.14 * rotSpeed;
      const idleRotX = 0.07 + Math.cos(t * 0.28) * 0.04;

      const mouseInfluenceX = config.mouseInteraction !== false ? pointerTarget.current.y * 0.12 : 0;
      const mouseInfluenceY = config.mouseInteraction !== false ? pointerTarget.current.x * 0.26 : 0;
      const scrollRot = scrollProgress.current * 0.32;

      const productBiasY = isBlue ? -0.18 : isEmerald ? 0.2 : 0;

      animGroupRef.current.position.y = THREE.MathUtils.damp(
        animGroupRef.current.position.y,
        floatY,
        3.5,
        dt
      );
      animGroupRef.current.rotation.y = THREE.MathUtils.damp(
        animGroupRef.current.rotation.y,
        idleRotY + mouseInfluenceY + productBiasY + scrollRot * 0.45,
        3.2,
        dt
      );
      animGroupRef.current.rotation.x = THREE.MathUtils.damp(
        animGroupRef.current.rotation.x,
        idleRotX + mouseInfluenceX + scrollRot * 0.18,
        3.2,
        dt
      );
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = t * 0.48 * rotSpeed;
      coreMeshRef.current.position.y = 0.34 + Math.sin(t * 1.15) * 0.05;
    }

    if (blueArcGroupRef.current) {
      blueArcGroupRef.current.rotation.z = 0.35 + t * 0.08 * rotSpeed;
    }
    if (emeraldArcGroupRef.current) {
      emeraldArcGroupRef.current.rotation.z = -1.75 - t * 0.065 * rotSpeed;
    }

    _targetCoreColor.copy(isBlue ? _blueColor : isEmerald ? _emeraldColor : _neutralCore);
    _targetGlassTint.copy(
      isBlue
        ? _blueColor
        : isEmerald
          ? _emeraldColor
          : isDark
            ? _neutralGlassDark
            : _neutralGlassLight
    );
    _targetAccentLight.copy(isBlue ? _blueColor : isEmerald ? _emeraldColor : _neutralLight);

    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(_targetCoreColor, 1 - Math.exp(-5 * dt));
      coreMatRef.current.emissive.lerp(_targetCoreColor, 1 - Math.exp(-5 * dt));
      const targetIntensity = (isBlue || isEmerald ? 1.1 : 0.72) + Math.sin(t * 1.4) * 0.12;
      coreMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        coreMatRef.current.emissiveIntensity,
        targetIntensity,
        4,
        dt
      );
    }

    if (glassMatRef.current) {
      glassMatRef.current.color.lerp(_targetGlassTint, 1 - Math.exp(-4 * dt));
    }

    if (accentLightRef.current) {
      accentLightRef.current.color.lerp(_targetAccentLight, 1 - Math.exp(-5 * dt));
      accentLightRef.current.intensity = THREE.MathUtils.damp(
        accentLightRef.current.intensity,
        isBlue || isEmerald ? (isDark ? 3.2 : 2.6) : isDark ? 2.1 : 1.5,
        4,
        dt
      );
    }

    if (blueArcMatRef.current) {
      blueArcMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        blueArcMatRef.current.emissiveIntensity,
        isBlue ? 1.15 : isEmerald ? 0.12 : 0.36,
        5,
        dt
      );
    }

    if (emeraldArcMatRef.current) {
      emeraldArcMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        emeraldArcMatRef.current.emissiveIntensity,
        isEmerald ? 1.15 : isBlue ? 0.12 : 0.32,
        5,
        dt
      );
    }
  });

  return (
    <group>
      <pointLight
        ref={accentLightRef}
        position={[0.2, 0.25, 1.4]}
        intensity={isDark ? 2.1 : 1.5}
        distance={7.5}
        color="#5846E8"
      />

      <group ref={animGroupRef} rotation={[0.07, -0.24, 0]}>
        <group ref={measureRef}>
          <mesh geometry={geos.rearSpineGeo}>
            <meshStandardMaterial
              color={rearSpineColor}
              metalness={0.86}
              roughness={0.34}
              envMapIntensity={1.15}
            />
          </mesh>

          <mesh geometry={geos.leftLegGeo}>
            <meshPhysicalMaterial
              color={primaryMetalColor}
              metalness={isDark ? 0.88 : 0.78}
              roughness={isDark ? 0.2 : 0.26}
              clearcoat={0.55}
              clearcoatRoughness={0.18}
              envMapIntensity={isDark ? 1.5 : 1.25}
            />
          </mesh>

          <mesh geometry={geos.rightLegGeo}>
            <meshPhysicalMaterial
              color={primaryMetalColor}
              metalness={isDark ? 0.88 : 0.78}
              roughness={isDark ? 0.2 : 0.26}
              clearcoat={0.55}
              clearcoatRoughness={0.18}
              envMapIntensity={isDark ? 1.5 : 1.25}
            />
          </mesh>

          <mesh geometry={geos.apexGeo}>
            <meshPhysicalMaterial
              color={secondaryMetalColor}
              metalness={0.92}
              roughness={0.16}
              clearcoat={0.8}
              clearcoatRoughness={0.12}
              envMapIntensity={1.65}
            />
          </mesh>

          <mesh geometry={geos.crossbarGeo}>
            <meshPhysicalMaterial
              ref={glassMatRef}
              color={isDark ? '#A8B6F0' : '#DCE4F9'}
              metalness={0.04}
              roughness={isSoftwareGl ? 0.16 : 0.12}
              transparent
              opacity={isSoftwareGl ? (isDark ? 0.56 : 0.46) : isDark ? 0.86 : 0.78}
              transmission={isSoftwareGl ? 0 : 0.74}
              thickness={0.7}
              ior={1.52}
              clearcoat={1}
              clearcoatRoughness={0.06}
              envMapIntensity={1.7}
            />
          </mesh>

          <mesh ref={coreMeshRef} geometry={geos.crystalCoreGeo} position={[0, 0.34, 0.04]}>
            <meshStandardMaterial
              ref={coreMatRef}
              color="#6D5BFF"
              emissive="#6D5BFF"
              emissiveIntensity={0.72}
              metalness={0.35}
              roughness={0.14}
            />
          </mesh>

          {!isMobileViewport && (
            <mesh geometry={geos.innerRingGeo} rotation={[Math.PI * 0.44, 0.18, 0.05]}>
              <meshStandardMaterial
                color={ringColor}
                metalness={0.85}
                roughness={0.28}
                transparent
                opacity={isDark ? 0.42 : 0.5}
              />
            </mesh>
          )}

          <group ref={blueArcGroupRef} rotation={[Math.PI * 0.34, -0.28, 0.35]}>
            <mesh geometry={geos.blueArcGeo}>
              <meshStandardMaterial
                ref={blueArcMatRef}
                color="#407BFF"
                emissive="#407BFF"
                emissiveIntensity={0.36}
                metalness={0.75}
                roughness={0.22}
              />
            </mesh>
            <mesh geometry={geos.markerGeo} position={[2.06, 0, 0]}>
              <meshStandardMaterial
                color="#407BFF"
                emissive="#407BFF"
                emissiveIntensity={0.85}
                metalness={0.5}
                roughness={0.15}
              />
            </mesh>
          </group>

          <group ref={emeraldArcGroupRef} rotation={[-Math.PI * 0.36, 0.32, -1.75]}>
            <mesh geometry={geos.emeraldArcGeo}>
              <meshStandardMaterial
                ref={emeraldArcMatRef}
                color="#10B981"
                emissive="#10B981"
                emissiveIntensity={0.32}
                metalness={0.75}
                roughness={0.22}
              />
            </mesh>
            <mesh geometry={geos.markerGeo} position={[2.3, 0, 0]}>
              <meshStandardMaterial
                color="#10B981"
                emissive="#10B981"
                emissiveIntensity={0.85}
                metalness={0.5}
                roughness={0.15}
              />
            </mesh>
          </group>
        </group>
      </group>

      <mesh position={[0, -2.02, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[4.2, 2.4, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={isDark ? 0.45 : 0.65}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function HeroEcosystemScene({
  activeProductSlug = null,
  theme = 'light',
  config,
  isMobileViewport = false,
  paused = false,
  onContextLost,
}: {
  products?: EcosystemProductNode[];
  activeProductSlug?: string | null;
  theme?: 'light' | 'dark';
  config: EcosystemAnimationConfig;
  isMobileViewport?: boolean;
  paused?: boolean;
  onContextLost?: () => void;
}) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);
  const envTargetRef = useRef<THREE.WebGLRenderTarget | null>(null);
  const measureRef = useRef<THREE.Group | null>(null);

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

  const isDark = theme === 'dark';

  return (
    <Canvas
      dpr={dpr}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [0, 0.1, 6.4], fov: 36, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: true,
        premultipliedAlpha: true,
      }}
      style={{ background: 'transparent' }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = isDark ? 1.15 : 1.08;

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
      <hemisphereLight
        args={[isDark ? '#D6DEFF' : '#FFFFFF', isDark ? '#141824' : '#DCE2F0', isDark ? 0.95 : 1.2]}
      />
      <directionalLight position={[5.5, 6.5, 6]} intensity={isDark ? 2.4 : 2.2} color="#FFFFFF" />
      <directionalLight
        position={[-6, 1.5, -3]}
        intensity={isDark ? 1.35 : 1.0}
        color={isDark ? '#8979FF' : '#B9C8FF'}
      />
      <directionalLight position={[2.5, -4, 3]} intensity={isDark ? 0.8 : 0.55} color="#A8C4FF" />

      <CameraFitter targetRef={measureRef} fillRatio={isMobileViewport ? 0.72 : 0.74} />
      <ArchitecturalARig
        activeProductSlug={activeProductSlug}
        theme={theme}
        config={config}
        isSoftwareGl={isSoftwareGl}
        isMobileViewport={isMobileViewport}
        measureRef={measureRef}
      />
    </Canvas>
  );
}
