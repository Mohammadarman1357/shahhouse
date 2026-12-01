'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import SceneShell from './SceneShell';
import { StudioEnvironment, StudioLights } from './Lights';
import Burger, { BURGER_CENTER_Y } from './Burger';
import Pizza from './Pizza';
import Doughnut from './Doughnut';
import ModelOrFallback from './ModelOrFallback';
import { DISHES } from '@/data/dishes';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useAppStore } from '@/store/useAppStore';

// Eases a dish in (scale up + spin) when it becomes active and out when it isn't.
function DishSlot({ active, scale = 1, y = 0, children }) {
  const ref = useRef(null);
  const progress = useRef(0);

  useFrame((_, delta) => {
    progress.current = THREE.MathUtils.damp(progress.current, active ? 1 : 0, 5, delta);
    const node = ref.current;
    if (!node) return;
    const p = progress.current;
    node.visible = p > 0.01;
    node.scale.setScalar(Math.max(0.001, p) * scale);
    node.rotation.y = (1 - p) * Math.PI;
    node.position.y = y - (1 - p) * 0.8;
  });

  return <group ref={ref}>{children}</group>;
}

export default function ShowcaseScene() {
  const dishId = useAppStore((s) => s.showcaseDish);
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();
  const dish = (id) => DISHES.find((d) => d.id === id);

  return (
    <SceneShell
      camera={{ position: [0, 2.6, 7], fov: isMobile ? 40 : 32 }}
      fallbackSrc={dish(dishId).fallbackImage}
      fallbackAlt={dish(dishId).name}
    >
      <StudioLights shadowSize={isMobile ? 512 : 1024} />
      <StudioEnvironment />

      <DishSlot active={dishId === 'burger'} scale={1.3} y={-BURGER_CENTER_Y * 1.3}>
        <ModelOrFallback url={dish('burger').model} size={2.4} fallback={<Burger />} />
      </DishSlot>

      <DishSlot active={dishId === 'pizza'} scale={1.2} y={-0.2}>
        <ModelOrFallback url={dish('pizza').model} size={3} fallback={<Pizza />} />
      </DishSlot>

      <DishSlot active={dishId === 'doughnut'} scale={1.45} y={-0.1}>
        <ModelOrFallback url={dish('doughnut').model} size={2.6} fallback={<Doughnut />} />
      </DishSlot>

      <ContactShadows position={[0, -1.6, 0]} opacity={0.5} scale={9} blur={2.6} far={4} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.55}
        maxPolarAngle={1.55}
        autoRotate={!reduceMotion}
        autoRotateSpeed={1.4}
        enableDamping
      />
    </SceneShell>
  );
}
