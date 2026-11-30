import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function OrbitalCore({ reducedMotion }) {
  const assembly = useRef(null);
  const orbit = useRef(null);

  useFrame(({ pointer, clock }, delta) => {
    if (reducedMotion) return;

    if (assembly.current) {
      assembly.current.rotation.y += delta * 0.17;
      assembly.current.rotation.x = THREE.MathUtils.damp(
        assembly.current.rotation.x,
        pointer.y * 0.16,
        2.4,
        delta,
      );
      assembly.current.rotation.z = THREE.MathUtils.damp(
        assembly.current.rotation.z,
        -pointer.x * 0.16,
        2.4,
        delta,
      );
      assembly.current.position.y = Math.sin(clock.elapsedTime * 0.55) * 0.045;
    }

    if (orbit.current) orbit.current.rotation.z -= delta * 0.12;
  });

  return (
    <group>
      <group ref={assembly}>
        <mesh>
          <icosahedronGeometry args={[0.94, 1]} />
          <meshPhysicalMaterial
            color="#68dfff"
            emissive="#073849"
            emissiveIntensity={0.75}
            metalness={0.42}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
            transparent
            opacity={0.82}
          />
        </mesh>
        <mesh scale={1.012}>
          <icosahedronGeometry args={[0.94, 1]} />
          <meshBasicMaterial color="#b4f7ff" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh scale={0.38}>
          <icosahedronGeometry args={[0.94, 1]} />
          <meshStandardMaterial
            color="#7a6aff"
            emissive="#694dff"
            emissiveIntensity={1.4}
            metalness={0.7}
            roughness={0.24}
          />
        </mesh>
      </group>

      <group ref={orbit}>
        <mesh rotation={[0.84, 0.18, 0.42]}>
          <torusGeometry args={[1.42, 0.009, 8, 160]} />
          <meshBasicMaterial color="#52e9ff" transparent opacity={0.65} />
        </mesh>
        <mesh rotation={[1.2, 0.52, -0.5]}>
          <torusGeometry args={[1.68, 0.004, 8, 160]} />
          <meshBasicMaterial color="#977bff" transparent opacity={0.48} />
        </mesh>
      </group>

      <mesh position={[1.12, 0.9, 0.1]}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshBasicMaterial color="#b6fbff" />
      </mesh>
      <mesh position={[-1.42, -0.56, 0.2]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="#a28cff" />
      </mesh>
    </group>
  );
}

export default function OrbitalScene({ reducedMotion = false, mobile = false }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 36, near: 0.1, far: 30 }}
      gl={{ antialias: !mobile, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <ambientLight intensity={0.55} color="#b5caff" />
      <pointLight position={[-3, 2, 3]} intensity={46} color="#00d4ff" />
      <pointLight position={[3, -1.5, 1]} intensity={30} color="#875bff" />
      <pointLight position={[0, 3, -2]} intensity={22} color="#d5faff" />
      <Sparkles
        count={mobile ? 34 : 62}
        scale={[4.5, 4.5, 2.5]}
        size={2}
        speed={reducedMotion ? 0 : 0.2}
        opacity={0.55}
        color="#8beeff"
      />
      <OrbitalCore reducedMotion={reducedMotion} />
    </Canvas>
  );
}
