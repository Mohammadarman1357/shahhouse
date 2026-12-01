'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, useProgress } from '@react-three/drei';
import { useInView } from '@/hooks/useInView';
import { useIsMobile } from '@/hooks/useIsMobile';
import { canWebGL } from '@/lib/three-utils';

function InCanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <span className="eyebrow whitespace-nowrap text-bone/70">{Math.round(progress)}%</span>
    </Html>
  );
}

// Shared Canvas wrapper: pauses rendering off-screen, caps pixel ratio on
// mobile, shows a loading state and falls back to a photo when WebGL is
// unavailable.
export default function SceneShell({
  children,
  camera = { position: [0, 1.5, 7], fov: 35 },
  shadows = true,
  fallbackSrc,
  fallbackAlt = '',
  className = '',
}) {
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, '200px');
  const isMobile = useIsMobile();
  const [created, setCreated] = useState(false);
  const [webgl] = useState(() => canWebGL());

  if (!webgl) {
    return fallbackSrc ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={fallbackSrc} alt={fallbackAlt} className={`h-full w-full object-cover ${className}`} />
    ) : null;
  }

  return (
    <div ref={wrapRef} className={`relative h-full w-full ${className}`}>
      <Canvas
        shadows={shadows}
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={camera}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => setCreated(true)}
        style={{ touchAction: 'pan-y' }}
      >
        <Suspense fallback={<InCanvasLoader />}>{children}</Suspense>
      </Canvas>
      <div
        className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-700 ${
          created ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={created}
      >
        <span className="eyebrow text-bone/60">Loading 3D</span>
      </div>
    </div>
  );
}
