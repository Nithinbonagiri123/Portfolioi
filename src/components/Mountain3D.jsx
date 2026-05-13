import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';

function Terrain() {
  const groupRef = useRef(null);

  // Build a low-poly mountain mesh — radial peak + simplex noise displacement
  const geometry = useMemo(() => {
    const SIZE = 60;
    const SEG = 90;
    const geo = new THREE.PlaneGeometry(SIZE, SIZE * 0.7, SEG, Math.floor(SEG * 0.7));
    const noise2 = createNoise2D();
    const noise3 = createNoise2D();
    const positions = geo.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);

      // Radial falloff — central peak shape
      const r = Math.sqrt(x * x + y * y);
      const peak = Math.max(0, 1 - r / 22) ** 1.4 * 14;

      // Coarse ridge noise
      const ridge = Math.abs(noise2(x * 0.06, y * 0.06)) * 6 * Math.max(0, 1 - r / 30);

      // Fine detail
      const detail = noise3(x * 0.25, y * 0.25) * 1.2;

      // Edge dampening — flatten outer edge
      const edge = Math.max(0, 1 - r / 28);

      positions.setZ(i, (peak + ridge + detail) * edge - 1);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  // Subtle camera-anchored "breathing" — a tiny rotation drift, not a spin
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = Math.sin(t * 0.12) * 0.03;
    groupRef.current.position.y = -2 + Math.sin(t * 0.18) * 0.15;
  });

  return (
    <group ref={groupRef} rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -2, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#1a1410"
          flatShading
          metalness={0.15}
          roughness={0.85}
          emissive="#0a0e18"
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* Snow/gold tint mesh — subtle highlight on peak */}
      <mesh geometry={geometry} position={[0, 0, 0.1]}>
        <meshStandardMaterial
          color="#d4a574"
          flatShading
          metalness={0.3}
          roughness={0.6}
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.15} color="#9aa8c0" />
      {/* Warm sun from upper-right */}
      <directionalLight
        position={[14, 10, 8]}
        intensity={2.4}
        color="#f0d9a8"
      />
      {/* Cool rim from upper-left */}
      <directionalLight
        position={[-10, 6, -4]}
        intensity={0.6}
        color="#7a92b8"
      />
      {/* Warm fill from below */}
      <pointLight
        position={[0, -2, 6]}
        intensity={0.8}
        color="#d4a574"
        distance={20}
      />
    </>
  );
}

export default function Mountain3D() {
  // Pause render loop when the hero is offscreen — saves GPU
  const wrapRef = useRef(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'never'}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        camera={{ position: [0, 4, 18], fov: 45 }}
      >
        <Lights />
        <Terrain />
        <fog attach="fog" args={['#0a0e18', 18, 38]} />
      </Canvas>
    </div>
  );
}
