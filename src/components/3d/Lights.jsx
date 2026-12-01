'use client';

import { Environment, Lightformer } from '@react-three/drei';

// Key + rim lighting. Warm key from upper right, ember rim from behind.
export function StudioLights({ shadowSize = 1024 }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.4}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <spotLight position={[-5, 3, -4]} angle={0.6} penumbra={1} intensity={90} color="#ff7a45" />
    </>
  );
}

// Image-based lighting built from procedural light panels, so no HDR file is
// downloaded. `frames={1}` bakes it once.
export function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={3.5} position={[0, 5, 3]} scale={[9, 3, 1]} color="#fff3e0" />
      <Lightformer form="rect" intensity={1.8} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#ffb27a" />
      <Lightformer form="ring" intensity={2.5} position={[4, 2, -3]} scale={4} color="#e4572e" />
    </Environment>
  );
}
