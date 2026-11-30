import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A procedurally-built seated developer.
 *
 * Everything is composed from primitives with PBR materials rather than an
 * external GLB, which keeps the hero fully self-hosted, tiny and impossible to
 * break with a dead CDN link. The proportions are deliberately human-scaled
 * (metres) and the pose is built around an actual desk height of 0.74m.
 *
 * To swap in a scanned/rigged character later: drop the GLB in
 * `public/models/` and set `heroModelUrl` in `src/data/portfolio.js`. The
 * <HeroScene /> wrapper will prefer the model and fall back to this rig.
 */

const SKIN = '#c08b6e';
const SKIN_SHADOW = '#a06f56';
const HOODIE = '#171b27';
const HOODIE_HI = '#20263a';
const PANTS = '#0f131c';
const SHOE = '#0b0d12';
const HAIR = '#12131a';

/** Small helper: a limb capsule oriented by rotation. */
function Limb({ radius, length, color, roughness = 0.85, ...props }) {
  return (
    <mesh castShadow {...props}>
      <capsuleGeometry args={[radius, length, 6, 14]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={0.04} />
    </mesh>
  );
}

export default function Developer({ animate = true, quality = 'high' }) {
  const rootRef = useRef(null);
  const chestRef = useRef(null);
  const headRef = useRef(null);
  const armLRef = useRef(null);
  const armRRef = useRef(null);

  const segments = quality === 'low' ? 10 : 18;

  useFrame(({ clock }) => {
    if (!animate) return;
    const t = clock.elapsedTime;

    // Breathing — chest rises and the shoulders lift a touch.
    if (chestRef.current) {
      chestRef.current.scale.y = 1 + Math.sin(t * 1.15) * 0.012;
      chestRef.current.rotation.x = -0.18 + Math.sin(t * 1.15) * 0.008;
    }
    // Slow head drift, like reading between two screens.
    if (headRef.current) {
      headRef.current.rotation.y = -0.32 + Math.sin(t * 0.42) * 0.10;
      headRef.current.rotation.x = 0.06 + Math.sin(t * 0.31) * 0.035;
    }
    // Micro-typing motion in the forearms.
    if (armLRef.current) armLRef.current.rotation.z = Math.sin(t * 6.2) * 0.014;
    if (armRRef.current) armRRef.current.rotation.z = Math.sin(t * 6.2 + 1.6) * 0.014;
  });

  return (
    <group ref={rootRef} position={[0, 0.5, 0.62]}>
      {/* ------------------------------------------------------------------ */}
      {/* PELVIS + LEGS                                                       */}
      {/* ------------------------------------------------------------------ */}
      <mesh position={[0, 0.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.33, 0.19, 0.26]} />
        <meshStandardMaterial color={PANTS} roughness={0.9} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={`leg-${side}`}>
          {/* Thigh — horizontal, pointing forward (-z) */}
          <group position={[side * 0.105, -0.02, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <Limb radius={0.088} length={0.24} color={PANTS} position={[0, 0.21, 0]} />
          </group>
          {/* Knee → ankle */}
          <group position={[side * 0.105, -0.02, -0.4]}>
            <Limb radius={0.072} length={0.28} color={PANTS} position={[0, -0.21, 0]} />
            {/* Foot */}
            <mesh position={[0, -0.425, -0.1]} castShadow receiveShadow>
              <boxGeometry args={[0.1, 0.07, 0.25]} />
              <meshStandardMaterial color={SHOE} roughness={0.7} metalness={0.05} />
            </mesh>
          </group>
        </group>
      ))}

      {/* ------------------------------------------------------------------ */}
      {/* TORSO                                                               */}
      {/* ------------------------------------------------------------------ */}
      <group ref={chestRef} position={[0, 0.06, 0]} rotation={[-0.18, 0, 0]}>
        {/* Hoodie body */}
        <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.168, 0.28, Math.min(8, segments), segments]} />
          <meshStandardMaterial color={HOODIE} roughness={0.94} metalness={0.02} />
        </mesh>

        {/* Hood bunched behind the neck */}
        <mesh position={[0, 0.46, 0.09]} rotation={[0.5, 0, 0]} castShadow>
          <torusGeometry args={[0.108, 0.055, 10, segments, Math.PI * 1.25]} />
          <meshStandardMaterial color={HOODIE_HI} roughness={0.95} />
        </mesh>

        {/* Zipper detail */}
        <mesh position={[0, 0.28, -0.168]}>
          <boxGeometry args={[0.008, 0.34, 0.006]} />
          <meshStandardMaterial
            color="#3a4258"
            roughness={0.3}
            metalness={0.9}
            emissive="#4285ff"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.062, 0.09, 12]} />
          <meshStandardMaterial color={SKIN_SHADOW} roughness={0.72} />
        </mesh>

        {/* ---------------------------------------------------------------- */}
        {/* HEAD                                                              */}
        {/* ---------------------------------------------------------------- */}
        <group ref={headRef} position={[0, 0.66, 0]}>
          {/* Skull */}
          <mesh castShadow>
            <sphereGeometry args={[0.113, segments, segments]} />
            <meshStandardMaterial color={SKIN} roughness={0.68} metalness={0.02} />
          </mesh>
          {/* Jaw / chin volume */}
          <mesh position={[0, -0.062, -0.026]} scale={[0.86, 0.72, 0.88]} castShadow>
            <sphereGeometry args={[0.1, segments, segments]} />
            <meshStandardMaterial color={SKIN} roughness={0.68} />
          </mesh>
          {/* Hair cap */}
          <mesh position={[0, 0.028, 0.008]} scale={[1.03, 0.92, 1.04]} castShadow>
            <sphereGeometry args={[0.115, segments, segments, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color={HAIR} roughness={0.82} />
          </mesh>
          {/* Ears */}
          {[-1, 1].map((s) => (
            <mesh key={`ear-${s}`} position={[s * 0.112, -0.005, 0.004]} castShadow>
              <sphereGeometry args={[0.026, 10, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.7} />
            </mesh>
          ))}
          {/* Subtle cyan rim on the cheek nearest camera */}
          <pointLight position={[0.22, 0.04, 0.2]} intensity={0.1} distance={0.32} color="#00d4ff" />
        </group>

        {/* ---------------------------------------------------------------- */}
        {/* ARMS                                                              */}
        {/* ---------------------------------------------------------------- */}
        {[
          { side: -1, ref: armLRef, seed: 0 },
          { side: 1, ref: armRRef, seed: 1.6 },
        ].map(({ side, ref }) => (
          <group key={`arm-${side}`} ref={ref}>
            {/* Upper arm: shoulder → elbow, angled forward/down */}
            <group position={[side * 0.198, 0.44, 0]} rotation={[0.45, 0, side * 0.06]}>
              <Limb radius={0.054} length={0.175} color={HOODIE} position={[0, -0.14, 0]} />
            </group>

            {/* Forearm: elbow → hands on the keyboard */}
            <group position={[side * 0.198, 0.19, -0.115]} rotation={[-1.47, 0, 0]}>
              <Limb radius={0.044} length={0.13} color={HOODIE_HI} position={[0, 0.115, 0]} />
              {/* Hand */}
              <mesh position={[0, 0.25, 0]} castShadow>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial color={SKIN} roughness={0.7} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}
