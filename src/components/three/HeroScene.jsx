import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import Workspace from './Workspace';
import FloatingGlyphs from './FloatingGlyphs';
import Particles from './Particles';
import { site } from '../../data/portfolio';

/**
 * Camera rig — a fixed cinematic position that drifts a few centimetres with
 * the pointer. This is the "gentle camera movement + mouse parallax" brief
 * without ever fighting the visitor's scrolling or causing motion sickness.
 */
function CameraRig({ reduced = false, mobile = false }) {
  const { camera } = useThree();
  const base = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const current = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  useFrame((state, delta) => {
    if (!initialized.current) {
      base.current.set(mobile ? 0.1 : 0.35, mobile ? 1.66 : 1.62, mobile ? 4.15 : 3.95);
      target.current.set(mobile ? 0 : -0.62, mobile ? 1.02 : 1.06, -0.15);
      lookAt.current.copy(target.current);
      camera.position.copy(base.current);
      camera.lookAt(target.current);
      initialized.current = true;
    }

    if (reduced) return;

    const px = state.pointer.x;
    const py = state.pointer.y;
    const strength = mobile ? 0.06 : 0.22;

    // Damped approach — no snapping when the pointer jumps.
    const desiredX = base.current.x + px * strength;
    const desiredY = base.current.y - py * strength * 0.55;

    current.current.set(desiredX, desiredY, base.current.z);
    camera.position.lerp(current.current, Math.min(1, delta * 2.4));

    lookAt.current.set(
      target.current.x + px * 0.07,
      target.current.y - py * 0.05,
      target.current.z,
    );
    camera.lookAt(lookAt.current);
  });

  return null;
}

/** Procedural studio lighting — no HDR download, so reflections always work. */
function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.18} color="#8fa6d8" />

      {/* Key light — the cool overhead studio softbox */}
      <directionalLight
        position={[2.6, 4.2, 2.4]}
        intensity={2.1}
        color="#d9e4ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0008}
        shadow-normalBias={0.02}
      />

      {/* Cool rim from behind the monitors */}
      <pointLight position={[0, 1.5, -1.6]} intensity={9} distance={6} color="#4285ff" decay={2} />

      {/* Violet accent from camera-right */}
      <pointLight position={[1.9, 1.6, 1.7]} intensity={11} distance={6} color="#875bff" decay={2} />

      {/* Cyan fill low camera-left */}
      <pointLight position={[-2.1, 1.1, 1.9]} intensity={6} distance={5.5} color="#00d4ff" decay={2} />

      {/* Warm practical under the desk for separation */}
      <pointLight position={[0.4, 0.3, 1.1]} intensity={2.4} distance={3} color="#ffb37a" decay={2} />

      {/* Faint downward wash so the floor reads */}
      <spotLight
        position={[0, 4.4, 1.2]}
        angle={0.72}
        penumbra={0.9}
        intensity={9}
        distance={9}
        color="#7f9dff"
        castShadow={false}
      />

      {/* Local environment for PBR reflections (generated on the GPU, offline) */}
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#050609']} />
        <Lightformer
          form="rect"
          intensity={3}
          color="#cfe0ff"
          position={[0, 3, 2]}
          rotation={[-Math.PI / 3, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#4285ff"
          position={[-4, 2, -1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#875bff"
          position={[4, 1.6, -1.5]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.4}
          color="#00d4ff"
          position={[0, -1.5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>
    </>
  );
}

/** Drives quality tiers from a single place so both canvas + scene agree. */
export default function HeroScene({ reducedMotion = false, mobile = false, tier = 'high', paused = false }) {
  const dpr = mobile ? [1, 1.4] : tier === 'medium' ? [1, 1.6] : [1, 1.9];
  const animate = !reducedMotion;

  return (
    <Canvas
      shadows={!mobile}
      dpr={dpr}
      camera={{ fov: mobile ? 44 : 38, near: 0.1, far: 40, position: [0.35, 1.55, 3.6] }}
      gl={{
        antialias: !mobile,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
      style={{ position: 'absolute', inset: 0 }}
      frameloop={reducedMotion ? 'demand' : paused ? 'never' : 'always'}
    >
      <color attach="background" args={['#08090d']} />
      <fog attach="fog" args={['#08090d', 5.5, 15]} />

      <Suspense fallback={null}>
        <StudioLights />
        <CameraRig reduced={reducedMotion} mobile={mobile} />
        <Workspace
          animate={animate}
          quality={tier}
          modelUrl={site.heroModelUrl}
          modelConfig={site.heroModel}
        />
        <FloatingGlyphs animate={animate} count={mobile ? 4 : 8} />
        <Particles animate={animate} count={mobile ? 140 : 420} />
      </Suspense>

      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
