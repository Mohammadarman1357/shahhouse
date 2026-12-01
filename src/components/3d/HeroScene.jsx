'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import SceneShell from './SceneShell';
import { StudioEnvironment, StudioLights } from './Lights';
import Burger, { BURGER_CENTER_Y } from './Burger';
import FloatingIngredients from './FloatingIngredients';
import ModelOrFallback from './ModelOrFallback';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useAppStore } from '@/store/useAppStore';
import { PHOTO, img } from '@/lib/images';

// Spins and scales the burger in once the preloader has finished.
function HeroStage({ isMobile, reduceMotion }) {
  const group = useRef(null);
  const progress = useRef(0);
  const base = isMobile ? 1.15 : 1.55;

  useFrame((_, delta) => {
    const target = useAppStore.getState().ready || reduceMotion ? 1 : 0;
    progress.current = THREE.MathUtils.damp(progress.current, target, 2.4, delta);
    if (!group.current) return;
    const p = progress.current;
    group.current.scale.setScalar(Math.max(0.001, p) * base);
    group.current.rotation.y = (1 - p) * -2.8;
  });

  return (
    <group ref={group}>
      <group position={[0, -BURGER_CENTER_Y, 0]}>
        <ModelOrFallback url="/models/burger.glb" size={2.6} fallback={<Burger />} />
      </group>
    </group>
  );
}

export default function HeroScene() {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  return (
    <SceneShell
      camera={{ position: [0, 1.7, 7.6], fov: isMobile ? 38 : 32 }}
      fallbackSrc={img(PHOTO.burger, 1200)}
      fallbackAlt="A cheeseburger on a dark background"
    >
      <StudioLights shadowSize={isMobile ? 512 : 1024} />
      <StudioEnvironment />
      <HeroStage isMobile={isMobile} reduceMotion={Boolean(reduceMotion)} />
      <FloatingIngredients count={isMobile ? 4 : 10} animate={!reduceMotion} />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.5} scale={10} blur={2.8} far={4} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.95}
        autoRotate={!reduceMotion}
        autoRotateSpeed={1.1}
        enableDamping
      />
    </SceneShell>
  );
}
