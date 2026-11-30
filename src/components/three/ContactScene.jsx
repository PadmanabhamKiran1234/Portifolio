import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Subtle contact-section backdrop: a slowly breathing wireframe sphere inside
 * a drift of particles. Deliberately restrained — it must never compete with
 * the form sitting on top of it.
 */

function WireSphere() {
  const meshRef = useRef(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    meshRef.current.rotation.y += delta * 0.12;
    meshRef.current.rotation.x = THREE.MathUtils.damp(
      meshRef.current.rotation.x,
      pointer.y * 0.22,
      2,
      delta,
    );
    meshRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.02);
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.55, 2]} />
        <meshBasicMaterial wireframe color="#4285ff" transparent opacity={0.16} toneMapped={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#0c1018"
          roughness={0.25}
          metalness={0.9}
          emissive="#875bff"
          emissiveIntensity={0.3}
        />
      </mesh>
      <pointLight color="#875bff" intensity={5} distance={6} decay={2} />
    </group>
  );
}

function Dust() {
  const points = useRef(null);
  const positions = useMemo(() => {
    const n = 260;
    const arr = new Float32Array(n * 3);
    let seed = 19;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rnd() - 0.5) * 9;
      arr[i * 3 + 1] = (rnd() - 0.5) * 5;
      arr[i * 3 + 2] = (rnd() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (points.current) points.current.rotation.y = clock.elapsedTime * 0.03;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#7fb2ff"
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

export default function ContactScene({ reducedMotion = false, mobile = false }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.2] : [1, 1.5]}
      camera={{ fov: 50, position: [0, 0, 5.2], near: 0.1, far: 20 }}
      gl={{ antialias: false, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.5} />
      <Suspense fallback={null}>
        <WireSphere />
        <Dust />
      </Suspense>
    </Canvas>
  );
}
