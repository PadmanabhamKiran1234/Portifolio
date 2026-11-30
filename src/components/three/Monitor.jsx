import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/**
 * Draws an animated code editor onto a <canvas> and exposes it as a texture.
 * Runs on a fixed low frame-rate timer instead of every render frame, so the
 * screens feel alive without costing meaningful GPU/CPU time.
 */
function createCodeCanvas(width = 640, height = 360) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d') };
}

const PALETTE = {
  bg: '#0a0d15',
  gutter: '#111725',
  keyword: '#875bff',
  string: '#00d4ff',
  fn: '#4285ff',
  comment: '#4a5470',
  plain: '#a2a8ba',
  caret: '#00d4ff',
};

/** Deterministic line generator so both monitors differ but never flicker. */
function buildLines(seed, count) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const kinds = ['keyword', 'fn', 'string', 'plain', 'comment'];
  return Array.from({ length: count }, () => ({
    indent: Math.floor(rnd() * 4),
    segs: Array.from({ length: 2 + Math.floor(rnd() * 4) }, (_, i) => ({
      kind: kinds[Math.floor(rnd() * kinds.length)],
      w: 26 + Math.floor(rnd() * 96),
      gap: i === 0 ? 0 : 10,
    })),
  }));
}

export function useCodeTexture({ seed = 7, live = true, fps = 8 }) {
  const { canvas, ctx } = useMemo(() => createCodeCanvas(), []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    return t;
  }, [canvas]);

  const state = useRef({
    lines: buildLines(seed, 40),
    scroll: 0,
    caret: 0,
    last: 0,
    pulse: 0,
  });

  const draw = (time) => {
    const s = state.current;
    const W = canvas.width;
    const H = canvas.height;
    const lineH = 20;
    const padTop = 34;

    // Background + editor chrome
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#0d111c';
    ctx.fillRect(0, 0, W, 26);
    ctx.fillStyle = '#ff5f57';
    ctx.beginPath();
    ctx.arc(16, 13, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#febc2e';
    ctx.beginPath();
    ctx.arc(34, 13, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#28c840';
    ctx.beginPath();
    ctx.arc(52, 13, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#39415c';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(seed % 2 ? 'server.js  —  api' : 'App.jsx  —  src', 72, 17);

    // Gutter
    ctx.fillStyle = PALETTE.gutter;
    ctx.fillRect(0, 26, 44, H - 26);

    const visible = Math.ceil((H - padTop) / lineH) + 2;
    const offset = Math.floor(s.scroll);

    for (let i = 0; i < visible; i++) {
      const line = s.lines[(i + offset) % s.lines.length];
      const y = padTop + i * lineH;
      if (y > H) break;

      ctx.fillStyle = '#2c3348';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(((i + offset) % 99) + 1).padStart(2, '0'), 36, y);
      ctx.textAlign = 'left';

      let x = 56 + line.indent * 16;
      line.segs.forEach((seg) => {
        x += seg.gap;
        ctx.fillStyle = PALETTE[seg.kind] ?? PALETTE.plain;
        ctx.fillRect(x, y - 8, seg.w, 6);
        x += seg.w + 8;
      });
    }

    // Blinking caret
    s.pulse = (s.pulse + 1) % 2;
    if (s.pulse === 0) {
      ctx.fillStyle = PALETTE.caret;
      ctx.fillRect(58, padTop + 6, 2, 12);
    }

    // Screen vignette for depth
    const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.95);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    texture.needsUpdate = true;
  };

  // Initial paint.
  useEffect(() => {
    draw(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timed updates (paused when off-screen or motion is reduced).
  useEffect(() => {
    if (!live) {
      draw(0);
      return;
    }
    const interval = 1000 / fps;
    const id = window.setInterval(() => {
      const s = state.current;
      s.scroll += 0.35;
      if (s.scroll > s.lines.length) s.scroll = 0;
      draw(performance.now());
    }, interval);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, fps]);

  useEffect(() => () => texture.dispose(), [texture]);

  return texture;
}

/** A physical monitor: bezel, emissive screen, stand and base. */
export default function Monitor({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  seed = 7,
  live = true,
  width = 0.64,
  height = 0.38,
}) {
  const texture = useCodeTexture({ seed, live });
  const screenRef = useRef(null);

  useFrame(({ clock }) => {
    if (!screenRef.current || !live) return;
    // Imperceptible flicker sells "this display is on".
    const t = clock.elapsedTime;
    screenRef.current.material.emissiveIntensity =
      1.05 + Math.sin(t * 2.4 + seed) * 0.05;
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Bezel */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, 0.028]} />
        <meshStandardMaterial color="#0b0d13" roughness={0.35} metalness={0.75} />
      </mesh>

      {/* Live screen */}
      <mesh ref={screenRef} position={[0, 0, 0.0155]}>
        <planeGeometry args={[width - 0.03, height - 0.03]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={1.05}
          roughness={0.28}
          metalness={0}
          toneMapped={false}
        />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -height / 2 - 0.14, -0.02]} castShadow>
        <boxGeometry args={[0.045, 0.28, 0.035]} />
        <meshStandardMaterial color="#12151d" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -height / 2 - 0.28, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[0.26, 0.018, 0.18]} />
        <meshStandardMaterial color="#12151d" roughness={0.45} metalness={0.8} />
      </mesh>

      {/* Screen glow spill onto the desk */}
      <pointLight
        position={[0, 0, 0.34]}
        intensity={1.5}
        distance={1.6}
        color="#4285ff"
        decay={2}
      />
    </group>
  );
}
