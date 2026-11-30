import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/**
 * Ambient dust motes drifting through the studio light.
 * One Points object — a single draw call regardless of count.
 */
export default function Particles({ count = 420, animate = true }) {
  const pointsRef = useRef(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    // Deterministic distribution so the room looks identical on every reload.
    let seed = 42;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rnd() - 0.5) * 9;
      positions[i * 3 + 1] = rnd() * 3.6;
      positions[i * 3 + 2] = (rnd() - 0.5) * 7 - 0.5;
      speeds[i] = 0.04 + rnd() * 0.12;
    }
    return { positions, speeds };
  }, [count]);

  useFrame(({ clock }) => {
    if (!animate || !pointsRef.current) return;
    const t = clock.elapsedTime;
    const attr = pointsRef.current.geometry.attributes.position;
    const arr = attr.array;
    for (let i = 0; i < count; i++) {
      const iy = i * 3 + 1;
      arr[iy] += speeds[i] * 0.0035;
      if (arr[iy] > 3.8) arr[iy] = -0.2;
    }
    attr.needsUpdate = true;
    pointsRef.current.rotation.y = t * 0.012;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.014}
        color="#7fb2ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}
