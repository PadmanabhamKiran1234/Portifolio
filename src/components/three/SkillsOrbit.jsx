import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { skillGroups } from '../../data/portfolio';

/**
 * "Technical universe" — every technology becomes a floating pill positioned on
 * a fibonacci sphere, colour-coded by category. The whole field rotates slowly
 * and reacts to the pointer; hovering a chip lifts it and reports the name back
 * to the HTML layer for an accessible read-out.
 */

function makeChipTexture(label, accent) {
  const W = 512;
  const H = 128;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const r = H / 2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.arcTo(W, 0, W, H, r);
  ctx.arcTo(W, H, 0, H, r);
  ctx.arcTo(0, H, 0, 0, r);
  ctx.arcTo(0, 0, W, 0, r);
  ctx.closePath();

  ctx.fillStyle = 'rgba(10,13,20,0.82)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Accent dot
  ctx.beginPath();
  ctx.arc(46, H / 2, 8, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 20;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.font = '600 44px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.fillStyle = '#eef2ff';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  // Shrink long labels so they always fit the pill.
  let size = 44;
  const maxWidth = W - 100;
  do {
    ctx.font = `600 ${size}px "Space Grotesk", "Segoe UI", sans-serif`;
    if (ctx.measureText(label).width <= maxWidth) break;
    size -= 3;
  } while (size > 20);

  ctx.fillText(label, 76, H / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Fibonacci-sphere distribution keeps spacing even and non-obvious. */
function fibonacciSphere(count, radius) {
  const points = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push([Math.cos(theta) * r * radius, y * radius * 0.86, Math.sin(theta) * r * radius]);
  }
  return points;
}

function Chip({ texture, position, scale, accent, onHover, reducedMotion }) {
  const meshRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ camera }, delta) => {
    if (!meshRef.current) return;
    meshRef.current.quaternion.copy(camera.quaternion);
    const target = hovered ? 1.18 : 1;
    const s = THREE.MathUtils.damp(meshRef.current.scale.x, target * scale, 6, delta);
    meshRef.current.scale.setScalar(s);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover?.(true);
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover?.(false);
      }}
    >
      <planeGeometry args={[4, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        toneMapped={false}
        opacity={hovered ? 1 : 0.86}
      />
      {hovered && !reducedMotion && <pointLight color={accent} intensity={1.6} distance={1.2} />}
    </mesh>
  );
}

function Field({ reducedMotion, mobile }) {
  const groupRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  const chips = useMemo(() => {
    const flat = skillGroups.flatMap((g) =>
      g.items.map((label) => ({ label, accent: g.accent, group: g.label })),
    );
    const points = fibonacciSphere(flat.length, mobile ? 2.55 : 2.95);
    return flat.map((item, i) => ({
      ...item,
      key: `${item.group}-${item.label}`,
      position: points[i],
      scale: mobile ? 0.3 : 0.34,
      texture: makeChipTexture(item.label, item.accent),
    }));
  }, [mobile]);

  useFrame(({ clock, pointer }, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.elapsedTime;
    groupRef.current.rotation.y += delta * (hovering ? 0.06 : 0.16);
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      -pointer.y * 0.28,
      3,
      delta,
    );
    groupRef.current.rotation.z = Math.sin(t * 0.18) * 0.03;
  });

  return (
    <group ref={groupRef}>
      {/* Core — a faint wireframe geode so the field has an anchor. */}
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial wireframe color="#4285ff" transparent opacity={0.16} toneMapped={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#0b0f19"
          roughness={0.3}
          metalness={0.9}
          emissive="#4285ff"
          emissiveIntensity={0.14}
        />
      </mesh>
      <pointLight color="#4285ff" intensity={2.2} distance={4} decay={2} />

      {chips.map((chip) => (
        <Chip
          key={chip.key}
          texture={chip.texture}
          position={chip.position}
          scale={chip.scale}
          accent={chip.accent}
          reducedMotion={reducedMotion}
          onHover={setHovering}
        />
      ))}
    </group>
  );
}

export default function SkillsOrbit({ reducedMotion = false, mobile = false }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.3] : [1, 1.7]}
      camera={{ fov: 45, position: [0, 0.4, mobile ? 7.6 : 7.2], near: 0.1, far: 30 }}
      gl={{ antialias: !mobile, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 3, 4]} intensity={6} color="#00d4ff" distance={14} decay={2} />
      <pointLight position={[-4, -2, 3]} intensity={5} color="#875bff" distance={14} decay={2} />

      <Suspense fallback={null}>
        <Field reducedMotion={reducedMotion} mobile={mobile} />
        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={2} color="#cfe0ff" position={[0, 4, 3]} scale={[6, 4, 1]} />
          <Lightformer form="rect" intensity={1.6} color="#4285ff" position={[-4, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[5, 4, 1]} />
          <color attach="background" args={['#08090d']} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
