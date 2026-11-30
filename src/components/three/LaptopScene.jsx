import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Paints a boutique storefront UI onto a canvas and uses it as the laptop's
 * display texture. This is a *decorative mock*, clearly labelled as such in the
 * UI — real screenshots can replace it by adding files to
 * `public/images/projects/hyni/` and listing them in `projects.js`.
 */
function createStorefrontTexture() {
  const W = 1280;
  const H = 800;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Page background — warm ivory to read as a fashion boutique.
  ctx.fillStyle = '#f4efe8';
  ctx.fillRect(0, 0, W, H);

  // Top nav
  ctx.fillStyle = '#faf7f2';
  ctx.fillRect(0, 0, W, 64);
  ctx.strokeStyle = '#e3dcd1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(W, 64);
  ctx.stroke();

  ctx.fillStyle = '#1d1a16';
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('HYNI', 48, 40);
  ctx.font = '500 17px Georgia, serif';
  ctx.fillStyle = '#6b6357';
  ctx.fillText('FASHION STUDIOS', 118, 40);

  ctx.font = '400 14px Helvetica, Arial, sans-serif';
  ctx.fillStyle = '#4a443c';
  ['Shop', 'New In', 'Collections', 'Wholesale', 'About'].forEach((item, i) => {
    ctx.fillText(item, 660 + i * 92, 38);
  });

  // Hero band
  const grad = ctx.createLinearGradient(0, 64, W, 360);
  grad.addColorStop(0, '#e8ddcf');
  grad.addColorStop(0.55, '#d9c9b6');
  grad.addColorStop(1, '#c9b6a1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 64, W, 296);

  // Soft drape shapes
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#f6efe6';
  ctx.beginPath();
  ctx.ellipse(980, 210, 240, 190, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#2a241d';
  ctx.font = '600 58px Georgia, serif';
  ctx.fillText('The Festive Edit', 72, 200);
  ctx.font = '400 20px Helvetica, Arial, sans-serif';
  ctx.fillStyle = '#5a5147';
  ctx.fillText('Handpicked silhouettes, made to measure.', 74, 242);

  // CTA button
  ctx.fillStyle = '#1d1a16';
  ctx.beginPath();
  ctx.roundRect(74, 274, 168, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#f7f2ea';
  ctx.font = '500 16px Helvetica, Arial, sans-serif';
  ctx.fillText('Shop the edit', 104, 303);

  // Product grid
  ctx.fillStyle = '#1d1a16';
  ctx.font = '600 24px Georgia, serif';
  ctx.fillText('Bestsellers', 72, 418);

  const cards = [
    ['#e6d8c8', '#c8ae95', 'Silk Wrap Dress', '₹4,850'],
    ['#ddd3c6', '#b8a48c', 'Linen Co-ord', '₹3,200'],
    ['#e9e1d6', '#cdbba6', 'Embroidered Kurta', '₹2,980'],
    ['#e2d7c9', '#bfa88f', 'Tailored Blazer', '₹5,400'],
  ];
  cards.forEach((c, i) => {
    const x = 72 + i * 292;
    const y = 440;
    const g = ctx.createLinearGradient(x, y, x + 260, y + 250);
    g.addColorStop(0, c[0]);
    g.addColorStop(1, c[1]);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 260, 220);

    // Abstract garment silhouette
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x + 108, y + 52);
    ctx.lineTo(x + 152, y + 52);
    ctx.lineTo(x + 186, y + 96);
    ctx.lineTo(x + 166, y + 168);
    ctx.lineTo(x + 94, y + 168);
    ctx.lineTo(x + 74, y + 96);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#2a241d';
    ctx.font = '500 16px Helvetica, Arial, sans-serif';
    ctx.fillText(c[2], x, y + 250);
    ctx.fillStyle = '#7a7266';
    ctx.font = '400 15px Helvetica, Arial, sans-serif';
    ctx.fillText(c[3], x, y + 274);
  });

  // Footer strip
  ctx.fillStyle = '#efe8de';
  ctx.fillRect(0, H - 46, W, 46);
  ctx.fillStyle = '#8a8074';
  ctx.font = '400 13px Helvetica, Arial, sans-serif';
  ctx.fillText('Free shipping over ₹2,999 · Secure UPI checkout · Pan-India delivery', 72, H - 18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function Laptop({ reducedMotion }) {
  const groupRef = useRef(null);
  const screenTex = useMemo(() => createStorefrontTexture(), []);

  useFrame(({ pointer }, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const targetY = pointer.x * 0.35;
    const targetX = 0.06 - pointer.y * 0.18;
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 3, delta);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 3, delta);
  });

  return (
    <group ref={groupRef} rotation={[0.06, 0, 0]} position={[0, -0.03, 0]}>
      {/* Base */}
      <RoundedBox args={[1.15, 0.028, 0.78]} radius={0.014} smoothness={4} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1c1f26" roughness={0.42} metalness={0.85} />
      </RoundedBox>

      {/* Keyboard well */}
      <mesh position={[0, 0.015, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.0, 0.5]} />
        <meshStandardMaterial color="#0e1117" roughness={0.85} metalness={0.2} />
      </mesh>

      {/* Key rows — simplified, reads as a keyboard at this scale */}
      {Array.from({ length: 6 }).map((_, r) => (
        <mesh key={r} position={[0, 0.0185, -0.2 + r * 0.052]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.92, 0.036]} />
          <meshStandardMaterial
            color="#161a22"
            roughness={0.6}
            metalness={0.3}
            emissive="#4285ff"
            emissiveIntensity={0.05}
          />
        </mesh>
      ))}

      {/* Trackpad */}
      <mesh position={[0, 0.016, 0.25]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.34, 0.2]} />
        <meshStandardMaterial color="#2a2f39" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Screen assembly, hinged at the back */}
      <group position={[0, 0.014, -0.39]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[1.15, 0.75, 0.022]} radius={0.012} smoothness={4} position={[0, 0.375, 0]} castShadow>
          <meshStandardMaterial color="#15181f" roughness={0.4} metalness={0.8} />
        </RoundedBox>

        {/* Display — unlit so the UI renders at its true colours */}
        <mesh position={[0, 0.383, 0.013]}>
          <planeGeometry args={[1.06, 0.655]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>

        {/* Camera dot */}
        <mesh position={[0, 0.735, 0.014]}>
          <circleGeometry args={[0.006, 12]} />
          <meshBasicMaterial color="#1b2030" />
        </mesh>

        {/* Screen spill */}
        <pointLight position={[0, 0.4, 0.5]} intensity={1.8} distance={1.8} color="#f4efe8" decay={2} />
      </group>

      {/* Brand glow under the lid */}
      <mesh position={[0, -0.0145, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 0.3]} />
        <meshBasicMaterial color="#4285ff" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

export default function LaptopScene({ reducedMotion = false, mobile = false }) {
  return (
    <Canvas
      shadows={!mobile}
      dpr={mobile ? [1, 1.4] : [1, 1.8]}
      camera={{ fov: mobile ? 34 : 30, position: [0, 0.44, mobile ? 3.0 : 2.52], near: 0.1, far: 20 }}
      gl={{ antialias: !mobile, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.34, 0);
      }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 3, 2]} intensity={2.2} color="#d9e4ff" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-2.4, 1.2, 1.4]} intensity={9} color="#875bff" distance={8} decay={2} />
      <pointLight position={[2.4, 0.6, 1.2]} intensity={7} color="#00d4ff" distance={8} decay={2} />

      <Suspense fallback={null}>
        <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.12} floatIntensity={0.35}>
          <Laptop reducedMotion={reducedMotion} />
        </Float>

        <Environment resolution={96} frames={1}>
          <Lightformer form="rect" intensity={2.4} color="#dfe8ff" position={[0, 3, 2]} scale={[6, 4, 1]} />
          <Lightformer form="rect" intensity={2} color="#4285ff" position={[-3, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[5, 4, 1]} />
          <Lightformer form="rect" intensity={2} color="#875bff" position={[3, 1, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 4, 1]} />
          <color attach="background" args={['#08090d']} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
