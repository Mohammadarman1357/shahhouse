'use client';

import { Component, Suspense, useLayoutEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Center, Clone, useGLTF } from '@react-three/drei';
import { useModelAvailable } from '@/hooks/useModelAvailable';

class ModelErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function GLBModel({ url, size }) {
  const { scene } = useGLTF(url);

  useLayoutEffect(() => {
    scene.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, [scene]);

  // Normalise any exported scale so every model fits the same bounding size.
  const factor = useMemo(() => {
    const dimensions = new THREE.Box3().setFromObject(scene).getSize(new THREE.Vector3());
    const largest = Math.max(dimensions.x, dimensions.y, dimensions.z) || 1;
    return size / largest;
  }, [scene, size]);

  return (
    <group scale={factor}>
      <Center>
        <Clone object={scene} />
      </Center>
    </group>
  );
}

// Renders /public/models/<file>.glb when it exists, otherwise the procedural
// `fallback`. A GLB that fails to parse also drops back to the fallback.
export default function ModelOrFallback({ url, fallback, size = 3 }) {
  const available = useModelAvailable(url);
  if (!available) return fallback;

  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBModel url={url} size={size} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
