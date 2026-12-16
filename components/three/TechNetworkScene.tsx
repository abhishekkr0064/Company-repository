'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function NetworkLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () => [
      { pos: [0, 0, 0] as [number, number, number], color: '#635BFF', scale: 0.42 },
      { pos: [-2.1, 0.7, 0.5] as [number, number, number], color: '#2563EB', scale: 0.3 },
      { pos: [2.1, -0.5, 0.4] as [number, number, number], color: '#10B981', scale: 0.3 },
      { pos: [-1.4, -1.1, -0.8] as [number, number, number], color: '#00D4FF', scale: 0.24 },
      { pos: [1.5, 1.0, -0.7] as [number, number, number], color: '#A855F7', scale: 0.24 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.22;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <group key={i} position={node.pos}>
          <mesh>
            <octahedronGeometry args={[node.scale, 0]} />
            <meshStandardMaterial
              color={node.color}
              metalness={0.8}
              roughness={0.22}
              emissive={node.color}
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[node.scale * 1.55, 0.018, 12, 42]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}
      <mesh rotation={[Math.PI / 2, 0.15, 0]}>
        <torusGeometry args={[2.35, 0.015, 12, 96]} />
        <meshStandardMaterial color="#635BFF" metalness={0.8} roughness={0.3} emissive="#635BFF" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}

export default function TechNetworkScene() {
  const envRef = useRef<THREE.WebGLRenderTarget | null>(null);
  useEffect(() => () => envRef.current?.dispose(), []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.8, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl, scene }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        const pmrem = new THREE.PMREMGenerator(gl);
        const room = new RoomEnvironment();
        const target = pmrem.fromScene(room, 0.04);
        envRef.current = target;
        scene.environment = target.texture;
        room.dispose();
        pmrem.dispose();
      }}
    >
      <hemisphereLight args={['#00D4FF', '#0F172A', 0.7]} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} />
      <NetworkLattice />
    </Canvas>
  );
}
