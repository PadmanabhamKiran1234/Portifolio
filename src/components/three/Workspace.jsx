import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import Monitor from './Monitor';
import Developer from './Developer';

/**
 * Optional GLB character. Only rendered when `site.heroModelUrl` is set, so the
 * default build never requests a model that might not exist. Any load failure
 * is caught by the ErrorBoundary wrapping the hero and falls back to the
 * procedural rig.
 */
function ModelCharacter({ url, config }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (obj.material) obj.material.envMapIntensity = 0.9;
      }
    });
  }, [model]);

  return (
    <primitive
      object={model}
      scale={config.scale}
      position={config.position}
      rotation={config.rotation}
    />
  );
}

/**
 * The full developer workstation: desk, ergonomic chair, dual monitors,
 * keyboard, mouse, tower and a few lived-in props. Coordinates are in metres
 * and anchored to a standard 0.74m desk height so the seated rig lines up.
 */

const DESK_TOP_Y = 0.74;
const DESK_SURFACE_Y = 0.765;

function Chair() {
  return (
    <group position={[0, 0, 0.62]}>
      {/* Seat pan — kept deliberately small and matte; at this camera angle it
          should read as a dark stool under the figure, never a bright slab. */}
      <mesh position={[0, 0.412, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.05, 0.4]} />
        <meshStandardMaterial color="#060810" roughness={1} metalness={0} />
      </mesh>
      {/* Seat edge highlight */}
      <mesh position={[0, 0.438, 0.03]}>
        <boxGeometry args={[0.36, 0.003, 0.34]} />
        <meshStandardMaterial color="#0d1119" roughness={0.85} />
      </mesh>

      {/*
       * No backrest: the camera sits behind the seated developer, so a backrest
       * would always occlude the character. The seat pan and pedestal read as
       * a chair from this angle without hiding the subject.
       */}

      {/* Gas lift */}
      <mesh position={[0, 0.24, 0.04]} castShadow>
        <cylinderGeometry args={[0.032, 0.038, 0.34, 12]} />
        <meshStandardMaterial color="#2a3040" roughness={0.35} metalness={0.85} />
      </mesh>

      {/* Five-star base */}
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[0, 0.06, 0.15]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <boxGeometry args={[0.045, 0.3, 0.032]} />
              <meshStandardMaterial color="#1a1f2b" roughness={0.4} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.034, 0.29]} castShadow>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshStandardMaterial color="#0c0e14" roughness={0.6} metalness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Keyboard() {
  const keysRef = useRef(null);

  // Keys are drawn as one instanced-looking grid built from a single geometry
  // clone set to keep the draw count reasonable.
  return (
    <group position={[0, DESK_SURFACE_Y + 0.012, 0.18]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.022, 0.155]} />
        <meshStandardMaterial color="#0d1018" roughness={0.55} metalness={0.25} />
      </mesh>
      <group ref={keysRef} position={[0, 0.0125, 0]}>
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 14 }).map((_, c) => (
            <mesh key={`${r}-${c}`} position={[-0.196 + c * 0.0302, 0, -0.056 + r * 0.028]}>
              <boxGeometry args={[0.0252, 0.005, 0.0235]} />
              <meshStandardMaterial
                color="#1b2130"
                roughness={0.5}
                emissive="#00d4ff"
                emissiveIntensity={0.09}
              />
            </mesh>
          )),
        )}
      </group>
      {/* Under-keyboard glow */}
      <mesh position={[0, -0.014, 0]}>
        <planeGeometry args={[0.46, 0.155]} />
        <meshBasicMaterial color="#4285ff" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function Mouse() {
  return (
    <group position={[0.37, DESK_SURFACE_Y + 0.024, 0.19]}>
      <mesh castShadow scale={[1, 0.62, 1.35]}>
        <sphereGeometry args={[0.042, 16, 14]} />
        <meshStandardMaterial color="#11141d" roughness={0.42} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.018, -0.01]}>
        <boxGeometry args={[0.005, 0.002, 0.05]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <group>
      {/* Top */}
      <mesh position={[0, DESK_TOP_Y, -0.125]} receiveShadow castShadow>
        <boxGeometry args={[2.5, 0.05, 0.95]} />
        <meshStandardMaterial color="#14171f" roughness={0.48} metalness={0.28} />
      </mesh>
      {/* Edge highlight */}
      <mesh position={[0, DESK_TOP_Y + 0.026, 0.35]}>
        <boxGeometry args={[2.5, 0.004, 0.006]} />
        <meshStandardMaterial
          color="#4285ff"
          emissive="#4285ff"
          emissiveIntensity={0.9}
          toneMapped={false}
        />
      </mesh>

      {/* Side panels */}
      {[-1.18, 1.18].map((x) => (
        <mesh key={x} position={[x, 0.36, -0.125]} castShadow receiveShadow>
          <boxGeometry args={[0.055, 0.72, 0.88]} />
          <meshStandardMaterial color="#10131c" roughness={0.55} metalness={0.3} />
        </mesh>
      ))}

      {/* Rear cable channel */}
      <mesh position={[0, 0.6, -0.55]} castShadow>
        <boxGeometry args={[2.36, 0.05, 0.04]} />
        <meshStandardMaterial color="#0e1119" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Desk mat */}
      <mesh position={[0.08, DESK_SURFACE_Y + 0.002, 0.19]} receiveShadow>
        <boxGeometry args={[0.9, 0.004, 0.34]} />
        <meshStandardMaterial color="#0a0c12" roughness={0.95} />
      </mesh>
    </group>
  );
}

function Tower() {
  return (
    <group position={[1.02, 0.28, -0.3]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.21, 0.55, 0.46]} />
        <meshStandardMaterial color="#0d1017" roughness={0.4} metalness={0.45} />
      </mesh>
      {/* Glass side panel */}
      <mesh position={[-0.106, 0, 0]}>
        <boxGeometry args={[0.004, 0.47, 0.38]} />
        <meshStandardMaterial
          color="#121a2c"
          roughness={0.15}
          metalness={0.6}
          transparent
          opacity={0.75}
        />
      </mesh>
      {/* Interior fans */}
      {[-0.1, 0.0, 0.1].map((z) => (
        <mesh key={z} position={[-0.1, 0.06, z]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.045, 0.008, 8, 20]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Power LED */}
      <mesh position={[0.108, 0.24, 0.16]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial
          color="#875bff"
          emissive="#875bff"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function Props() {
  return (
    <group>
      {/* Mug */}
      <group position={[-0.62, DESK_SURFACE_Y + 0.048, 0.12]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.042, 0.036, 0.095, 16]} />
          <meshStandardMaterial color="#1a1f2b" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.048, 0]}>
          <cylinderGeometry args={[0.036, 0.034, 0.004, 16]} />
          <meshStandardMaterial color="#2b1d12" roughness={0.35} />
        </mesh>
        <mesh position={[0.052, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.026, 0.007, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#1a1f2b" roughness={0.6} />
        </mesh>
      </group>

      {/* Notebook */}
      <group position={[-0.88, DESK_SURFACE_Y + 0.012, 0.2]} rotation={[0, 0.22, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.2, 0.018, 0.26]} />
          <meshStandardMaterial color="#101521" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.011, 0]}>
          <boxGeometry args={[0.19, 0.002, 0.25]} />
          <meshStandardMaterial color="#e8ecf5" roughness={0.9} />
        </mesh>
      </group>

      {/* Small plant */}
      <group position={[-1.08, DESK_SURFACE_Y, -0.16]}>
        <mesh castShadow position={[0, 0.055, 0]}>
          <cylinderGeometry args={[0.055, 0.042, 0.11, 14]} />
          <meshStandardMaterial color="#161b26" roughness={0.75} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.035, 0.15 + (i % 2) * 0.03, Math.sin(a) * 0.035]}
              rotation={[Math.cos(a) * 0.4, a, Math.sin(a) * 0.4]}
              scale={[0.55, 1.25, 0.3]}
              castShadow
            >
              <sphereGeometry args={[0.038, 10, 8]} />
              <meshStandardMaterial color="#1d5c46" roughness={0.85} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** Floor with a soft reflective sheen. */
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[26, 26]} />
      <meshStandardMaterial color="#07080c" roughness={0.45} metalness={0.55} />
    </mesh>
  );
}

/** Wall panel behind the desk with a faint light strip. */
function BackWall() {
  return (
    <group position={[0, 0, -2.6]}>
      <mesh receiveShadow>
        <planeGeometry args={[14, 7]} />
        <meshStandardMaterial color="#0a0c12" roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.9, 0.01]}>
        <planeGeometry args={[6, 0.02]} />
        <meshBasicMaterial color="#4285ff" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, 1.75, 0.01]}>
        <planeGeometry args={[4, 0.006]} />
        <meshBasicMaterial color="#875bff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function Workspace({ animate = true, quality = 'high', modelUrl = null, modelConfig }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!animate || !groupRef.current) return;
    // Almost-imperceptible settle so the room never feels like a still frame.
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.004;
  });

  return (
    <group ref={groupRef}>
      <Floor />
      <BackWall />

      <Desk />
      <Chair />
      <Tower />

      {/* Dual monitors — angled inward toward the seated developer */}
      <Monitor
        position={[-0.47, 1.18, -0.42]}
        rotation={[0, 0.17, 0]}
        seed={7}
        live={animate}
      />
      <Monitor
        position={[0.47, 1.18, -0.42]}
        rotation={[0, -0.17, 0]}
        seed={13}
        live={animate}
      />

      <Keyboard />
      <Mouse />
      <Props />

      {modelUrl ? (
        <ModelCharacter url={modelUrl} config={modelConfig} />
      ) : (
        <Developer animate={animate} quality={quality} />
      )}
    </group>
  );
}
