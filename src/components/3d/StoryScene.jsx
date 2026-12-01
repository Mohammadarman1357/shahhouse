'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import SceneShell from './SceneShell';
import { StudioEnvironment, StudioLights } from './Lights';
import Burger from './Burger';
import { PHOTO, img } from '@/lib/images';

// Both components read the GSAP-driven `story` object every frame, so scrolling
// never triggers a React render.
function CameraRig({ story }) {
  useFrame(({ camera }) => {
    camera.position.set(0, story.camY, story.camZ);
    camera.lookAt(0, story.lookY, 0);
  });
  return null;
}

function SpinningBurger({ story, offsetX }) {
  const group = useRef(null);

  useFrame(() => {
    if (group.current) group.current.rotation.y = story.rot;
  });

  return (
    <group position={[offsetX, 0, 0]}>
      <group ref={group}>
        <Burger story={story} />
      </group>
    </group>
  );
}

export default function StoryScene({ story, isMobile }) {
  return (
    <SceneShell
      camera={{ position: [0, story.camY, story.camZ], fov: 34 }}
      shadows={false}
      fallbackSrc={img(PHOTO.burger, 1200)}
      fallbackAlt="A cheeseburger on a dark background"
    >
      <StudioLights shadowSize={512} />
      <StudioEnvironment />
      <CameraRig story={story} />
      <SpinningBurger story={story} offsetX={isMobile ? 0 : 1.7} />
    </SceneShell>
  );
}
