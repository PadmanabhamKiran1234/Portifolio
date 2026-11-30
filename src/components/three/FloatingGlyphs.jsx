import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/**
 * Floating programming glyphs.
 *
 * Each glyph is a canvas-drawn texture on a small plane — no external font or
 * image requests, so there is nothing to 404. They drift, billboard toward the
 * camera and pulse faintly, giving the room its "holographic UI" layer.
 */
const GLYPHS = ['{ }', '</>', 'npm', '=>', 'API', 'async', '#', '( )', 'db', 'git'];

function makeGlyphTexture(text, color) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Soft rounded backdrop
  const r = 40;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.arcTo(size, 0, size, size, r);
  ctx.arcTo(size, size, 0, size, r);
  ctx.arcTo(0, size, 0, 0, r);
  ctx.arcTo(0, 0, size, 0, r);
  ctx.closePath();
  ctx.fillStyle = 'rgba(16,19,28,0.55)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.font = `500 ${text.length > 3 ? 64 : 86}px "JetBrains Mono", monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 28;
  ctx.fillText(text, size / 2, size / 2 + 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function FloatingGlyphs({ animate = true, count = 8 }) {
  const groupRef = useRef(null);

  const items = useMemo(() => {
    const palette = ['#4285ff', '#00d4ff', '#875bff'];
    return Array.from({ length: count }).map((_, i) => {
      const a = (i / count) * Math.PI * 2 + 0.6;
      const radius = 1.5 + (i % 3) * 0.55;
      return {
        key: `glyph-${i}`,
        texture: makeGlyphTexture(GLYPHS[i % GLYPHS.length], palette[i % palette.length]),
        position: [
          Math.cos(a) * radius,
          1.15 + Math.sin(i * 1.7) * 0.55,
          Math.sin(a) * radius * 0.45 - 0.15,
        ],
        scale: 0.1 + (i % 4) * 0.016,
        phase: i * 0.9,
        speed: 0.18 + (i % 3) * 0.06,
      };
    });
  }, [count]);

  useFrame(({ clock, camera }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    if (animate) {
      groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.12;
    }
    groupRef.current.children.forEach((child, i) => {
      const item = items[i];
      if (!item) return;
      if (animate) {
        child.position.y = item.position[1] + Math.sin(t * item.speed + item.phase) * 0.07;
        child.position.x = item.position[0] + Math.cos(t * item.speed * 0.7 + item.phase) * 0.05;
      }
      child.quaternion.copy(camera.quaternion);
    });
  });

  return (
    <group ref={groupRef}>
      {items.map((item) => (
        <mesh key={item.key} position={item.position} scale={item.scale}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={item.texture}
            transparent
            depthWrite={false}
            toneMapped={false}
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}
